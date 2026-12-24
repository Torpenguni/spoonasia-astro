-- SpoonAsia back office (/admin). Same project and logins as torpenguin.com/admin, but its own team list and articles.
-- Reads go through row-level security. Every write goes through the "spoon-cms" edge function.
create table public.spoon_cms_members (
  user_id uuid primary key references auth.users on delete cascade,
  email text not null unique,
  name text not null,
  role text not null check (role in ('admin', 'editor')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- One-time links to set a password (new member, or a member who forgot theirs). Only the hash is kept.
create table public.spoon_cms_invites (
  id uuid primary key default gen_random_uuid(),
  token_hash text not null unique,
  email text not null,
  name text not null,
  role text not null check (role in ('admin', 'editor')),
  created_by uuid references auth.users on delete set null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '7 days',
  used_at timestamptz
);

create table public.spoon_cms_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,             -- file name in the section folder, without .md
  data jsonb not null,                   -- front matter
  body text not null default '',
  status text not null default 'draft' check (status in ('draft', 'queued', 'live', 'failed')),
  version integer not null default 1,    -- goes up on every save; stops two people overwriting each other
  base_hash text,                        -- sha256 of the website file this edit started from; null = new article
  live_hash text,                        -- sha256 of the file last sent to the website from here
  prev_hash text,                        -- the file it replaced: until the new build is up, the site still shows this one
  publish_at timestamptz,                -- when queued: do not send before this time
  error text,
  created_by_name text,
  updated_by uuid references auth.users on delete set null,
  updated_by_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  live_at timestamptz
);
create index spoon_cms_posts_status_idx on public.spoon_cms_posts (status);
create index spoon_cms_posts_updated_by_idx on public.spoon_cms_posts (updated_by);
create index spoon_cms_invites_created_by_idx on public.spoon_cms_invites (created_by);

create table public.spoon_cms_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  who text not null,
  action text not null,
  detail text
);

create function private.spoon_cms_is_member() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.spoon_cms_members where user_id = (select auth.uid()) and active);
$$;
revoke all on function private.spoon_cms_is_member() from public;
grant usage on schema private to authenticated;
grant execute on function private.spoon_cms_is_member() to authenticated;

alter table public.spoon_cms_members enable row level security;
alter table public.spoon_cms_invites enable row level security;
alter table public.spoon_cms_posts enable row level security;
alter table public.spoon_cms_log enable row level security;
revoke all on public.spoon_cms_members, public.spoon_cms_invites, public.spoon_cms_posts, public.spoon_cms_log from anon, authenticated;
grant select on public.spoon_cms_members, public.spoon_cms_posts to authenticated;
create policy "members see members" on public.spoon_cms_members for select to authenticated using ((select private.spoon_cms_is_member()));
create policy "members see posts" on public.spoon_cms_posts for select to authenticated using ((select private.spoon_cms_is_member()));

-- Pictures wait here until the article is sent; then they are copied into the website's own files.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('spoon-cms-media', 'spoon-cms-media', true, 4194304, array['image/webp', 'image/jpeg', 'image/png']);
create policy "members upload spoon cms media" on storage.objects for insert to authenticated
  with check (bucket_id = 'spoon-cms-media' and (select private.spoon_cms_is_member()));

-- Every text that has been on the site through the back office, plus the one it first replaced.
create table public.spoon_cms_versions (
  id bigint generated always as identity primary key,
  slug text not null,
  hash text not null,
  data jsonb not null,
  body text not null,
  who text,          -- null: it was on the site before the back office touched it
  at timestamptz,
  unique (slug, hash)
);
alter table public.spoon_cms_versions enable row level security;
revoke all on public.spoon_cms_versions from anon, authenticated;
grant select on public.spoon_cms_versions to authenticated;
create policy "members see versions" on public.spoon_cms_versions for select to authenticated using ((select private.spoon_cms_is_member()));

-- GitHub's own timer can run hours late, so the database starts the publish workflow for scheduled articles
-- and for anything still waiting. It makes no request when nothing is due.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('spoon-cms-publish-timer', '*/5 * * * *', $$
  select net.http_post(url := 'https://pqxbieixljqfqjhycmxw.supabase.co/functions/v1/spoon-cms', body := '{"action":"tick"}'::jsonb)
  where exists (select 1 from public.spoon_cms_posts where status = 'queued' and publish_at <= now())
$$);

-- The first admin: the person who runs the Torpenguin back office. Same login, same password.
insert into public.spoon_cms_members (user_id, email, name, role)
select user_id, email, name, 'admin' from public.cms_members where role = 'admin' and active on conflict do nothing;

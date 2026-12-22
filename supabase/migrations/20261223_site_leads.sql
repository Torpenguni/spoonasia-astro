-- Leads and newsletter signups from the English-language sites (SpoonAsia first).
-- Lives in the Supabase project "torpenguin". The public key can only INSERT;
-- reading the list needs the Supabase dashboard or a server key.
create table public.site_leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  site text not null check (site in ('spoonasia')),
  kind text not null check (kind in ('newsletter', 'shortlist', 'briefing')),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) <= 254),
  name text check (length(name) <= 120),
  company text check (length(company) <= 160),
  country text check (length(country) <= 80),
  role text check (length(role) <= 60),
  location text check (length(location) <= 160),
  message text check (length(message) <= 3000),
  page text check (length(page) <= 300),
  referrer text check (length(referrer) <= 300)
);
comment on table public.site_leads is 'Website leads by site and kind. Insert-only for the public key.';
-- One newsletter signup per address per site; enquiries may repeat.
create unique index site_leads_newsletter_once on public.site_leads (site, lower(email)) where kind = 'newsletter';
alter table public.site_leads enable row level security;
revoke all on public.site_leads from anon, authenticated;
grant insert (site, kind, email, name, company, country, role, location, message, page, referrer) on public.site_leads to anon;
create policy "website can add leads" on public.site_leads for insert to anon with check (true);

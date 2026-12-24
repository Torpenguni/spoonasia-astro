# หลังบ้าน (/admin)

หลังบ้านของ SpoonAsia เป็นสำเนาแยกจากหลังบ้าน torpenguin.com ใช้โครงการ Supabase และรหัสผ่านร่วมกัน แต่รายชื่อทีมและบทความแยกกัน

| ส่วน | อยู่ที่ |
|---|---|
| หน้าจอ | `src/pages/admin`, `src/cms` (ทำงานในเบราว์เซอร์ทั้งหมด) |
| รายการและเนื้อหาบทความของเว็บชุดปัจจุบัน | `/admin/posts.json`, `/admin/content/*.json` สร้างตอน build |
| ผู้ใช้ ฉบับร่าง คิวเผยแพร่ | Supabase project `torpenguin`, ตาราง `spoon_cms_*` (`supabase/migrations/20261224_spoon_cms.sql`) |
| ทุกการเขียนข้อมูล | edge function `spoon-cms` (`supabase/functions/spoon-cms`, deploy แบบ `verify_jwt = false` เพราะตรวจผู้ใช้เอง) |
| รูปที่อัปโหลด | bucket `spoon-cms-media` แล้วย้ายเข้า `public/images/articles` ตอนเผยแพร่ |
| ส่งขึ้นเว็บ | `.github/workflows/cms-publish.yml` → `scripts/cms-sync.mjs` |

## ลำดับการเผยแพร่

1. กดเผยแพร่ บทความเข้าคิวในฐานข้อมูล
2. GitHub workflow ดึงคิว ตรวจข้อมูล ย้ายรูป แล้ว build ทั้งเว็บ
3. ถ้า build ผ่านจึง commit เข้า `main` และ Railway นำขึ้นเว็บ ถ้าไม่ผ่าน เว็บเดิมไม่กระทบ และบทความขึ้นสถานะ "ขึ้นเว็บไม่สำเร็จ"

บทความยังเป็นไฟล์ใน git: News อยู่ `src/content/market-watch`, Analysis อยู่ `src/content/articles` ห้ามใช้ชื่อไฟล์ซ้ำกันข้ามสองหมวด (build จะหยุด)

## รหัสที่ใช้สั่ง GitHub

ใช้ secret `GH_DISPATCH_TOKEN` ตัวเดียวกับหลังบ้าน Torpenguin จึงต้องเพิ่ม `spoonasia-astro` ใน Repository access ของรหัส `torpenguin-admin-publish` ที่ GitHub หรือสร้างรหัสแยกแล้วใส่ชื่อ `SPOON_GH_DISPATCH_TOKEN` ถ้ายังไม่ทำ บทความจะรอตัวตั้งเวลาของ GitHub ทุก 30 นาที ซึ่งช้าได้หลายชั่วโมง

## Secret ใน Supabase

| ชื่อ | ใช้ทำอะไร |
|---|---|
| `SPOON_SITE` | ที่อยู่เว็บในลิงก์เชิญ ใส่ `https://spoonasia.com` เมื่อโดเมนพร้อม (ค่าเริ่มต้นคือ Railway) |
| `RESEND_API_KEY` | ส่งอีเมลเชิญและลืมรหัสผ่าน ใช้ร่วมกับ Torpenguin |
| `SPOON_MAIL_FROM` | ผู้ส่ง ค่าเริ่มต้น `SpoonAsia <info@torpenguin.com>` |

## ทีมและรหัสผ่าน

- เชิญคนที่อยู่ในทีม Torpenguin แล้ว: เข้าได้ทันทีด้วยรหัสเดิม
- คนที่ใช้รหัสร่วมกับ Torpenguin ตั้งรหัสใหม่ได้ที่ torpenguin.com/admin เท่านั้น
- ปิดบัญชีที่นี่มีผลเฉพาะ SpoonAsia แต่ปิดบัญชีที่ Torpenguin จะเข้าไม่ได้ทั้งสองที่
- **Editor** เขียน แก้ เผยแพร่ ตั้งเวลา ย้อนฉบับเก่า
- **แอดมิน** เพิ่มเติม: ซ่อนบทความ ดูรายชื่อผู้ติดต่อ (`site_leads`) เชิญคน เปลี่ยนสิทธิ์

## แผนเนื้อหาและการค้นหา

รายการหัวข้ออยู่ใน `src/data/search-plan.ts` ตัวตรวจ "ให้คนค้นเจอ" อยู่ใน `src/cms/seo.ts` วิธีคิดทั้งหมดอยู่ใน [seo.md](seo.md)

## เพิ่มช่องหรือหัวข้อย่อย

แก้ `src/lib/post-schema.mjs` แล้วเพิ่มช่องใน `src/cms/article.ts` ถ้าเพิ่มหัวข้อย่อย ต้องแก้ `TOPICS` ใน `supabase/functions/spoon-cms/articles.ts` แล้ว deploy ใหม่ด้วย

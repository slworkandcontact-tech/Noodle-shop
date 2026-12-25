# Noodle Shop ร้านก๋วยเตี๋ยว — เวอร์ชัน GitHub Pages + Supabase

โฟลเดอร์นี้แยกออกมาจากไฟล์ Google Apps Script เดิม (ไฟล์เดิมไม่ถูกแก้ไข) โดยรวมฟีเจอร์และหน้าตาเวอร์ชันล่าสุดไว้ครบทั้งหมด:
- **Page 1:** เมนูแบบกดทีละขั้น (ขั้นที่ 1–7) + รายการที่ต้องทำ (สั่งก่อนอยู่บน)
  - มี **`เส้นมาม่า`** ในขั้นที่ 2 พร้อมไอคอน SVG
  - ขั้นที่ 5 กด **`ไม่เลือก`** แล้วข้ามไปขั้นที่ 6 (ภาชนะ) อัตโนมัติทันที
  - ขั้นที่ 7 จัดปุ่มราคา (`40 / 45 / 50 / 55`) เป็น 4 คอลัมน์ + แถบ `ราคาอื่นๆ` บางลง เพื่อให้ปุ่ม **`✓ ยืนยันสั่งอาหาร`** เห็นครบในหน้าจอ iPad ไม่ต้องเลื่อนลง
- **Page 2:** รายการรอจ่ายเงิน (`เงินสด` / `โอน` พร้อมป๊อปอัพยืนยัน) และประวัติที่จ่ายแล้ว (จ่ายหลังอยู่บน เลือกดูวันย้อนหลังได้)
- **Page 3:** Dashboard สรุปยอด **รายวัน / รายสัปดาห์ / รายเดือน / รายปี** พร้อม **แยกรายได้และจำนวนชามของก๋วยเตี๋ยวไก่ กับ ก๋วยเตี๋ยวหมู**

---

## ไฟล์ในโฟลเดอร์ `noodle-shop-web/`
- `index.html` — หน้าเว็บแอปหลัก (โหลด Supabase JS SDK ผ่าน CDN)
- `config.js` — ไฟล์ตั้งค่า `SUPABASE_URL` และ `SUPABASE_ANON_KEY`
- `supabase_schema.sql` — สคริปต์สร้างตาราง `orders` และ `menu_options` พร้อมข้อมูลเมนูเริ่มต้นใน Supabase

---

## ขั้นตอนที่ 1: ตั้งค่าฐานข้อมูล Supabase (ฟรี)
1. ไปที่ [supabase.com](https://supabase.com) แล้วสร้างโปรเจกต์ใหม่ (New Project)
2. เปิดเมนู **SQL Editor** → กด **New query**
3. คัดลอกโค้ดทั้งหมดจากไฟล์ `supabase_schema.sql` มาวาง แล้วกด **Run**
   - ระบบจะสร้างตาราง `orders` (เก็บทุกออเดอร์พร้อมวันเวลา `order_date`, `order_time`, `done_time`, `paid_time`, `created_at`, `updated_at`)
   - และสร้างตาราง `menu_options` พร้อมเมนูเริ่มต้นครบทั้ง 7 ขั้น (รวม `เส้นมาม่า`)
4. ไปที่ **Project Settings → API** แล้วคัดลอกค่า 2 อย่าง:
   - **Project URL** https://supabase.com/dashboard/project/njcdpfoegquxignbbjdv/settings/api-keys
https://njcdpfoegquxignbbjdv.supabase.co
   - **anon public key** sb_publishable_tY5yo-HVxlAFwodXa__2LQ_eWt6WAOX

  SUPABASE_URL: 'https://njcdpfoegquxignbbjdv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_tY5yo-HVxlAFwodXa__2LQ_eWt6WAOX',

5. เปิดไฟล์ `config.js` แล้วนำค่าทั้ง 2 มาใส่แทนช่องว่าง:
   ```js
   window.APP_CONFIG = {
     SUPABASE_URL: 'https://xxxxxxxxxxxx.supabase.co',
     SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6...',
     TIMEZONE: 'Asia/Bangkok'
   };
   ```

---

## ขั้นตอนที่ 2: นำขึ้น GitHub Pages (ฟรี)
1. สร้าง Repository ใหม่บน [github.com](https://github.com) (ตั้งเป็น **Public** เพื่อใช้ GitHub Pages ฟรี)
2. อัปโหลดไฟล์จากโฟลเดอร์นี้ขึ้น Repository ได้แก่:
   - `index.html`
   - `config.js`
   - `supabase_schema.sql` *(ไม่บังคับ แต่อัปโหลดเก็บไว้ได้)*
   - `README.md`
3. ไปที่ **Settings → Pages**
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` และโฟลเดอร์ `/ (root)` แล้วกด **Save**
4. รอประมาณ 1–2 นาที จะได้ลิงก์เว็บ เช่น `https://username.github.io/noodle-shop-web/`

### เพิ่มเป็นปุ่มแอปบนหน้าจอ iPad / แท็บเล็ต
1. เปิดลิงก์เว็บ GitHub Pages ใน **Safari** (iPad) หรือ **Chrome** (Android)
2. กดปุ่ม **แชร์ (Share)** → **เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)**

---

## วิธีเพิ่ม/แก้ไขเมนู ตัวเลือก และราคาในอนาคต (ไม่ต้องแก้โค้ด)
เปิด **Supabase → Table Editor → `menu_options`** แล้วเพิ่มหรือแก้ไขแถวได้เลย:
- `step`: 1–7 (`2` = เส้น, `5` = ตัวเลือกเพิ่มเติม, `7` = ราคา)
- `category`: `meat`, `noodle`, `broth`, `tomyum`, `option`, `container`, `price`
- `name`: ชื่อที่แสดงบนปุ่ม
- `price`: กรอกเฉพาะ `step = 7`
- `sort_order`: ลำดับการแสดงปุ่ม
- `active`: `true` (แสดง) / `false` (ซ่อน)
- `image_url`: ลิงก์รูปภาพจริง (ถ้าต้องการใช้แทนไอคอน SVG)

---

## หมายเหตุ
- หากเปิดไฟล์ `index.html` โดยยังไม่ได้กรอกค่าใน `config.js` ระบบจะเข้าสู่ **โหมดทดสอบ (Mock Data บน `localStorage`)** ให้ลองกดดูหน้าจอและฟีเจอร์ทั้งหมดได้ทันที
- Policy ใน `supabase_schema.sql` ตั้งให้ `anon` อ่าน/เขียนตาราง `orders` ได้โดยตรงเพื่อความสะดวกสำหรับการใช้งานหน้าร้านคนเดียว หากต้องการเพิ่มความปลอดภัยในอนาคต สามารถเปิดใช้ Supabase Auth และจำกัดสิทธิ์เฉพาะบัญชีร้านได้ครับ

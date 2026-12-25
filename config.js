/**
 * ตั้งค่าการเชื่อมต่อ Supabase สำหรับ Noodle Shop POS (GitHub Pages)
 * วิธีหาค่า: เปิดโปรเจกต์ใน Supabase -> Project Settings -> API
 *   - Project URL  -> ใส่ใน SUPABASE_URL
 *   - anon public  -> ใส่ใน SUPABASE_ANON_KEY
 *
 * หมายเหตุ: หากยังไม่ได้ใส่ค่า เว็บจะเปิดในโหมดทดสอบ (Mock Data บนเครื่อง) ให้ทดลองกดใช้งานได้ก่อน
 */
window.APP_CONFIG = {
  SUPABASE_URL: 'https://njcdpfoegquxignbbjdv.supabase.co',
  SUPABASE_ANON_KEY: 'sb_publishable_tY5yo-HVxlAFwodXa__2LQ_eWt6WAOX',
  TIMEZONE: 'Asia/Bangkok'
};

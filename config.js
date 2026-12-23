// ตั้งค่าระบบส่ง Gen code ของ Dr.Name (ทั้งสองค่าเปิดเผยได้ ไม่ใช่ความลับ)
// ใส่ค่าจากโปรเจกต์ Supabase ของ Dr.Name เท่านั้น ห้ามใช้ค่าของ Y8
// supabaseKey ใช้ anon key (แบบสาธารณะ) เพราะฟังก์ชัน gencode เปิด Verify JWT ไว้ ห้ามใส่ service_role key
window.GENCODE_CONFIG = {
  apiUrl: "https://czexzukllejweilsibfv.supabase.co/functions/v1/gencode",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN6ZXh6dWtsbGVqd2VpbHNpYmZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNDQyNTAsImV4cCI6MjExMzYyMDI1MH0.p83gxeIVoShOla0lFrLk5L5fg89ckpoCsgPMIzoFX_s"
};

// Pengaturan koneksi Supabase. Isi sekali, lalu unggah bersama index.html.
// Kunci anon memang aman terlihat di halaman; data dilindungi login dan aturan RLS.
// JANGAN pernah menaruh kunci service_role di sini.
window.CATATAN_CONFIG = {
  url: "https://zqhpsqgvdiqoopozflma.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxaHBzcWd2ZGlxb29wb3pmbG1hIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2NTg4MjMsImV4cCI6MjExMzIzNDgyM30.mF2lNv0GndpQFV5PgyQH_C9njQ5MwwSDrqGDNBH3zKk",
  // Batas lunak total lampiran milik aplikasi ini (MB). Jatah gratis Supabase 1 GB
  // dipakai bersama semua proyek di organisasi, jadi sisakan ruang.
  budgetMB: 500,
  // Ukuran maksimum satu file (MB). Harus sama atau lebih kecil dari batas bucket di setup.sql.
  maxFileMB: 10
};

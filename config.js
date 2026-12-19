// Pengaturan koneksi Supabase. Isi sekali, lalu unggah bersama index.html.
// Kunci anon memang aman terlihat di halaman; data dilindungi login dan aturan RLS.
// JANGAN pernah menaruh kunci service_role di sini.
window.CATATAN_CONFIG = {
  url: "https://zqhpsqgvdiqoopozflma.supabase.co",
  anonKey: "GANTI_DENGAN_ANON_KEY",
  // Batas lunak total lampiran milik aplikasi ini (MB). Jatah gratis Supabase 1 GB
  // dipakai bersama semua proyek di organisasi, jadi sisakan ruang.
  budgetMB: 500,
  // Ukuran maksimum satu file (MB). Harus sama atau lebih kecil dari batas bucket di setup.sql.
  maxFileMB: 10
};

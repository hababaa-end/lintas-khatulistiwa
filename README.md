# Lintas Khatulistiwa — Template Web Travel Agent

Template company profile satu halaman (HTML/CSS/JS murni, tanpa framework).
Cocok untuk portofolio atau prototipe yang dikembangkan sesuai kebutuhan klien.

## Menjalankan
Dobel klik `index.html`, atau pakai ekstensi Live Server di VS Code.

## Kustomisasi cepat (semua di js/data.js)
1. **Nomor WhatsApp** → ubah `KONFIG.nomorWhatsApp` (format 62xxx, tanpa +).
2. **Foto destinasi** → taruh foto di `assets/img/`, lalu isi `gambar: "assets/img/nama.jpg"`.
   Kosong = ilustrasi SVG otomatis. Foto gagal dimuat = ilustrasi jadi cadangan.
3. **Konten** → edit array DESTINASI, LAYANAN, TESTIMONI (harga, rating, deskripsi).
4. **Warna tema** → ubah variabel di bagian `:root` pada css/style.css.

## Fitur
Navigasi auto-scroll + penanda aktif, pencarian & filter destinasi, urutkan,
modal detail + pemesanan WhatsApp (stepper peserta & total harga otomatis),
carousel unggulan, slider testimoni, penghitung statistik, animasi gulir,
validasi formulir, responsif penuh, dan dukungan prefers-reduced-motion.

## Batasan (frontend murni)
Tidak ada database/login/pembayaran online. Semua pemesanan dan pesan
diteruskan ke WhatsApp. Backend bisa ditambahkan pada tahap pengembangan.
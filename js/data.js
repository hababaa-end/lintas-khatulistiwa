/* ============================================================
   data.js — PUSAT KONTEN TEMPLATE
   Klien mau ganti isi web? Cukup edit file ini saja.
   ============================================================ */

/* --- Pengaturan umum (GANTI nomor WhatsApp dengan nomor asli!) --- */
const KONFIG = {
  namaBrand: "Lintas Khatulistiwa",
  nomorWhatsApp: "6281234567890",          // format internasional tanpa "+"
  teleponTampil: "+62 812-3456-7890",
  email: "halo@lintaskhatulistiwa.id",
  alamat: "Jl. Samudra Raya No. 0, Jakarta Selatan",
  jamOperasional: "Setiap hari, 08.00–20.00 WIB",
  sosial: {
    instagram: "https://www.instagram.com/", // ganti ke profil asli
    youtube: "https://www.youtube.com/",
    tiktok: "https://www.tiktok.com/"
  }
};

/* --- Destinasi ---
   gambar: isi path foto (mis. "assets/img/bali.jpg") untuk
   menggantikan ilustrasi. Kosongkan = ilustrasi otomatis. */
const DESTINASI = [
  {
    id: "bali", nama: "Bali", lokasi: "Provinsi Bali", kategori: "Budaya",
    rating: 4.8, ulasan: 324, harga: 2750000, durasi: "4 Hari 3 Malam",
    adegan: "bali", gambar: "assets/img/Bali.jpg",
    ringkas: "Pura, sawah terasering, dan matahari terbenam Tanah Lot.",
    deskripsi: "Menyusuri Bali dari Ubud hingga pesisir barat: upacara pagi di pura keluarga, berjalan di pematang sawah Tegalalang, lalu menutup hari dengan siluet Tanah Lot di atas ombak. Termasuk kelas memasak lawar bersama ibu-ibu banjar.",
    unggulan: ["Matahari terbenam di Tanah Lot", "Sawah terasering Tegalalang", "Kelas memasak tradisional", "Desa panglipuran & kopi Kintamani"]
  },
  {
    id: "bromo", nama: "Bromo", lokasi: "Jawa Timur", kategori: "Gunung",
    rating: 4.7, ulasan: 289, harga: 1450000, durasi: "2 Hari 1 Malam",
    adegan: "bromo", gambar: "assets/img/Bromo.jpg",
    ringkas: "Lautan pasir dan matahari terbit paling ikonik di Jawa.",
    deskripsi: "Berangkat tengah malam dengan jip menuju Penanjakan, menyaksikan matahari terbit di atas lautan awan, lalu turun ke lautan pasir dan mendaki 250 anak tangga ke bibir kawah Bromo yang masih mengepul.",
    unggulan: ["Sunrise Penanjakan 1", "Lautan pasir & jip 4x4", "Kawah Bromo aktif", "Bukit Teletubbies hijau"]
  },
  {
    id: "raja-ampat", nama: "Raja Ampat", lokasi: "Papua Barat Daya", kategori: "Pantai",
    rating: 4.9, ulasan: 198, harga: 6900000, durasi: "5 Hari 4 Malam",
    adegan: "raja-ampat", gambar: "assets/img/Raja-Ampat.jpg",
    ringkas: "Karst hijau dan air sejernih kaca — surga bahari dunia.",
    deskripsi: "Empat hari island-hopping di jantung segitiga terumbu karang dunia: snorkeling bersama manta di Arborek, mendaki viewpoint Pianemo, dan menginap di homestay di atas air yang dikelola masyarakat lokal.",
    unggulan: ["Viewpoint karst Pianemo", "Snorkeling manta Arborek", "Pasir Timbul tengah laut", "Homestay di atas air"]
  },
  {
    id: "yogyakarta", nama: "Yogyakarta", lokasi: "DI Yogyakarta", kategori: "Budaya",
    rating: 4.8, ulasan: 356, harga: 1250000, durasi: "3 Hari 2 Malam",
    adegan: "yogyakarta", gambar: "assets/img/Yogya.jpg",
    ringkas: "Borobudur subuh, Malioboro malam, dan gudeg legendaris.",
    deskripsi: "Tiga hari menyelami keraton dan candi: sunrise Borobudur dari Bukit Rhema, belajar membatik di工坊 kotagede, naik andong Malioboro, dan berburu gudeg wijilan yang sudah masak sejak 1940-an.",
    unggulan: ["Sunrise Borobudur", "Keraton & Taman Sari", "Kelas membatik Kotagede", "Kuliner gudeg legendaris"]
  },
  {
    id: "ijen", nama: "Ijen", lokasi: "Jawa Timur", kategori: "Gunung",
    rating: 4.7, ulasan: 231, harga: 1650000, durasi: "2 Hari 1 Malam",
    adegan: "ijen", gambar: "assets/img/Ijen.jpg",
    ringkas: "Api biru langka yang hanya ada dua di dunia.",
    deskripsi: "Pendakian mulai pukul satu dini hari menuju kawah Ijen untuk menyaksikan blue fire — fenomena api biru yang hanya ada di Ijen dan Islandia. Saat pagi tiba, danau kawah turkis terbesar di dunia terbentang di bawah kaki.",
    unggulan: ["Blue fire pukul 03.00", "Danau kawah turkis", "Penambang belerang lokal", "Sunrise dari bibir kawah"]
  },
  {
    id: "lombok", nama: "Lombok", lokasi: "Nusa Tenggara Barat", kategori: "Pantai",
    rating: 4.7, ulasan: 267, harga: 2400000, durasi: "4 Hari 3 Malam",
    adegan: "lombok", gambar: "assets/img/lombok.jpg",
    ringkas: "Tiga Gili, pantai pink, dan bayang Rinjani di kejauhan.",
    deskripsi: "Empat hari santai ala pulau: bersepeda keliling Gili Trawangan tanpa kendaraan bermotor, snorkeling dengan penyu di Gili Air, dan menutup perjalanan di Pantai Pink yang pasirnya benar-benar kemerahan.",
    unggulan: ["Island hopping 3 Gili", "Snorkeling bersama penyu", "Pantai Pink", "Sunset Bukit Merese"]
  },
  {
    id: "dieng", nama: "Dieng", lokasi: "Jawa Tengah", kategori: "Gunung",
    rating: 4.6, ulasan: 174, harga: 1150000, durasi: "2 Hari 1 Malam",
    adegan: "dieng", gambar: "assets/img/dieng.jpg",
    ringkas: "Negeri di atas awan: telaga warna, candi, dan embun pagi.",
    deskripsi: "Dataran tinggi 2.000 mdpl yang sejuk sepanjang tahun: sunrise Sikunir dengan lautan awan, Telaga Warna yang berubah hijau-biru, kompleks candi Arjuna tertua di Jawa, dan mencicipi carica — pepaya gunung khas Dieng.",
    unggulan: ["Sunrise Bukit Sikunir", "Telaga Warna", "Kompleks Candi Arjuna", "Kebun teh Tambi"]
  },
  {
    id: "labuan-bajo", nama: "Labuan Bajo", lokasi: "Nusa Tenggara Timur", kategori: "Pantai",
    rating: 4.8, ulasan: 243, harga: 4850000, durasi: "4 Hari 3 Malam",
    adegan: "labuan-bajo", gambar: "assets/img/Labuan-bajo.jpg",
    ringkas: "Bukit Padar, komodo, dan sailing di perairannya Flores.",
    deskripsi: "Sailing empat hari dengan kapal phinisi: mendaki Padar saat subuh untuk tiga teluk legendaris, berjalan santai bersama komodo di Pulau Rinca, dan snorkeling di Pink Beach sebelum tidur di甲板 kapal ditemani bintang.",
    unggulan: ["Tiga teluk Bukit Padar", "Komodo di Pulau Rinca", "Sailing kapal phinisi", "Snorkeling Pink Beach"]
  }
];

/* --- Layanan --- */
const LAYANAN = [
  { ikon: "i-kompas", nama: "Tur Terpandu", deskripsi: "Jelajah bersama pemandu lokal yang hafal setiap sudut, cerita, dan warung terenak di rutenya." },
  { ikon: "i-koper", nama: "Paket Liburan", deskripsi: "Transportasi, penginapan, dan itinerary lengkap dalam satu harga — tinggal bawa koper." },
  { ikon: "i-dokumen", nama: "Urus Dokumen", deskripsi: "Bantuan paspor, visa, dan asuransi perjalanan supaya kamu berangkat tanpa deg-degan." },
  { ikon: "i-perahu", nama: "Wisata Bahari", deskripsi: "Sewa kapal phinisi, liveaboard, dan trip pulau privat untuk rombongan kecil maupun besar." }
];

/* --- Testimoni --- */
const TESTIMONI = [
  { nama: "Rania Putri", rute: "Raja Ampat · Mei 2026", rating: 5, warna: "#0F8B9D",
    kutip: "Dari penjemputan bandara sampai homestay, semuanya diurus. Saya tinggal duduk manis dan kaget-kaget lihat airnya sejernih itu. Pasti balik lagi." },
  { nama: "Bagas & Keluarga", rute: "Bromo · Juli 2026", rating: 5, warna: "#D9431F",
    kutip: "Bawa anak 5 tahun dan orang tua 60 tahun, jadwalnya tetap santai. Pemandunya sabar luar biasa. Sunrise-nya bikin semua bangun jam 3 pagi terbayar lunas." },
  { nama: "Siti Maharani", rute: "Ijen · Agustus 2026", rating: 5, warna: "#2E9E6B",
    kutip: "Blue fire-nya nyata, bukan editan! Guide-nya paham betul jam dan jalur aman. Harga yang dibayar persis sama dengan yang dijanjikan di awal." },
  { nama: "Kevin Wijaya", rute: "Labuan Bajo · Oktober 2026", rating: 4, warna: "#B7791F",
    kutip: "Kapal phinisi-nya nyaman, makanan enak, dan Padar subuh itu… tidak ada foto yang bisa mewakili. Admin WhatsApp-nya fast response banget sepanjang trip." }
];
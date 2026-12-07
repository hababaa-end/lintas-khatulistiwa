/* ============================================================
   main.js — SEMUA INTERAKSI HALAMAN
   Urutan: util → render → filter → modal → slider → navigasi.
   ============================================================ */
"use strict";

/* ================= UTILITAS ================= */
const $ = (sel, akar = document) => akar.querySelector(sel);
const $$ = (sel, akar = document) => Array.from(akar.querySelectorAll(sel));
const kurangiGerak = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function formatRupiah(n) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}
function formatRingkas(n) {
  return "Rp" + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
}
function formatAngka(n, desimal = 0) {
  return new Intl.NumberFormat("id-ID", { minimumFractionDigits: desimal, maximumFractionDigits: desimal }).format(n);
}
function tanggalHariIni(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function formatTanggal(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function ikon(nama, kelas = "") {
  return '<svg class="ikon ' + kelas + '" aria-hidden="true"><use href="#' + nama + '"/></svg>';
}
function bintangHTML(rating, ulasan) {
  let b = '<span class="bintang" aria-label="Rating ' + formatAngka(rating, 1) + ' dari 5">';
  for (let i = 1; i <= 5; i++) b += ikon("i-bintang", i <= Math.round(rating) ? "" : "redup");
  b += '<span class="bintang-num">' + formatAngka(rating, 1) + '</span>';
  if (ulasan) b += '<span class="bintang-ulasan">(' + ulasan + ' ulasan)</span>';
  return b + "</span>";
}
/* Media kartu: foto asli bila diisi, ilustrasi bila kosong / gagal dimuat */
function mediaHTML(d, konteks) {
  const uid = d.id + "-" + konteks;
  if (d.gambar) {
    return '<img src="' + d.gambar + '" alt="Foto ' + d.nama + '" loading="lazy" onerror="this.outerHTML=adeganSVG(\'' + d.adegan + '\',\'' + uid + '\')">';
  }
  return adeganSVG(d.adegan, uid);
}
function bukaWA(pesan) {
  window.open("https://wa.me/" + KONFIG.nomorWhatsApp + "?text=" + encodeURIComponent(pesan), "_blank", "noopener");
}
async function salinTeks(teks) {
  try {
    await navigator.clipboard.writeText(teks);
    tampilToast("Pesan disalin ke clipboard.", "sukses");
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = teks; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); tampilToast("Pesan disalin ke clipboard.", "sukses"); }
    catch (e2) { tampilToast("Gagal menyalin — salin manual dari jendela WhatsApp.", "peringatan"); }
    ta.remove();
  }
}
function tampilToast(pesan, jenis = "info") {
  const wadah = $("#toastWadah");
  while (wadah.children.length >= 3) wadah.firstChild.remove();
  const t = document.createElement("div");
  t.className = "toast " + jenis;
  t.innerHTML = ikon(jenis === "sukses" ? "i-centang" : "i-kompas") + "<span>" + pesan + "</span>";
  wadah.appendChild(t);
  setTimeout(function () {
    t.classList.add("keluar");
    setTimeout(function () { t.remove(); }, 320);
  }, 3500);
}
function gulirKe(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: kurangiGerak ? "auto" : "smooth" });
}

/* ================= STATE & FILTER DESTINASI ================= */
const state = { kategori: "Semua", cari: "", urut: "rating", tanggal: "" };

function destinasiTerfilter() {
  const q = state.cari.trim().toLowerCase();
  let hasil = DESTINASI.filter(function (d) {
    const cocokKategori = state.kategori === "Semua" || d.kategori === state.kategori;
    const cocokCari = !q || (d.nama + " " + d.lokasi + " " + d.ringkas).toLowerCase().includes(q);
    return cocokKategori && cocokCari;
  });
  hasil.sort(function (a, b) {
    if (state.urut === "harga-asc") return a.harga - b.harga;
    if (state.urut === "harga-desc") return b.harga - a.harga;
    if (state.urut === "nama") return a.nama.localeCompare(b.nama, "id");
    return b.rating - a.rating;
  });
  return hasil;
}

function kartuHTML(d, konteks) {
  return '<article class="kartu">' +
    '<button class="kartu-media" data-aksi="detail" data-id="' + d.id + '" aria-label="Lihat detail ' + d.nama + '">' +
      mediaHTML(d, konteks) + '<span class="kartu-badge">' + d.kategori + '</span>' +
    '</button>' +
    '<div class="kartu-isi">' + bintangHTML(d.rating, d.ulasan) +
      '<h3 class="kartu-nama">' + d.nama + '</h3>' +
      '<p class="kartu-lokasi">' + ikon("i-pin") + d.lokasi + '</p>' +
      '<div class="kartu-meta"><div class="kartu-harga"><small>mulai / orang</small><strong>' + formatRingkas(d.harga) + '</strong></div>' +
      '<span class="kartu-durasi">' + d.durasi + '</span></div>' +
      '<div class="kartu-aksi">' +
        '<button class="btn btn-outline" data-aksi="detail" data-id="' + d.id + '">Lihat Detail</button>' +
        '<button class="btn btn-wa" data-aksi="wa" data-id="' + d.id + '" aria-label="Pesan ' + d.nama + ' via WhatsApp">' + ikon("i-wa") + '</button>' +
      '</div>' +
    '</div></article>';
}

function renderGrid() {
  const hasil = destinasiTerfilter();
  const grid = $("#destinasiGrid");
  grid.innerHTML = hasil.map(function (d) { return kartuHTML(d, "grid"); }).join("");
  $("#kosongState").hidden = hasil.length > 0;
  $("#hasilInfo").textContent = "Menampilkan " + hasil.length + " dari " + DESTINASI.length + " destinasi" +
    (state.kategori !== "Semua" ? " · kategori " + state.kategori : "") +
    (state.cari ? " · pencarian “" + state.cari + "”" : "");
}

function renderChips() {
  const kategori = ["Semua", "Pantai", "Gunung", "Budaya"];
  $("#chipKategori").innerHTML = kategori.map(function (k) {
    const jumlah = k === "Semua" ? DESTINASI.length : DESTINASI.filter(function (d) { return d.kategori === k; }).length;
    return '<button class="chip' + (state.kategori === k ? " aktif" : "") + '" data-kategori="' + k + '">' + k + ' <small>(' + jumlah + ')</small></button>';
  }).join("");
}

function resetFilter() {
  state.kategori = "Semua"; state.cari = ""; state.urut = "rating";
  $("#cariInput").value = ""; $("#urutSelect").value = "rating";
  renderChips(); renderGrid();
}

/* Dipakai widget hero & tautan footer: pilih satu destinasi lalu gulir */
function pilihDestinasi(id) {
  const d = DESTINASI.find(function (x) { return x.id === id; });
  if (!d) return;
  state.kategori = "Semua"; state.cari = d.nama;
  $("#cariInput").value = d.nama;
  renderChips(); renderGrid(); gulirKe("destinasi");
  tampilToast("Menampilkan destinasi: " + d.nama, "info");
}

/* ================= MODAL DETAIL & PEMESANAN ================= */
let pembukaModal = null;

function bukaModal(d) {
  pembukaModal = document.activeElement;
  const konten = $("#modalKonten");
  konten.innerHTML =
    '<div class="modal-media">' + mediaHTML(d, "modal") + '</div>' +
    '<div class="modal-isi">' +
      '<div class="modal-atas"><div><h3 id="modalJudul">' + d.nama + '</h3>' +
      '<p class="modal-lokasi">' + ikon("i-pin") + d.lokasi + '</p></div>' + bintangHTML(d.rating, d.ulasan) + '</div>' +
      '<p class="modal-desk">' + d.deskripsi + '</p>' +
      '<div class="modal-info">' +
        '<div><small>Durasi</small><strong>' + d.durasi + '</strong></div>' +
        '<div><small>Kategori</small><strong>' + d.kategori + '</strong></div>' +
        '<div><small>Rating</small><strong>' + formatAngka(d.rating, 1) + ' / 5</strong></div>' +
        '<div><small>Harga / orang</small><strong>' + formatRingkas(d.harga) + '</strong></div>' +
      '</div>' +
      '<ul class="modal-unggulan">' + d.unggulan.map(function (u) { return "<li>" + ikon("i-centang") + u + "</li>"; }).join("") + '</ul>' +
      '<form class="pesan-kotak" id="pesanForm" novalidate>' +
        '<h4>' + ikon("i-wa") + ' Pesan Paket Ini</h4>' +
        '<div class="pesan-baris">' +
          '<div class="pesan-kolom"><label for="mNama">Nama pemesan</label><input type="text" id="mNama" placeholder="Nama kamu" autocomplete="name"></div>' +
          '<div class="pesan-kolom"><label for="mTanggal">Tanggal berangkat</label><input type="date" id="mTanggal" min="' + tanggalHariIni() + '" value="' + (state.tanggal || tanggalHariIni(7)) + '"></div>' +
        '</div>' +
        '<div class="pesan-kolom"><label>Jumlah peserta (maks. 12)</label>' +
          '<div class="stepper"><button type="button" id="mKurang" aria-label="Kurangi peserta">' + ikon("i-kurang") + '</button>' +
          '<span id="mOrang">1</span>' +
          '<button type="button" id="mTambah" aria-label="Tambah peserta">' + ikon("i-tambah") + '</button></div>' +
        '</div>' +
        '<div class="pesan-total"><small>Perkiraan total<br>' + formatRupiah(d.harga) + ' × <span id="mJumlah">1</span> orang</small><strong id="mTotal">' + formatRupiah(d.harga) + '</strong></div>' +
        '<p class="pesan-error" id="mError"></p>' +
        '<button type="submit" class="btn btn-utama btn-lebar">' + ikon("i-wa") + ' Pesan via WhatsApp</button>' +
        '<div class="pesan-sukses" id="mSukses" hidden><strong>WhatsApp sudah dibuka!</strong>Tekan kirim di jendela WhatsApp untuk menghubungi admin kami.' +
          '<button type="button" class="btn btn-outline btn-kecil" id="mSalin">' + ikon("i-salin") + ' Salin pesan (cadangan)</button></div>' +
        '<p class="pesan-catatan">Tanpa akun & tanpa pembayaran online — konfirmasi dan pembayaran dilakukan langsung lewat WhatsApp.</p>' +
      '</form>' +
    '</div>';

  $("#modalOverlay").hidden = false;
  document.body.classList.add("terkunci");
  $("#modalTutup").focus();

  /* --- Logika stepper & total harga --- */
  let orang = 1, pesanTerakhir = "";
  const elOrang = $("#mOrang"), elJumlah = $("#mJumlah"), elTotal = $("#mTotal");
  const kurang = $("#mKurang"), tambah = $("#mTambah");
  function perbarui() {
    elOrang.textContent = orang; elJumlah.textContent = orang;
    elTotal.textContent = formatRupiah(d.harga * orang);
    kurang.disabled = orang <= 1; tambah.disabled = orang >= 12;
  }
  kurang.addEventListener("click", function () { if (orang > 1) { orang--; perbarui(); } });
  tambah.addEventListener("click", function () { if (orang < 12) { orang++; perbarui(); } });
  perbarui();

  /* --- Kirim pesanan ke WhatsApp --- */
  $("#pesanForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = $("#mNama").value.trim();
    const tgl = $("#mTanggal").value;
    const err = $("#mError");
    $("#mNama").classList.remove("salah"); $("#mTanggal").classList.remove("salah");
    if (nama.length < 3) { err.textContent = "Nama minimal 3 huruf."; $("#mNama").classList.add("salah"); $("#mNama").focus(); return; }
    if (!tgl || tgl < tanggalHariIni()) { err.textContent = "Pilih tanggal berangkat (hari ini atau setelahnya)."; $("#mTanggal").classList.add("salah"); $("#mTanggal").focus(); return; }
    err.textContent = "";
    pesanTerakhir = "Halo " + KONFIG.namaBrand + "! 👋\n\nSaya ingin memesan paket:\n" +
      "📍 Destinasi : " + d.nama + " (" + d.durasi + ")\n" +
      "🗓 Tanggal : " + formatTanggal(tgl) + "\n" +
      "👥 Peserta : " + orang + " orang\n" +
      "💰 Perkiraan total : " + formatRupiah(d.harga * orang) + "\n" +
      "🙋 Nama : " + nama + "\n\nMohon info ketersediaan & langkah selanjutnya. Terima kasih!";
    bukaWA(pesanTerakhir);
    $("#mSukses").hidden = false;
    tampilToast("Membuka WhatsApp dengan detail pesananmu…", "sukses");
  });
  $("#mSalin").addEventListener("click", function () { if (pesanTerakhir) salinTeks(pesanTerakhir); });
}

function tutupModal() {
  $("#modalOverlay").hidden = true;
  document.body.classList.remove("terkunci");
  if (pembukaModal && pembukaModal.focus) pembukaModal.focus();
}

function pesanCepat(d) {
  bukaWA("Halo " + KONFIG.namaBrand + "! 👋 Saya tertarik dengan paket " + d.nama + " (" + d.durasi + ", mulai " + formatRingkas(d.harga) + "/orang). Boleh minta info lengkapnya?");
  tampilToast("Membuka WhatsApp untuk paket " + d.nama + "…", "sukses");
}

/* ================= RENDER BAGIAN LAIN ================= */
function renderUnggulan() {
  const unggulan = DESTINASI.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 5);
  $("#unggulanTrack").innerHTML = unggulan.map(function (d) { return kartuHTML(d, "unggulan"); }).join("");
  $("#unggulanDots").innerHTML = unggulan.map(function (_, i) {
    return '<button class="dot' + (i === 0 ? " aktif" : "") + '" data-index="' + i + '" aria-label="Ke unggulan ' + (i + 1) + '"></button>';
  }).join("");
}
function renderLayanan() {
  $("#layananGrid").innerHTML = LAYANAN.map(function (l, i) {
    return '<article class="layanan-kartu reveal" style="--tunda:' + (i * 0.1) + 's">' +
      '<span class="layanan-ikon">' + ikon(l.ikon) + '</span><h3>' + l.nama + '</h3><p>' + l.deskripsi + '</p>' +
      '<button class="layanan-tanya" data-layanan="' + l.nama + '">Tanya layanan ini ' + ikon("i-kanan") + '</button></article>';
  }).join("");
}
function renderTestimoni() {
  $("#testiTrack").innerHTML = TESTIMONI.map(function (t) {
    const inisial = t.nama.split(" ").map(function (k) { return k[0]; }).slice(0, 2).join("").toUpperCase();
    let b = ""; for (let i = 0; i < t.rating; i++) b += ikon("i-bintang");
    return '<div class="testi-slide"><div class="testi-bintang">' + b + '</div>' +
      '<p class="testi-kutip">' + t.kutip + '”</p>' +
      '<div class="testi-orang"><span class="testi-avatar" style="background:' + t.warna + '">' + inisial + '</span>' +
      '<span><span class="testi-nama">' + t.nama + '</span><br><span class="testi-rute">' + t.rute + '</span></span></div></div>';
  }).join("");
  $("#testiDots").innerHTML = TESTIMONI.map(function (_, i) {
    return '<button class="dot' + (i === 0 ? " aktif" : "") + '" data-index="' + i + '" aria-label="Testimoni ' + (i + 1) + '"></button>';
  }).join("");
}
function renderFooterDestinasi() {
  $("#footerDestinasi").innerHTML = DESTINASI.map(function (d) {
    return '<a href="#destinasi" data-pilih="' + d.id + '">' + d.nama + '</a>';
  }).join("");
}
function isiKonfig() {
  $$("[data-konfig]").forEach(function (el) { el.textContent = KONFIG[el.dataset.konfig] || ""; });
  $$("[data-wa]").forEach(function (el) { el.href = "https://wa.me/" + KONFIG.nomorWhatsApp + "?text=" + encodeURIComponent("Halo " + KONFIG.namaBrand + "! Saya ingin bertanya tentang paket liburan."); });
  $$("[data-sosial]").forEach(function (el) { el.href = KONFIG.sosial[el.dataset.sosial] || "#"; });
  $("#cariLokasi").innerHTML = '<option value="">Semua destinasi</option>' + DESTINASI.map(function (d) {
    return '<option value="' + d.id + '">' + d.nama + " — " + d.lokasi + '</option>';
  }).join("");
  $("#cariTanggal").min = tanggalHariIni();
  $("#tahun").textContent = new Date().getFullYear();
  $$(".polaroid-media").forEach(function (el, i) { el.innerHTML = adeganSVG(el.dataset.adegan, "pol-" + i); });
}

/* ================= SLIDER & CAROUSEL ================= */
function pasangCarousel() {
  const track = $("#unggulanTrack"), dots = $$("#unggulanDots .dot");
  let jeda = false, sedangTik = false;
  function lebarKartu() {
    const kartu = track.querySelector(".kartu");
    return kartu ? kartu.offsetWidth + 20 : 320;
  }
  function keIndex(i) { track.scrollTo({ left: i * lebarKartu(), behavior: kurangiGerak ? "auto" : "smooth" }); }
  $("#unggulanPrev").addEventListener("click", function () { track.scrollBy({ left: -lebarKartu(), behavior: "smooth" }); });
  $("#unggulanNext").addEventListener("click", function () { track.scrollBy({ left: lebarKartu(), behavior: "smooth" }); });
  dots.forEach(function (dot) { dot.addEventListener("click", function () { keIndex(+dot.dataset.index); }); });
  track.addEventListener("scroll", function () {
    if (sedangTik) return; sedangTik = true;
    requestAnimationFrame(function () {
      sedangTik = false;
      const i = Math.min(dots.length - 1, Math.round(track.scrollLeft / lebarKartu()));
      dots.forEach(function (d, j) { d.classList.toggle("aktif", j === i); });
    });
  }, { passive: true });
  ["mouseenter", "focusin"].forEach(function (ev) { track.addEventListener(ev, function () { jeda = true; }); });
  ["mouseleave", "focusout"].forEach(function (ev) { track.addEventListener(ev, function () { jeda = false; }); });
  setInterval(function () {
    if (jeda || document.hidden || kurangiGerak) return;
    const i = Math.round(track.scrollLeft / lebarKartu());
    keIndex(i >= dots.length - 1 ? 0 : i + 1);
  }, 6000);
}

function pasangTestimoni() {
  const track = $("#testiTrack"), dots = $$("#testiDots .dot"), kotak = $(".testi-kotak");
  let i = 0, jeda = false;
  function ke(n) {
    i = (n + TESTIMONI.length) % TESTIMONI.length;
    track.style.transform = "translateX(-" + (i * 100) + "%)";
    dots.forEach(function (d, j) { d.classList.toggle("aktif", j === i); });
  }
  $("#testiPrev").addEventListener("click", function () { ke(i - 1); });
  $("#testiNext").addEventListener("click", function () { ke(i + 1); });
  dots.forEach(function (d) { d.addEventListener("click", function () { ke(+d.dataset.index); }); });
  ["mouseenter", "focusin"].forEach(function (ev) { kotak.addEventListener(ev, function () { jeda = true; }); });
  ["mouseleave", "focusout"].forEach(function (ev) { kotak.addEventListener(ev, function () { jeda = false; }); });
  setInterval(function () { if (!jeda && !document.hidden && !kurangiGerak) ke(i + 1); }, 7000);
}

/* ================= ANIMASI GULIR ================= */
function pasangReveal() {
  const elemen = $$(".reveal");
  if (!("IntersectionObserver" in window)) { elemen.forEach(function (el) { el.classList.add("tampak"); }); return; }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("tampak"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  elemen.forEach(function (el) { io.observe(el); });
}
function pasangPenghitung() {
  const angka = $$(".angka");
  function animasi(el) {
    const target = parseFloat(el.dataset.target);
    const desimal = parseInt(el.dataset.desimal || "0", 10);
    const akhiran = el.dataset.akhiran || "";
    const mulai = performance.now(), durasi = 1600;
    function langkah(now) {
      const p = Math.min((now - mulai) / durasi, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatAngka(target * eased, desimal) + akhiran;
      if (p < 1) requestAnimationFrame(langkah);
    }
    if (kurangiGerak) { el.textContent = formatAngka(target, desimal) + akhiran; return; }
    requestAnimationFrame(langkah);
  }
  if (!("IntersectionObserver" in window)) { angka.forEach(animasi); return; }
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { animasi(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  angka.forEach(function (el) { io.observe(el); });
}
function pasangScrollspy() {
  const links = $$(".nav-link");
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (l) { l.classList.toggle("aktif", l.getAttribute("href") === "#" + e.target.id); });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("main section[id]").forEach(function (s) { io.observe(s); });
}

/* ================= TEMA TERANG / GELAP ================= */
function pasangTema() {
  const tombol = $("#temaToggle");
  const root = document.documentElement;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function bacaSimpanan() {
    try { return localStorage.getItem("lk-tema"); } catch (e) { return null; }
  }
  function simpanTema(tema) {
    try { localStorage.setItem("lk-tema", tema); } catch (e) {}
  }
  function terapkan(tema) {
    const gelap = tema === "dark";
    root.setAttribute("data-theme", gelap ? "dark" : "light");
    if (tombol) {
      tombol.setAttribute("aria-pressed", String(gelap));
      tombol.setAttribute("aria-label", gelap ? "Ubah ke mode terang" : "Ubah ke mode gelap");
      tombol.setAttribute("title", gelap ? "Ubah ke mode terang" : "Ubah ke mode gelap");
    }
  }

  const awal = root.getAttribute("data-theme") || bacaSimpanan() || (media && media.matches ? "dark" : "light");
  terapkan(awal);

  if (tombol) {
    tombol.addEventListener("click", function () {
      const sekarang = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const berikut = sekarang === "dark" ? "light" : "dark";
      terapkan(berikut);
      simpanTema(berikut);
      tampilToast(berikut === "dark" ? "Mode gelap diaktifkan." : "Mode terang diaktifkan.", "info");
    });
  }

  if (media && media.addEventListener) {
    media.addEventListener("change", function (e) {
      const tersimpan = bacaSimpanan();
      if (tersimpan !== "dark" && tersimpan !== "light") {
        terapkan(e.matches ? "dark" : "light");
      }
    });
  }
}

/* ================= NAVIGASI & EFEK GULIR ================= */
function pasangNavigasi() {
  const navbar = $("#navbar"), menu = $("#navMenu"), toggle = $("#navToggle"), overlay = $("#navOverlay"), keAtas = $("#keAtas");
  const heroArt = $("#heroArt");
  function bukaMenu(buka) {
    menu.classList.toggle("terbuka", buka);
    overlay.hidden = !buka;
    toggle.setAttribute("aria-expanded", String(buka));
    toggle.setAttribute("aria-label", buka ? "Tutup menu" : "Buka menu");
    toggle.innerHTML = ikon(buka ? "i-tutup" : "i-menu");
    document.body.classList.toggle("terkunci", buka);
  }
  toggle.addEventListener("click", function () { bukaMenu(!menu.classList.contains("terbuka")); });
  overlay.addEventListener("click", function () { bukaMenu(false); });
  $$(".nav-link, .nav-cta", menu).forEach(function (l) { l.addEventListener("click", function () { bukaMenu(false); }); });

  let sedangTik = false;
  window.addEventListener("scroll", function () {
    if (sedangTik) return; sedangTik = true;
    requestAnimationFrame(function () {
      sedangTik = false;
      const y = window.scrollY;
      navbar.classList.toggle("padat", y > 40);
      keAtas.classList.toggle("tampil", y > 600);
      if (!kurangiGerak && heroArt && y < 900) heroArt.style.transform = "translateY(" + (y * 0.1) + "px)";
    });
  }, { passive: true });
  keAtas.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: kurangiGerak ? "auto" : "smooth" }); });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!$("#modalOverlay").hidden) tutupModal();
    else if (menu.classList.contains("terbuka")) bukaMenu(false);
  });
}

/* ================= FORM ================= */
function pasangForm() {
  /* Widget pencarian hero */
  $("#heroForm").addEventListener("submit", function (e) {
    e.preventDefault();
    state.tanggal = $("#cariTanggal").value;
    const id = $("#cariLokasi").value;
    if (id) pilihDestinasi(id);
    else { resetFilter(); gulirKe("destinasi"); tampilToast("Menampilkan semua destinasi.", "info"); }
  });

  /* Toolbar destinasi */
  $("#cariInput").addEventListener("input", function (e) { state.cari = e.target.value; renderGrid(); });
  $("#urutSelect").addEventListener("change", function (e) { state.urut = e.target.value; renderGrid(); });
  $("#chipKategori").addEventListener("click", function (e) {
    const chip = e.target.closest(".chip"); if (!chip) return;
    state.kategori = chip.dataset.kategori; renderChips(); renderGrid();
  });
  $("#resetFilter").addEventListener("click", function () { resetFilter(); tampilToast("Filter direset.", "info"); });

  /* Klik kartu (grid & unggulan) — delegasi事件 */
  ["#destinasiGrid", "#unggulanTrack"].forEach(function (sel) {
    $(sel).addEventListener("click", function (e) {
      const tombol = e.target.closest("[data-aksi]"); if (!tombol) return;
      const d = DESTINASI.find(function (x) { return x.id === tombol.dataset.id; }); if (!d) return;
      if (tombol.dataset.aksi === "detail") bukaModal(d); else pesanCepat(d);
    });
  });

  /* Layanan & footer */
  $("#layananGrid").addEventListener("click", function (e) {
    const t = e.target.closest("[data-layanan]"); if (!t) return;
    bukaWA("Halo " + KONFIG.namaBrand + "! 👋 Saya ingin bertanya tentang layanan " + t.dataset.layanan + ".");
    tampilToast("Membuka WhatsApp untuk layanan " + t.dataset.layanan + "…", "sukses");
  });
  $("#footerDestinasi").addEventListener("click", function (e) {
    const a = e.target.closest("[data-pilih]"); if (!a) return;
    e.preventDefault(); pilihDestinasi(a.dataset.pilih);
  });

  /* Modal: tutup lewat tombol & klik area luar */
  $("#modalTutup").addEventListener("click", tutupModal);
  $("#modalOverlay").addEventListener("click", function (e) { if (e.target === e.currentTarget) tutupModal(); });

  /* Formulir kontak → WhatsApp */
  $("#kontakForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = $("#kfNama"), email = $("#kfEmail"), pesan = $("#kfPesan");
    let valid = true;
    function cek(el, syarat, teks) {
      const span = $('[data-error="' + el.id + '"]');
      const lolos = syarat(el.value.trim());
      el.classList.toggle("salah", !lolos);
      span.textContent = lolos ? "" : teks;
      if (!lolos) valid = false;
    }
    cek(nama, function (v) { return v.length >= 3; }, "Nama minimal 3 huruf.");
    cek(email, function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, "Format email belum benar.");
    cek(pesan, function (v) { return v.length >= 10; }, "Pesan minimal 10 karakter.");
    if (!valid) { tampilToast("Periksa kembali isian formulir.", "peringatan"); return; }
    bukaWA("Halo " + KONFIG.namaBrand + "! 👋\n\nNama : " + nama.value.trim() + "\nEmail : " + email.value.trim() + "\n\nPesan :\n" + pesan.value.trim());
    $("#kontakSukses").hidden = false;
    e.target.reset();
    tampilToast("Pesan diteruskan ke WhatsApp!", "sukses");
  });
}

/* ================= MULAI ================= */
document.addEventListener("DOMContentLoaded", function () {
  pasangTema();
  isiKonfig();
  renderChips(); renderGrid(); renderUnggulan(); renderLayanan(); renderTestimoni(); renderFooterDestinasi();
  pasangForm(); pasangCarousel(); pasangTestimoni();
  pasangReveal(); pasangPenghitung(); pasangScrollspy(); pasangNavigasi();
});
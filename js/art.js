/* ============================================================
   art.js — ILUSTRASI SVG OTOMATIS
   Tiap destinasi punya "adegan" khas (pura, kawah, karst, dll).
   Dipakai sebagai gambar bawaan sampai foto asli diisi di data.js.
   ============================================================ */

/* --- Potongan kecil yang dipakai berulang --- */
function burung(x, y, o = 0.5) {
  return '<path d="M' + x + ' ' + y + ' q4 -5 8 0 q4 -5 8 0" stroke="#0A3D62" stroke-width="1.6" fill="none" opacity="' + o + '"/>';
}
function matahari(cx, cy, r, id) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 2.1) + '" fill="url(#sun-' + id + ')"/>' +
         '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFCF4D"/>';
}
function laut(id, y) {
  return '<rect x="0" y="' + y + '" width="400" height="' + (300 - y) + '" fill="url(#air-' + id + ')"/>' +
    '<path d="M0 ' + (y + 18) + ' Q50 ' + (y + 12) + ' 100 ' + (y + 18) + ' T200 ' + (y + 18) + ' T300 ' + (y + 18) + ' T400 ' + (y + 18) + '" stroke="#BFEFFF" stroke-width="2.5" fill="none" opacity=".5"/>' +
    '<path d="M0 ' + (y + 40) + ' Q50 ' + (y + 34) + ' 100 ' + (y + 40) + ' T200 ' + (y + 40) + ' T300 ' + (y + 40) + ' T400 ' + (y + 40) + '" stroke="#0A3D62" stroke-width="2" fill="none" opacity=".18"/>';
}
/* Menara meru (atap bertingkat khas Bali) */
function meru(x, dasar, tingkat, warna) {
  let hasil = '<g fill="' + warna + '">';
  let w = 56, y = dasar;
  for (let i = 0; i < tingkat; i++) {
    hasil += '<path d="M' + (x - w / 2) + ' ' + y + ' L' + (x + w / 2) + ' ' + y + ' L' + (x + w / 2 - 9) + ' ' + (y - 12) + ' L' + (x - w / 2 + 9) + ' ' + (y - 12) + ' Z"/>';
    y -= 16; w -= 7;
  }
  hasil += '<rect x="' + (x - 3) + '" y="' + (y - 12) + '" width="6" height="14"/></g>';
  return hasil;
}
function palem(x, dasar, tinggi, arah) {
  const p = arah || 1;
  let g = '<path d="M' + x + ' ' + dasar + ' Q' + (x + 6 * p) + ' ' + (dasar - tinggi * 0.6) + ' ' + (x - 4 * p) + ' ' + (dasar - tinggi) + '" stroke="#0A3D62" stroke-width="5" fill="none" stroke-linecap="round"/>';
  const tx = x - 4 * p, ty = dasar - tinggi;
  const daun = [[-34, -8], [-24, -22], [-2, -28], [22, -22], [34, -6]];
  daun.forEach(function (d) {
    g += '<path d="M' + tx + ' ' + ty + ' q' + (d[0] * 0.6) + ' ' + (d[1] - 10) + ' ' + d[0] + ' ' + d[1] + '" stroke="#0A3D62" stroke-width="4.5" fill="none" stroke-linecap="round"/>';
  });
  return g;
}
function perahu(x, y) {
  return '<g><path d="M' + x + ' ' + y + ' q22 9 44 0 l-7 9 h-30 Z" fill="#0A3D62"/>' +
    '<path d="M' + (x + 22) + ' ' + y + ' v-20 l16 16 h-16 Z" fill="#FF6B4A"/>' +
    '<path d="M' + (x - 8) + ' ' + (y + 4) + ' h12 M' + (x + 40) + ' ' + (y + 4) + ' h12" stroke="#0A3D62" stroke-width="2.5"/></g>';
}

/* --- Definisi adegan tiap destinasi --- */
const SKENA = {
  "bali": {
    label: "Pura Bali saat senja", langit: ["#FFE8C7", "#FFB27D", "#FF8A6B"], air: ["#0E7C9C", "#12A5B8"],
    isi: function (id) {
      return matahari(300, 150, 26, id) + laut(id, 210) +
        meru(140, 214, 7, "#0A3D62") + meru(232, 214, 5, "#0A3D62") +
        '<rect x="120" y="210" width="132" height="6" fill="#0A3D62"/>' +
        palem(352, 216, 90, -1) + burung(70, 90) + burung(110, 70, 0.35);
    }
  },
  "bromo": {
    label: "Gunung Bromo saat fajar", langit: ["#5C6BC0", "#FF9E7D", "#FFD9A0"], air: ["#E8D5C4", "#C9B8A8"],
    isi: function (id) {
      return matahari(330, 120, 20, id) +
        '<path d="M0 210 Q80 150 160 210 Z" fill="#6C5B9E" opacity=".55"/>' +
        '<path d="M40 215 Q95 125 150 215 Z" fill="#7A5C4F"/>' +
        '<path d="M150 215 L215 95 L232 95 L245 110 L300 215 Z" fill="#4A3B45"/>' +
        '<path d="M215 95 L232 95 L228 104 L219 104 Z" fill="#2E2430"/>' +
        '<g class="asap" fill="#FFFFFF" opacity=".75"><ellipse cx="224" cy="80" rx="12" ry="7"/><ellipse cx="232" cy="64" rx="15" ry="8"/><ellipse cx="244" cy="46" rx="18" ry="9"/></g>' +
        '<path d="M0 218 Q60 206 120 218 T240 218 T360 218 T480 218 V250 H0 Z" fill="#FFFFFF" opacity=".85"/>' +
        '<path d="M0 262 Q120 244 240 262 T480 262 V300 H0 Z" fill="#3A2E38"/>' +
        burung(90, 70, 0.4);
    }
  },
  "raja-ampat": {
    label: "Karst Raja Ampat", langit: ["#DFF6FF", "#9ADCF0", "#7FD1E8"], air: ["#2EC4B6", "#0E9AA7"],
    isi: function (id) {
      return matahari(80, 70, 16, id) + laut(id, 200) +
        '<path d="M30 200 Q38 148 66 142 Q94 148 100 200 Z" fill="#1F7A5C"/><ellipse cx="66" cy="146" rx="26" ry="9" fill="#2E9E6B"/>' +
        '<path d="M130 200 Q140 130 175 124 Q210 130 218 200 Z" fill="#1F7A5C"/><ellipse cx="175" cy="128" rx="32" ry="10" fill="#2E9E6B"/>' +
        '<path d="M250 200 Q258 152 285 147 Q312 152 318 200 Z" fill="#1F7A5C"/><ellipse cx="285" cy="150" rx="24" ry="8" fill="#2E9E6B"/>' +
        '<path d="M330 200 Q338 165 360 161 Q382 165 388 200 Z" fill="#1F7A5C"/><ellipse cx="360" cy="164" rx="19" ry="7" fill="#2E9E6B"/>' +
        perahu(180, 236) + burung(240, 70) + burung(280, 90, 0.35);
    }
  },
  "yogyakarta": {
    label: "Borobudur dan Merapi", langit: ["#FFE3B3", "#FFB27D", "#9AD0EC"], air: ["#C9E4D0", "#A8CDB4"],
    isi: function (id) {
      return matahari(90, 90, 18, id) +
        '<path d="M250 205 L325 88 L400 205 Z" fill="#6C7BA8" opacity=".7"/>' +
        '<path d="M310 110 L325 88 L340 110 Q325 118 310 110 Z" fill="#E8F0F8" opacity=".8"/>' +
        '<g fill="#0A3D62"><rect x="140" y="192" width="120" height="14" rx="3"/>' +
        '<path d="M158 192 Q158 150 200 144 Q242 150 242 192 Z"/>' +
        '<rect x="196" y="126" width="8" height="20"/><path d="M192 128 L200 112 L208 128 Z"/>' +
        '<path d="M104 206 Q104 182 122 179 Q140 182 140 206 Z"/><rect x="118" y="170" width="6" height="10"/>' +
        '<path d="M260 206 Q260 182 278 179 Q296 182 296 206 Z"/><rect x="274" y="170" width="6" height="10"/></g>' +
        '<path d="M0 212 Q100 202 200 212 T400 212 V240 H0 Z" fill="#FFFFFF" opacity=".55"/>' +
        '<path d="M0 258 Q100 246 200 258 T400 258 V300 H0 Z" fill="#2E6B4F"/>' +
        burung(150, 70, 0.4);
    }
  },
  "ijen": {
    label: "Api biru kawah Ijen", langit: ["#0B1D3A", "#14335C", "#1D456E"], air: ["#35D0BA", "#1FA893"],
    isi: function (id) {
      const bintang = [[40, 40], [90, 70], [150, 30], [220, 55], [300, 35], [350, 75], [380, 25], [260, 85]];
      let b = "";
      bintang.forEach(function (s, i) { b += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="' + (i % 3 === 0 ? 2 : 1.3) + '" fill="#E8F6FB" opacity=".8"/>'; });
      return b +
        '<path d="M0 232 L70 172 L130 202 L200 158 L268 196 L330 166 L400 226 V300 H0 Z" fill="#081426"/>' +
        '<ellipse cx="200" cy="240" rx="112" ry="22" fill="url(#air-' + id + ')"/>' +
        '<ellipse cx="200" cy="238" rx="80" ry="14" fill="#7FF0DC" opacity=".5"/>' +
        '<g class="api"><circle cx="150" cy="216" r="14" fill="#4CC9F0" opacity=".35"/><circle cx="212" cy="212" r="16" fill="#4CC9F0" opacity=".35"/><circle cx="262" cy="218" r="12" fill="#4CC9F0" opacity=".35"/>' +
        '<path d="M144 222 q-6 -14 2 -22 q2 8 8 10 q6 -8 2 -16 q10 8 6 22 Z" fill="#4CC9F0"/>' +
        '<path d="M205 220 q-7 -16 2 -26 q3 9 9 12 q7 -9 3 -19 q12 9 7 26 Z" fill="#7FDFFF"/>' +
        '<path d="M257 223 q-5 -12 2 -19 q2 7 7 9 q5 -7 2 -14 q9 7 5 19 Z" fill="#4CC9F0"/></g>' +
        '<path d="M180 190 q8 -14 2 -26 M230 184 q-8 -12 -2 -24" stroke="#9AD0EC" stroke-width="3" fill="none" opacity=".4" stroke-linecap="round"/>';
    }
  },
  "lombok": {
    label: "Pantai Lombok saat sore", langit: ["#FFD9A0", "#FF9E7D", "#FF8A6B"], air: ["#0E9AA7", "#12A5B8"],
    isi: function (id) {
      return matahari(320, 165, 24, id) + laut(id, 205) +
        '<path d="M0 262 Q200 242 400 264 V300 H0 Z" fill="#FFE8C7"/>' +
        '<path d="M0 262 Q200 242 400 264" stroke="#F2C29B" stroke-width="3" fill="none"/>' +
        palem(62, 262, 110, 1) + perahu(260, 228) + burung(180, 80) + burung(220, 60, 0.35);
    }
  },
  "dieng": {
    label: "Terasering Dieng berkabut", langit: ["#EAF7FA", "#CDEBF2", "#BFE6EE"], air: ["#57B87A", "#2E9E6B"],
    isi: function (id) {
      return matahari(90, 80, 15, id) +
        '<path d="M0 208 Q100 176 200 202 T400 196 V300 H0 Z" fill="#8FD0A0"/>' +
        '<path d="M0 232 Q120 204 240 228 T480 224 V300 H0 Z" fill="#57B87A"/>' +
        '<path d="M0 258 Q120 236 240 256 T480 254 V300 H0 Z" fill="#2E9E6B"/>' +
        '<path d="M20 224 Q120 200 220 220 M40 248 Q140 226 240 244" stroke="#EAF7FA" stroke-width="2" fill="none" opacity=".6"/>' +
        meru(310, 206, 3, "#0A3D62") +
        '<ellipse cx="120" cy="200" rx="70" ry="12" fill="#FFFFFF" opacity=".6"/>' +
        '<ellipse cx="300" cy="230" rx="80" ry="12" fill="#FFFFFF" opacity=".5"/>' +
        burung(220, 70, 0.4);
    }
  },
  "labuan-bajo": {
    label: "Teluk Bukit Padar", langit: ["#DFF6FF", "#9ADCF0", "#7FD1E8"], air: ["#2EC4B6", "#0E9AA7"],
    isi: function (id) {
      return matahari(70, 60, 14, id) + laut(id, 208) +
        '<path d="M-10 210 Q60 132 135 208 Z" fill="#C9A24B"/><path d="M-10 210 Q60 132 135 208" stroke="#8A6D2F" stroke-width="2.5" fill="none"/>' +
        '<path d="M110 212 Q185 122 262 210 Z" fill="#8FA85A"/><path d="M110 212 Q185 122 262 210" stroke="#5F7A3A" stroke-width="2.5" fill="none"/>' +
        '<path d="M235 212 Q305 142 380 210 Z" fill="#C9A24B"/><path d="M235 212 Q305 142 380 210" stroke="#8A6D2F" stroke-width="2.5" fill="none"/>' +
        '<path d="M0 252 Q200 238 400 254 V300 H0 Z" fill="#F6C6C7"/>' +
        perahu(170, 232) + burung(250, 60) + burung(290, 82, 0.35);
    }
  }
};

/* --- Perakit SVG utuh (dipanggil dari main.js & fallback foto) --- */
function adeganSVG(tipe, uid) {
  const s = SKENA[tipe] || SKENA["bali"];
  const id = String(uid || tipe).replace(/[^a-zA-Z0-9-]/g, "");
  const stops = function (warna) {
    return warna.map(function (w, i) {
      return '<stop offset="' + (i / (warna.length - 1)) + '" stop-color="' + w + '"/>';
    }).join("");
  };
  return '<svg class="adegan" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ' + s.label + '">' +
    '<defs>' +
    '<linearGradient id="lg-' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops(s.langit) + '</linearGradient>' +
    '<linearGradient id="air-' + id + '" x1="0" y1="0" x2="0" y2="1">' + stops(s.air) + '</linearGradient>' +
    '<radialGradient id="sun-' + id + '"><stop offset="0%" stop-color="#FFF3C4"/><stop offset="55%" stop-color="#FFB703" stop-opacity=".8"/><stop offset="100%" stop-color="#FFB703" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="400" height="300" fill="url(#lg-' + id + ')"/>' +
    s.isi(id) +
    '</svg>';
}
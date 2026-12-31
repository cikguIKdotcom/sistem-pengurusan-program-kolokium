/* ==========================================================================
   DATA SIMULASI & KONFIGURASI DINAMIK (CONFIG-DRIVEN)
   Mencerminkan struktur Google Sheets MASTER_KOLOKIUM & DB_KOLOKIUM_2027
   ========================================================================== */

const KALUMPANG_SVG = (size = 28, color = '#FACC15', extraClass = '') => `
<svg class="${extraClass}" width="${size}" height="${size}" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="translate(50,50)">
    <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.4"/>
    <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.4" transform="rotate(72)"/>
    <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.4" transform="rotate(144)"/>
    <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.4" transform="rotate(216)"/>
    <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${color}" fill-opacity="0.22" stroke="${color}" stroke-width="2.4" transform="rotate(288)"/>
    <line x1="0" y1="-13" x2="0" y2="-33" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/>
    <line x1="0" y1="-13" x2="0" y2="-33" stroke="${color}" stroke-width="1.6" stroke-linecap="round" transform="rotate(72)"/>
    <line x1="0" y1="-13" x2="0" y2="-33" stroke="${color}" stroke-width="1.6" stroke-linecap="round" transform="rotate(144)"/>
    <line x1="0" y1="-13" x2="0" y2="-33" stroke="${color}" stroke-width="1.6" stroke-linecap="round" transform="rotate(216)"/>
    <line x1="0" y1="-13" x2="0" y2="-33" stroke="${color}" stroke-width="1.6" stroke-linecap="round" transform="rotate(288)"/>
    <path d="M0 -18 C-2.5 -23 -2.5 -27 0 -31 C2.5 -27 2.5 -23 0 -18 Z" fill="${color}" fill-opacity="0.65" transform="rotate(36)"/>
    <path d="M0 -18 C-2.5 -23 -2.5 -27 0 -31 C2.5 -27 2.5 -23 0 -18 Z" fill="${color}" fill-opacity="0.65" transform="rotate(108)"/>
    <path d="M0 -18 C-2.5 -23 -2.5 -27 0 -31 C2.5 -27 2.5 -23 0 -18 Z" fill="${color}" fill-opacity="0.65" transform="rotate(180)"/>
    <path d="M0 -18 C-2.5 -23 -2.5 -27 0 -31 C2.5 -27 2.5 -23 0 -18 Z" fill="${color}" fill-opacity="0.65" transform="rotate(252)"/>
    <path d="M0 -18 C-2.5 -23 -2.5 -27 0 -31 C2.5 -27 2.5 -23 0 -18 Z" fill="${color}" fill-opacity="0.65" transform="rotate(324)"/>
    <circle r="10" fill="#111318" stroke="${color}" stroke-width="2.4"/>
    <circle r="4.5" fill="${color}"/>
  </g>
</svg>`;

const MOCK_QR_SVG = (code = 'KOL2027') => `
<svg width="86" height="86" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="QR Code ${code}">
  <rect width="86" height="86" rx="8" fill="#FFFFFF"/>
  <rect x="6" y="6" width="22" height="22" rx="2" stroke="#111318" stroke-width="4"/>
  <rect x="12" y="12" width="10" height="10" fill="#111318"/>
  <rect x="58" y="6" width="22" height="22" rx="2" stroke="#111318" stroke-width="4"/>
  <rect x="64" y="12" width="10" height="10" fill="#111318"/>
  <rect x="6" y="58" width="22" height="22" rx="2" stroke="#111318" stroke-width="4"/>
  <rect x="12" y="64" width="10" height="10" fill="#111318"/>
  <rect x="34" y="8" width="6" height="6" fill="#111318"/>
  <rect x="44" y="8" width="8" height="6" fill="#111318"/>
  <rect x="34" y="18" width="12" height="6" fill="#111318"/>
  <rect x="36" y="34" width="14" height="14" rx="2" fill="#EAB308"/>
  <rect x="40" y="38" width="6" height="6" fill="#111318"/>
  <rect x="8" y="36" width="8" height="6" fill="#111318"/>
  <rect x="20" y="36" width="10" height="12" fill="#111318"/>
  <rect x="56" y="36" width="10" height="6" fill="#111318"/>
  <rect x="70" y="36" width="10" height="10" fill="#111318"/>
  <rect x="34" y="54" width="8" height="10" fill="#111318"/>
  <rect x="46" y="56" width="14" height="6" fill="#111318"/>
  <rect x="64" y="54" width="14" height="8" fill="#111318"/>
  <rect x="36" y="70" width="12" height="10" fill="#111318"/>
  <rect x="54" y="68" width="8" height="12" fill="#111318"/>
  <rect x="66" y="68" width="14" height="12" fill="#111318"/>
</svg>`;

// Penjana Avatar Potret Profesional (jika gambar sebenar belum dimuat naik)
function makePortraitSvg(initials, accent = '#FACC15', bg = '#1E2433') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="#111318"/></linearGradient></defs>
    <rect width="128" height="128" rx="64" fill="url(#g)"/>
    <circle cx="64" cy="48" r="22" fill="${accent}" fill-opacity="0.24" stroke="${accent}" stroke-width="2.5"/>
    <path d="M26 116 C28 86, 100 86, 102 116" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2.5"/>
    <text x="64" y="55" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="22" font-weight="800">${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// Penjana Banner Rasmi Majlis 16:9 (Warisan Bunga Kalumpang & Bendera Negeri Perak)
function makeLedBannerSvg(kicker, title, subtitle, footer, theme = 'dark') {
  const isGold = theme === 'gold';
  const bg1 = isGold ? '#1B170A' : '#0E121B';
  const bg2 = isGold ? '#2D230B' : '#181E2E';
  const accent = '#FACC15';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="55%" stop-color="${bg2}"/>
        <stop offset="100%" stop-color="#0A0D14"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.20"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#bg)"/>
    <rect width="1600" height="900" fill="url(#glow)"/>
    <!-- Jalur Rasmi Bendera Negeri Perak (Atas & Bawah) -->
    <rect x="0" y="0" width="1600" height="10" fill="#FFFFFF"/>
    <rect x="0" y="10" width="1600" height="10" fill="#FACC15"/>
    <rect x="0" y="20" width="1600" height="10" fill="#111318"/>
    <rect x="0" y="870" width="1600" height="10" fill="#FFFFFF"/>
    <rect x="0" y="880" width="1600" height="10" fill="#FACC15"/>
    <rect x="0" y="890" width="1600" height="10" fill="#111318"/>
    <!-- Bingkai Dalaman Emas -->
    <rect x="52" y="56" width="1496" height="788" rx="28" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="2.5"/>
    <rect x="68" y="72" width="1464" height="756" rx="22" fill="none" stroke="#FFFFFF" stroke-opacity="0.10" stroke-width="1.5"/>
    <!-- Motif Bunga Kalumpang Perak Kiri & Kanan -->
    <g transform="translate(215,450) scale(3.1)" opacity="0.14">
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(72)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(144)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(216)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(288)"/>
      <circle r="10" fill="#111318" stroke="${accent}" stroke-width="2.5"/>
    </g>
    <g transform="translate(1385,450) scale(3.1)" opacity="0.14">
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(72)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(144)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(216)"/>
      <path d="M0 -10 C-9 -20 -11 -35 0 -46 C11 -35 9 -20 0 -10 Z" fill="${accent}" stroke="${accent}" stroke-width="2" transform="rotate(288)"/>
      <circle r="10" fill="#111318" stroke="${accent}" stroke-width="2.5"/>
    </g>
    <!-- Lencana Kalumpang Atas Tengah -->
    <g transform="translate(800,190) scale(1.25)">
      <circle r="54" fill="#111318" stroke="${accent}" stroke-width="2.5"/>
      <path d="M0 -8 C-7 -16 -9 -28 0 -37 C9 -28 7 -16 0 -8 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2"/>
      <path d="M0 -8 C-7 -16 -9 -28 0 -37 C9 -28 7 -16 0 -8 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2" transform="rotate(72)"/>
      <path d="M0 -8 C-7 -16 -9 -28 0 -37 C9 -28 7 -16 0 -8 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2" transform="rotate(144)"/>
      <path d="M0 -8 C-7 -16 -9 -28 0 -37 C9 -28 7 -16 0 -8 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2" transform="rotate(216)"/>
      <path d="M0 -8 C-7 -16 -9 -28 0 -37 C9 -28 7 -16 0 -8 Z" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="2" transform="rotate(288)"/>
      <circle r="8" fill="#111318" stroke="${accent}" stroke-width="2.2"/>
      <circle r="3.5" fill="${accent}"/>
    </g>
    <!-- Teks Rasmi Banner -->
    <rect x="470" y="278" width="660" height="44" rx="22" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-opacity="0.6" stroke-width="1.5"/>
    <text x="800" y="307" text-anchor="middle" fill="${accent}" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="21" font-weight="800" letter-spacing="3">${kicker}</text>
    <text x="800" y="425" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="68" font-weight="800">${title}</text>
    <rect x="680" y="462" width="240" height="6" rx="3" fill="${accent}"/>
    <text x="800" y="535" text-anchor="middle" fill="#FDE68A" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="30" font-weight="600">${subtitle}</text>
    <text x="800" y="690" text-anchor="middle" fill="#CBD5E1" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="22" font-weight="700">ANJURAN SEKTOR SUMBER TEKNOLOGI PENDIDIKAN, JABATAN PENDIDIKAN NEGERI PERAK</text>
    <text x="800" y="732" text-anchor="middle" fill="#94A3B8" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="20" font-weight="600">${footer}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const INITIAL_STATE = {
  edisiAktif: {
    edisi_id: 'KOL2027',
    kod_singkat: 'KOL27',
    tahun: 2027,
    nama_program: 'Kolokium XXXXX',
    singkatan: 'Kolokium XXXXX',
    anjuran: 'Anjuran Sektor Sumber Teknologi Pendidikan, Jabatan Pendidikan Negeri Perak',
    dikuasakan_oleh: 'Dikuasakan oleh Pejabat Pendidikan Negeri Perak Daerah Perak Tengah',
    tema: 'Memartabat Amalan Terbaik & Inovasi Pendidikan Berimpak Tinggi',
    tarikh: '12 – 13 Ogos 2027',
    tarikh_hari_akhir: '13 Ogos 2027',
    lokasi_utama: 'Dewan Besar & Bilik Seminar Utama, Perak Tengah',
    berat_awal_pct: 50,
    berat_akhir_pct: 50,
    min_juri: 2,
    maks_ahli: 5,
    status_pendaftaran: 'BUKA',
    mod_kelulusan_daftar: 'MENUNGGU', // 'MENUNGGU' (disyorkan: perlu semakan Ketua Urusetia) | 'AUTO_LULUS'
    tarikh_tutup_daftar: '31 Julai 2027',
    tarikh_tutup_iso: '2027-07-31T23:59',
    tarikh_mula_iso: '2027-08-12T08:30',
    tarikh_hari_akhir_iso: '2027-08-13T08:30',
    countdown_sasaran: 'HARI_KOLOKIUM',
    countdown_label_khusus: '',
    fasa_semasa: 'PUSINGAN_AWAL',
    garis_masa: [
      { id: 'PENDAFTARAN', label: 'Pendaftaran Peserta & Muat Naik Bahan', tarikh: '1 Jun – 31 Julai 2027', ringkas: 'Daftar individu/berkumpulan, muat naik gambar rasmi & aktifkan SSO.' },
      { id: 'PUSINGAN_AWAL', label: 'Saringan & Penjurian Pusingan Awal (50%)', tarikh: '12 Ogos 2027 (Pagi)', ringkas: 'Pembentangan serentak Venue 1–6 (YouTube Live Unlisted).' },
      { id: 'PENGUMUMAN_FINALIS', label: 'Pengesahan & Pengumuman Finalis Top-K', tarikh: '12 Ogos 2027 (2:00 PTG)', ringkas: 'Disahkan oleh Ketua Juri mengikut kategori & buka Slip QR Finalis.' },
      { id: 'HARI_KOLOKIUM', label: 'Pusingan Akhir (50%) & Majlis Penutupan', tarikh: '13 Ogos 2027 (Dewan Besar)', ringkas: 'Lapor diri finalis, pengesahan Urusetia Venue & penjurian akhir.' }
    ]
  },

  // Dokumen_Rasmi (Sudut Muat Turun Laman Utama · Boleh Diurus Super Admin)
  dokumenRasmi: [
    {
      doc_id: 'DOC-01',
      kategori: 'GARIS PANDUAN',
      tajuk: 'Kertas Konsep Rasmi Kolokium 2027',
      format: 'PDF · 2.4 MB',
      kemaskini: 'Edisi V2.1',
      penerangan: 'Syarat lengkap penyertaan, definisi kategori, format abstrak dan sistem pemarkahan 50% Awal + 50% Akhir.',
      url: 'https://drive.google.com/file/d/simulasi-kertas-konsep-2027/view',
      muat_turun: 342
    },
    {
      doc_id: 'DOC-02',
      kategori: 'TEMPLAT',
      tajuk: 'Templat Kertas Kerja & Abstrak (DOCX)',
      format: 'DOCX · 480 KB',
      kemaskini: 'Format APA 7',
      penerangan: 'Templat rasmi penulisan Kajian Tindakan & Inovasi Pendidikan beserta panduan abstrak maksimum 300 patah perkataan.',
      url: 'https://drive.google.com/file/d/simulasi-templat-kertas-2027/view',
      muat_turun: 289
    },
    {
      doc_id: 'DOC-03',
      kategori: 'TEMPLAT',
      tajuk: 'Templat Slaid Pembentangan & Poster Rasmi',
      format: 'PPTX · 6.1 MB',
      kemaskini: 'Tema Kalumpang',
      penerangan: 'Templat slaid 16:9 dan poster pameran A1 beridentiti Bunga Kalumpang & warna bendera Negeri Perak.',
      url: 'https://drive.google.com/file/d/simulasi-templat-slaid-2027/view',
      muat_turun: 215
    },
    {
      doc_id: 'DOC-04',
      kategori: 'PROGRAM',
      tajuk: 'Buku Program & Aturcara Induk (6 Venue)',
      format: 'PDF · 4.8 MB',
      kemaskini: 'Kemaskini Ogos 2027',
      penerangan: 'Jadual lengkap pembentangan Venue 1 hingga Venue 6, pautan YouTube Live dan pelan lokasi Dewan Besar.',
      url: 'https://drive.google.com/file/d/simulasi-buku-program-2027/view',
      muat_turun: 418
    }
  ],

  // Daftar Pengguna SSO (Users_Roles — Role-Strict Workspace!)
  ssoProfiles: [
    {
      id: 'guest',
      nama: 'Pelawat Awam',
      email: null,
      peranan: ['AWAM'],
      juri_gelaran: '',
      label: 'Pelawat Awam (Portal Umum)',
      organisasi: 'Orang Awam',
      no_tel: '',
      assignedVenues: [],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'ketua_juri',
      nama: 'Prof. Madya Dr. Razak bin Mansor',
      email: 'dr.razak.ketuajuri@gmail.com',
      peranan: ['KETUA_JURI'],
      juri_gelaran: 'Ketua Juri',
      label: 'Ketua Juri · Dr. Razak (@gmail.com)',
      organisasi: 'Fakulti Pendidikan, UPSI',
      no_tel: '019-5541201',
      assignedVenues: ['V6', 'V1', 'V2', 'V3', 'V4', 'V5'],
      assignedKategori: ['CAT_IN', 'CAT_KT'],
      status_aktif: true
    },
    {
      id: 'juri_2',
      nama: 'Dr. Suraya binti Ahmad',
      email: 'suraya.juri2@moe-dl.edu.my',
      peranan: ['JURI'],
      juri_gelaran: 'Juri 2',
      label: 'Juri 2 · Dr. Suraya (IPG Ipoh)',
      organisasi: 'IPG Kampus Ipoh',
      no_tel: '012-4419820',
      assignedVenues: ['V6', 'V1', 'V2'],
      assignedKategori: ['CAT_IN', 'CAT_KT'],
      status_aktif: true
    },
    {
      id: 'juri_3',
      nama: 'En. Zamri bin Ismail',
      email: 'zamri.juri3@gmail.com',
      peranan: ['JURI'],
      juri_gelaran: 'Juri 3 (Pusingan Awal)',
      label: 'Juri 3 (Pusingan Awal Sahaja) · En. Zamri (@gmail.com)',
      organisasi: 'PPD Perak Tengah',
      no_tel: '013-6612098',
      assignedVenues: ['V6', 'V1', 'V4', 'V5'],
      assignedPusingan: ['AWAL'],
      assignedKategori: ['CAT_IN', 'CAT_KT'],
      status_aktif: true
    },
    {
      id: 'juri_akhir_3',
      nama: 'En. Kamal bin Ariffin',
      email: 'kamal.juriakhir3@gmail.com',
      peranan: ['JURI'],
      juri_gelaran: 'Juri Finalis 3 (V6)',
      label: 'Juri Finalis · En. Kamal (Venue 6 · @gmail.com)',
      organisasi: 'Panel Industri STEM Perak',
      no_tel: '019-7734112',
      assignedVenues: ['V6'],
      assignedPusingan: ['AKHIR'],
      assignedKategori: ['CAT_IN', 'CAT_KT'],
      status_aktif: true
    },
    {
      id: 'ketua_urusetia',
      nama: 'Pn. Siti Aminah binti Musa',
      email: 'ketua.urusetia@moe-dl.edu.my',
      peranan: ['KETUA_URUSETIA'],
      juri_gelaran: '',
      label: 'Ketua Urusetia · Pn. Siti Aminah',
      organisasi: 'SSTP JPN Perak / PPD Perak Tengah',
      no_tel: '012-5550101',
      assignedVenues: ['V6', 'V1', 'V2', 'V3', 'V4', 'V5'],
      assignedKategori: ['CAT_IN', 'CAT_KT', 'CAT_AT'],
      status_aktif: true
    },
    {
      id: 'urusetia_v6',
      nama: 'En. Firdaus bin Azman',
      email: 'firdaus.venue6@moe-dl.edu.my',
      peranan: ['URUSETIA_VENUE'],
      juri_gelaran: '',
      label: 'Urusetia Venue 6 (Dewan Besar)',
      organisasi: 'SSTP, JPN Perak',
      no_tel: '013-5112098',
      assignedVenues: ['V6'],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'urusetia_v1',
      nama: 'Pn. Salmah binti Yusof',
      email: 'salmah.venue1@gmail.com',
      peranan: ['URUSETIA_VENUE'],
      juri_gelaran: '',
      label: 'Urusetia Venue 1 & 2 (@gmail.com)',
      organisasi: 'PPD Perak Tengah',
      no_tel: '017-6623104',
      assignedVenues: ['V1', 'V2'],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'publisiti',
      nama: 'Pn. Nurul Huda binti Karim',
      email: 'publisiti.kolokium@gmail.com',
      peranan: ['PUBLISITI'],
      juri_gelaran: '',
      label: 'Unit Publisiti (@gmail.com)',
      organisasi: 'Unit Media & Publisiti SSTP Perak',
      no_tel: '016-7789201',
      assignedVenues: [],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'operator_led',
      nama: 'En. Hafizuddin bin Razak',
      email: 'led.dewanbesar@moe-dl.edu.my',
      peranan: ['OPERATOR_LED'],
      juri_gelaran: '',
      label: 'Operator LED Dewan Besar (Khusus Skrin LED)',
      organisasi: 'Unit Teknikal AV · SSTP Perak / PPD Perak Tengah',
      no_tel: '013-5521088',
      assignedVenues: ['V6', 'V1', 'V2', 'V3', 'V4', 'V5'],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'admin',
      nama: 'Tn. Hj. Zulkifli bin Othman',
      email: 'admin.kolokium@moe-dl.edu.my',
      peranan: ['SUPER_ADMIN'],
      juri_gelaran: '',
      label: 'Super Admin (SSTP / PPD Perak Tengah)',
      organisasi: 'SSTP JPN Perak / PPD Perak Tengah',
      no_tel: '012-5550104',
      assignedVenues: ['V6', 'V1', 'V2', 'V3', 'V4', 'V5'],
      assignedKategori: ['CAT_IN', 'CAT_KT', 'CAT_AT'],
      status_aktif: true
    },
    {
      id: 'peserta_ketua',
      nama: 'Ts. Pn. Aisyah binti Rahman',
      email: 'aisyah.smkrpb@moe-dl.edu.my',
      peranan: ['PESERTA_KETUA'],
      juri_gelaran: 'Ketua Pembentang',
      label: 'Peserta (Ketua · ★ Finalis) · Ts. Pn. Aisyah (KOL27-IN-001)',
      organisasi: 'SMK Raja Permaisuri Bainun, Ipoh',
      no_tel: '019-5501234',
      peserta_id: 'KOL27-IN-001',
      assignedVenues: [],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'peserta_ahli',
      nama: 'En. Faizal bin Hashim',
      email: 'faizal.smkrpb@moe-dl.edu.my',
      peranan: ['PESERTA_AHLI'],
      juri_gelaran: 'Ahli Kumpulan',
      label: 'Peserta (Ahli · ★ Finalis) · En. Faizal (KOL27-IN-001 · Paparan)',
      organisasi: 'SMK Raja Permaisuri Bainun, Ipoh',
      no_tel: '019-5509988',
      peserta_id: 'KOL27-IN-001',
      assignedVenues: [],
      assignedKategori: [],
      status_aktif: true
    },
    {
      id: 'peserta_biasa',
      nama: 'Pn. Norazura binti Mahmud',
      email: 'norazura.smkkevii@moe-dl.edu.my',
      peranan: ['PESERTA_KETUA'],
      juri_gelaran: 'Ketua Pembentang',
      label: 'Peserta (Ketua · Bukan Finalis) · Pn. Norazura (KOL27-IN-004)',
      organisasi: 'SMK King Edward VII, Taiping',
      no_tel: '017-4452210',
      peserta_id: 'KOL27-IN-004',
      assignedVenues: [],
      assignedKategori: [],
      status_aktif: true
    }
  ],

  // Panel Juri Mengikut Venue & Pusingan (3+ Juri per Venue, boleh tambah)
  panelJuriVenue: {
    AKHIR_V6: [
      { user_id: 'ketua_juri', gelaran: 'Ketua Juri', nama: 'Prof. Madya Dr. Razak bin Mansor', email: 'dr.razak.ketuajuri@gmail.com', organisasi: 'Fakulti Pendidikan, UPSI' },
      { user_id: 'juri_2', gelaran: 'Juri 2', nama: 'Dr. Suraya binti Ahmad', email: 'suraya.juri2@moe-dl.edu.my', organisasi: 'IPG Kampus Ipoh' },
      { user_id: 'juri_akhir_3', gelaran: 'Juri 3', nama: 'En. Kamal bin Ariffin', email: 'kamal.juriakhir3@gmail.com', organisasi: 'Panel Industri STEM Perak' }
    ],
    AWAL_V6: [
      { user_id: 'ketua_juri', gelaran: 'Ketua Juri', nama: 'Prof. Madya Dr. Razak bin Mansor', email: 'dr.razak.ketuajuri@gmail.com', organisasi: 'Fakulti Pendidikan, UPSI' },
      { user_id: 'juri_2', gelaran: 'Juri 2', nama: 'Dr. Suraya binti Ahmad', email: 'suraya.juri2@moe-dl.edu.my', organisasi: 'IPG Kampus Ipoh' },
      { user_id: 'juri_3', gelaran: 'Juri 3', nama: 'En. Zamri bin Ismail', email: 'zamri.juri3@gmail.com', organisasi: 'PPD Perak Tengah' }
    ],
    AWAL_V1: [
      { user_id: 'ketua_juri', gelaran: 'Ketua Juri', nama: 'Prof. Madya Dr. Razak bin Mansor', email: 'dr.razak.ketuajuri@gmail.com', organisasi: 'Fakulti Pendidikan, UPSI' },
      { user_id: 'juri_2', gelaran: 'Juri 2', nama: 'Dr. Suraya binti Ahmad', email: 'suraya.juri2@moe-dl.edu.my', organisasi: 'IPG Kampus Ipoh' },
      { user_id: 'juri_3', gelaran: 'Juri 3', nama: 'En. Zamri bin Ismail', email: 'zamri.juri3@gmail.com', organisasi: 'PPD Perak Tengah' }
    ]
  },

  // Config_Kategori (Dinamik N Kategori · Menyokong Individu / Berkumpulan & Had Maks Ahli)
  kategori: [
    {
      kategori_id: 'CAT_IN',
      kod: 'IN',
      nama: 'Inovasi Pendidikan',
      penerangan: 'Produk, sistem digital, alat bantu mengajar atau kaedah baharu berimpak tinggi.',
      jenis_penyertaan: 'BERKUMPULAN',
      maks_ahli: 4,
      kuota_finalis_top_k: 3,
      venue_akhir_id: 'V6',
      wajib_kertas: true,
      wajib_slaid: true,
      wajib_poster: true,
      wajib_video: false
    },
    {
      kategori_id: 'CAT_KT',
      kod: 'KT',
      nama: 'Kajian Tindakan',
      penerangan: 'Penyelidikan tindakan sistematik untuk menambah baik PdP dan pengurusan pendidikan.',
      jenis_penyertaan: 'BERKUMPULAN',
      maks_ahli: 3,
      kuota_finalis_top_k: 5,
      venue_akhir_id: 'V6',
      wajib_kertas: true,
      wajib_slaid: true,
      wajib_poster: false,
      wajib_video: false
    },
    {
      kategori_id: 'CAT_AT',
      kod: 'AT',
      nama: 'Amalan Terbaik Digital (Kategori N)',
      penerangan: 'Contoh kategori individu yang boleh diaktifkan atau diubah suai pada tahun hadapan.',
      jenis_penyertaan: 'INDIVIDU',
      maks_ahli: 1,
      kuota_finalis_top_k: 3,
      venue_akhir_id: 'V6',
      wajib_kertas: true,
      wajib_slaid: true,
      wajib_poster: false,
      wajib_video: true
    }
  ],

  // Pangkalan Pengetahuan FAQ ChatBot (Boleh Disunting Super Admin Mengikut Kertas Konsep Tahunan)
  chatbotFaq: [
    {
      faq_id: 'FAQ-01',
      kata_kunci: 'sijil, e-sijil, esijil, kehadiran, muat turun sijil',
      soalan: 'Bagaimana cara mendapatkan e-Sijil Kehadiran atau Penyertaan?',
      jawapan: 'Pengunjung awam boleh memuat turun **e-Sijil Kehadiran (PDF A4)** di menu **Pendaftaran → Tab 🎓 e-Sijil Kehadiran** menggunakan **E-mel + Kod Resit Kehadiran**. Peserta berdaftar dan Panel Juri/Urusetia pula boleh memuat turun e-Sijil rasmi terus daripada portal SSO masing-masing.',
      rujukan: 'Kertas Konsep · Seksyen 8 (e-Sijil)'
    },
    {
      faq_id: 'FAQ-02',
      kata_kunci: 'masa, tempoh, minit, pembentangan, soal jawab, q&a',
      soalan: 'Berapa lama masa pembentangan dan sesi soal jawab (Q&A)?',
      jawapan: 'Setiap pasukan diberikan **10 minit untuk pembentangan** diikuti **5 minit sesi soal jawab (Q&A)** bersama Panel Juri. Urusetia Venue memaparkan **Pemasa Pentas secara langsung** pada skrin dewan dan Live Dashboard.',
      rujukan: 'Kertas Konsep · Seksyen 5 (Format Pembentangan)'
    },
    {
      faq_id: 'FAQ-03',
      kata_kunci: 'pakaian, etika, baju, korporat, rasmi, hadir',
      soalan: 'Apakah kod pakaian rasmi bagi pembentang dan finalis?',
      jawapan: 'Semua pembentang, finalis dan pegawai hendaklah berpakaian **rasmi korporat / batik rasmi KPM / pakaian pejabat kemas** serta mendaftar diri di kaunter Urusetia Venue sekurang-kurangnya **30 minit sebelum sesi bermula** dengan membawa **Slip QR Finalis**.',
      rujukan: 'Kertas Konsep · Seksyen 7 (Etika & Kehadiran)'
    }
  ],

  // Banner Rasmi Majlis untuk Mod LED Dewan Besar (Boleh Muat Naik Gambar Sendiri oleh Operator LED / Super Admin)
  ledActiveBannerId: 'BNR-01',
  ledBanners: [
    {
      id: 'BNR-01',
      is_template: true,
      template_theme: 'dark',
      tajuk: 'Backdrop Rasmi Majlis Perasmian & Selamat Datang',
      kategori: 'Perasmian',
      gambar_url: makeLedBannerSvg(
        'SELAMAT DATANG · DEWAN BESAR PERAK TENGAH',
        'KOLOKIUM XXXXX 2027',
        'Memartabat Amalan Terbaik &amp; Inovasi Pendidikan Berimpak Tinggi',
        'Dikuasakan oleh Pejabat Pendidikan Negeri Perak Daerah Perak Tengah · 12 – 13 Ogos 2027',
        'dark'
      ),
      dimuat_naik_oleh: 'Templat Rasmi SSTP Perak',
      tarikh: '12 Ogos 2027'
    },
    {
      id: 'BNR-02',
      is_template: true,
      template_theme: 'gold',
      tajuk: 'Slaid Rehat, Minum Pagi & Penyelarasan Penjurian',
      kategori: 'Rehat',
      gambar_url: makeLedBannerSvg(
        'SESI REHAT &amp; PENYELARASAN PANEL JURI',
        'REHAT SEMENTARA',
        'Sesi Pembentangan Seterusnya Akan Bersambung Sebentar Lagi',
        'Imbas Kod QR Portal untuk Semakan Aturcara &amp; e-Sijil Kehadiran Digital',
        'gold'
      ),
      dimuat_naik_oleh: 'Templat Rasmi SSTP Perak',
      tarikh: '12 Ogos 2027'
    }
  ],

  // Config_Venue (6 Venue — 100% YouTube Live Unlisted + Aturcara Semasa Venue)
  venues: [
    {
      venue_id: 'V6',
      kod: 'VENUE 6',
      nama: 'Venue 6 — Inovasi',
      lokasi: 'Dewan Besar',
      kategori_id: 'CAT_IN',
      kategori_nama: 'Inovasi Pendidikan',
      isDewanBesar: true,
      status_venue: 'LIVE',
      status_pembentangan: 'MEMBENTANG',
      peserta_semasa_id: 'KOL27-IN-001',
      peserta_seterusnya_id: 'KOL27-IN-002',
      youtube_live_url: 'https://www.youtube.com/watch?v=w6owCCs97Tc',
      youtube_live_id: 'w6owCCs97Tc',
      youtube_sample_title: 'Karnival Digital & Inovasi Negeri Perak 2024',
      youtube_sample_channel: 'SSTP JPN PERAK',
      kod_finalis_hari_ini: 'FIN-V6-27',
      penonton: 184,
      urusetia: 'En. Firdaus bin Azman',
      kemaskini: '10:22 AM',
      aturcara: [
        { masa: '08:30 AM', perkara: 'Pendaftaran Peserta & Persediaan Pameran Inovasi', status: 'SELESAI' },
        { masa: '09:30 AM', perkara: 'Ucapan Perasmian & Taklimat Penjurian Inovasi', status: 'SELESAI' },
        { masa: '10:10 AM', perkara: 'Sesi Pembentangan Inovasi Pusingan Awal (Giliran 1–4)', status: 'SEMASA' },
        { masa: '12:30 PM', perkara: 'Rehat & Penyelarasan Markah Panel Juri', status: 'AKAN_DATANG' },
        { masa: '02:15 PM', perkara: 'Pusingan Akhir Inovasi (Top-3 Dewan Besar)', status: 'AKAN_DATANG' }
      ]
    },
    {
      venue_id: 'V1',
      kod: 'VENUE 1',
      nama: 'Venue 1 — Kajian Tindakan',
      lokasi: 'Bilik Seminar Kalumpang 1',
      kategori_id: 'CAT_KT',
      kategori_nama: 'Kajian Tindakan',
      isDewanBesar: false,
      status_venue: 'LIVE',
      status_pembentangan: 'MEMBENTANG',
      peserta_semasa_id: 'KOL27-KT-001',
      peserta_seterusnya_id: 'KOL27-KT-002',
      youtube_live_url: 'https://www.youtube.com/watch?v=01a9h3EKtc0',
      youtube_live_id: '01a9h3EKtc0',
      youtube_sample_title: 'Pembentangan Kajian Tindakan — Kaedah Nepo Algebra Ting. 2',
      youtube_sample_channel: 'Cikgu Fatimah IBU',
      kod_finalis_hari_ini: 'FIN-V1-27',
      penonton: 62,
      urusetia: 'Pn. Salmah binti Yusof',
      kemaskini: '10:20 AM',
      aturcara: [
        { masa: '09:00 AM', perkara: 'Taklimat Pembentang & Semakan Slaid Venue 1', status: 'SELESAI' },
        { masa: '10:10 AM', perkara: 'Pembentangan Kajian Tindakan Sesi Pagi (Matematik & BM)', status: 'SEMASA' },
        { masa: '11:30 AM', perkara: 'Sesi Rumusan & Penyerahan Markah Panel Juri', status: 'AKAN_DATANG' }
      ]
    },
    {
      venue_id: 'V2',
      kod: 'VENUE 2',
      nama: 'Venue 2 — Kajian Tindakan',
      lokasi: 'Bilik Seminar Kalumpang 2',
      kategori_id: 'CAT_KT',
      kategori_nama: 'Kajian Tindakan',
      isDewanBesar: false,
      status_venue: 'LIVE',
      status_pembentangan: 'SOAL_JAWAB',
      peserta_semasa_id: 'KOL27-KT-003',
      peserta_seterusnya_id: 'KOL27-KT-004',
      youtube_live_url: 'https://www.youtube.com/watch?v=Y7Ym_sWZg1o',
      youtube_live_id: 'Y7Ym_sWZg1o',
      youtube_sample_title: 'Kolokium Kajian Tindakan Antarabangsa E-Jerai 3.0 (Bilik 1)',
      youtube_sample_channel: 'PPD KUALA MUDA',
      kod_finalis_hari_ini: 'FIN-V2-27',
      penonton: 51,
      urusetia: 'Pn. Salmah binti Yusof',
      kemaskini: '10:24 AM',
      aturcara: [
        { masa: '09:00 AM', perkara: 'Pendaftaran Bilik & Ujian Audio YouTube Live', status: 'SELESAI' },
        { masa: '10:10 AM', perkara: 'Pembentangan Sains & Bahasa Inggeris (Sesi Q&A)', status: 'SEMASA' },
        { masa: '11:30 AM', perkara: 'Penutup Sesi Pagi Venue 2', status: 'AKAN_DATANG' }
      ]
    },
    {
      venue_id: 'V3',
      kod: 'VENUE 3',
      nama: 'Venue 3 — Kajian Tindakan',
      lokasi: 'Bilik Seminar Kalumpang 3',
      kategori_id: 'CAT_KT',
      kategori_nama: 'Kajian Tindakan',
      isDewanBesar: false,
      status_venue: 'LIVE',
      status_pembentangan: 'MEMBENTANG',
      peserta_semasa_id: 'KOL27-KT-005',
      peserta_seterusnya_id: 'KOL27-KT-006',
      youtube_live_url: 'https://www.youtube.com/watch?v=WNRvtfqWiP8',
      youtube_live_id: 'WNRvtfqWiP8',
      youtube_sample_title: 'Bengkel Kajian Tindakan Pendidikan Islam 2025',
      youtube_sample_channel: 'PPD Batang Padang',
      kod_finalis_hari_ini: 'FIN-V3-27',
      penonton: 39,
      urusetia: 'Cik Ainul Mardhiah',
      kemaskini: '10:15 AM',
      aturcara: [
        { masa: '09:15 AM', perkara: 'Pembentangan Kumpulan Pertama', status: 'SELESAI' },
        { masa: '10:15 AM', perkara: 'Pembentangan Kajian Tindakan Pendidikan Islam', status: 'SEMASA' },
        { masa: '11:15 AM', perkara: 'Sesi Soal Jawab & Rumusan Panel Venue 3', status: 'AKAN_DATANG' }
      ]
    },
    {
      venue_id: 'V4',
      kod: 'VENUE 4',
      nama: 'Venue 4 — Kajian Tindakan',
      lokasi: 'Bilik Seminar Kalumpang 4',
      kategori_id: 'CAT_KT',
      kategori_nama: 'Kajian Tindakan',
      isDewanBesar: false,
      status_venue: 'LIVE',
      status_pembentangan: 'MEMBENTANG',
      peserta_semasa_id: 'KOL27-KT-006',
      peserta_seterusnya_id: 'KOL27-KT-007',
      youtube_live_url: 'https://www.youtube.com/watch?v=48mVstf5Dns',
      youtube_live_id: '48mVstf5Dns',
      youtube_sample_title: 'Webinar Kepimpinan STEM & Digital Pendidikan',
      youtube_sample_channel: 'IABCU KPM',
      kod_finalis_hari_ini: 'FIN-V4-27',
      penonton: 47,
      urusetia: 'En. Shahrul Nizam',
      kemaskini: '10:21 AM',
      aturcara: [
        { masa: '09:15 AM', perkara: 'Taklimat Moderator Venue 4', status: 'SELESAI' },
        { masa: '10:10 AM', perkara: 'Pembentangan Literasi Awal & Sains Komputer', status: 'SEMASA' },
        { masa: '11:45 AM', perkara: 'Moderasi Markah Venue 4', status: 'AKAN_DATANG' }
      ]
    },
    {
      venue_id: 'V5',
      kod: 'VENUE 5',
      nama: 'Venue 5 — Kajian Tindakan',
      lokasi: 'Bilik Seminar Kalumpang 5',
      kategori_id: 'CAT_KT',
      kategori_nama: 'Kajian Tindakan',
      isDewanBesar: false,
      status_venue: 'LIVE',
      status_pembentangan: 'MEMBENTANG',
      peserta_semasa_id: 'KOL27-KT-008',
      peserta_seterusnya_id: 'KOL27-KT-009',
      youtube_live_url: 'https://www.youtube.com/watch?v=xiCzYAr7CDE',
      youtube_live_id: 'xiCzYAr7CDE',
      youtube_sample_title: 'Kolokium Kajian Tindakan Pendidikan Khas Kebangsaan Ke-5',
      youtube_sample_channel: 'EduwebTV KPM',
      kod_finalis_hari_ini: 'FIN-V5-27',
      penonton: 58,
      urusetia: 'Pn. Rohana Latif',
      kemaskini: '10:23 AM',
      aturcara: [
        { masa: '09:15 AM', perkara: 'Sesi Pembukaan Venue 5', status: 'SELESAI' },
        { masa: '10:10 AM', perkara: 'Pembentangan Kesejahteraan Murid & Geografi', status: 'SEMASA' },
        { masa: '11:45 AM', perkara: 'Sesi Penutup & Soal Jawab Terbuka', status: 'AKAN_DATANG' }
      ]
    }
  ],

  // Pendaftaran_Peserta (Dilengkapi gambar_url + markah dikaitkan dengan Ketua Juri, Juri 2, Juri 3)
  peserta: [
    // --- INOVASI (Venue 6 - Dewan Besar) ---
    {
      peserta_id: 'KOL27-IN-001',
      kategori_id: 'CAT_IN',
      venue_awal_id: 'V6',
      giliran_awal: 1,
      masa_slot: '10:10 – 10:30 AM',
      nama_ketua: 'Ts. Pn. Aisyah binti Rahman',
      email_ketua: 'aisyah.smkrpb@moe-dl.edu.my',
      no_tel: '019-5501234',
      gambar_url: 'assets/peserta/KOL27-IN-001.jpg',
      ahli: ['En. Faizal bin Hashim', 'Cik Nadia binti Kamarul'],
      ahli_detail: [
        { nama: 'En. Faizal bin Hashim', email: 'faizal.smkrpb@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-IN-001-A1.svg' },
        { nama: 'Cik Nadia binti Kamarul', email: 'nadia.smkrpb@gmail.com', gambar_url: 'assets/peserta/KOL27-IN-001-A2.svg' }
      ],
      jenis_org: 'Guru / Warga Sekolah',
      kod_org: 'AEA2041',
      organisasi: 'SEKOLAH MENENGAH KEBANGSAAN RAJA PERMAISURI BAINUN',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      edit_count: 0,
      maks_edit: 3,
      sejarah_edit: [],
      tajuk: 'Kit IoT "PerakSmartLab": Pengesanan Eksperimen Sains Berbantukan AI & Papan Pemuka Masa Nyata',
      butiran_led: 'Kit sensor kos rendah bersepadu analitik AI bagi mempercepat amali Sains Tingkatan 4 di makmal sekolah.',
      abstrak: 'Inovasi PerakSmartLab membangunkan kit penderia mikro-pengawal berkos rendah yang membolehkan murid merekod bacaan suhu, pH dan kekonduksian secara automatik ke papan pemuka web. Ujian rintis di 6 sekolah menengah Perak menunjukkan peningkatan 41% ketepatan data amali.',
      persetujuan_repositari: 'TERHAD_SSO',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: true,
      masa_lapor_diri: '08:38 AM',
      hadir_akhir: true,
      masa_hadir_akhir: '08:42 AM',
      tarikh_hadir_akhir: '13 Ogos 2027',
      kaedah_hadir_akhir: 'KAUNTER_URUSETIA',
      disahkan_hadir_oleh: 'En. Firdaus bin Azman (Urusetia Venue 6)',
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 91.5 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 89.0 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 90.5 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 92.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 89.5 }
      ]
    },
    {
      peserta_id: 'KOL27-IN-002',
      kategori_id: 'CAT_IN',
      venue_awal_id: 'V6',
      giliran_awal: 2,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'En. Muhammad Syafiq bin Rosli',
      gambar_url: 'assets/peserta/KOL27-IN-002.jpg',
      ahli: ['Pn. Liyana binti Zaki'],
      ahli_detail: [
        { nama: 'Pn. Liyana binti Zaki', email: 'liyana.sksa@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-IN-002-A1.svg' }
      ],
      organisasi: 'SK Seri Ampang, Ipoh',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      tajuk: 'Papan Permainan Hibrid AR "Jejak Kalumpang" untuk Pemulihan Literasi & Numerasi Tahap 1',
      butiran_led: 'Menggabungkan kad fizikal bermotif warisan Perak dan imbasan Realiti Terimbuh (AR) bagi murid pemulihan.',
      abstrak: 'Jejak Kalumpang ialah inovasi bahan bantu mengajar hibrid yang menggabungkan papan permainan fizikal dan kad AR tanpa memerlukan internet berkelajuan tinggi. Dapatan menunjukkan penguasaan suku kata tertutup meningkat daripada 48% kepada 90% dalam 6 minggu.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: true,
      masa_lapor_diri: '08:55 AM',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 87.5 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 89.0 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 88.5 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 90.0 }
      ]
    },
    {
      peserta_id: 'KOL27-IN-003',
      kategori_id: 'CAT_IN',
      venue_awal_id: 'V6',
      giliran_awal: 3,
      masa_slot: '11:00 – 11:20 AM',
      nama_ketua: 'Dr. Kavitha a/p Subramaniam',
      gambar_url: 'assets/peserta/KOL27-IN-003.jpg',
      ahli: ['En. Lim Wei Jian'],
      ahli_detail: [
        { nama: 'En. Lim Wei Jian', email: 'weijian.kvkk@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-IN-003-A1.svg' }
      ],
      organisasi: 'Kolej Vokasional Kuala Kangsar',
      daerah: 'KUALA KANGSAR',
      negeri: 'PERAK',
      tajuk: 'Simulator Litar Pneumatik Interaktif Berasaskan Web untuk Latihan Kemahiran TVET',
      butiran_led: 'Simulator pelayar tanpa pemasangan perisian bagi latihan reka bentuk litar pneumatik secara kendiri.',
      abstrak: 'Simulator ini dibina bagi mengatasi kekangan bilangan bengkel fizikal di kolej vokasional. Pelajar dapat membina, menguji injap dan mengesan kerosakan litar sebelum sesi amali sebenar.',
      persetujuan_repositari: 'EMBARGO_INOVASI',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      masa_lapor_diri: '',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 85.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 84.0 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 86.0 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 86.0 }
      ]
    },
    {
      peserta_id: 'KOL27-IN-004',
      kategori_id: 'CAT_IN',
      venue_awal_id: 'V6',
      giliran_awal: 4,
      masa_slot: '11:25 – 11:45 AM',
      nama_ketua: 'Pn. Norazura binti Mahmud',
      email_ketua: 'norazura.smkkevii@moe-dl.edu.my',
      no_tel: '017-4452210',
      gambar_url: 'assets/peserta/KOL27-IN-004.svg',
      ahli: [],
      ahli_detail: [],
      jenis_org: 'Guru / Warga Sekolah',
      kod_org: 'AEB6051',
      organisasi: 'SEKOLAH MENENGAH KEBANGSAAN KING EDWARD VII',
      daerah: 'LARUT MATANG DAN SELAMA',
      negeri: 'PERAK',
      edit_count: 0,
      maks_edit: 3,
      sejarah_edit: [],
      tajuk: 'Modul Mikro-Pembelajaran "SejarahKita" Menggunakan Garis Masa Audio Interaktif',
      butiran_led: 'Aplikasi garis masa audio pendek berstruktur peta pemikiran untuk ulang kaji pantas Sejarah SPM.',
      abstrak: 'SejarahKita menyediakan kapsul audio 3 minit disertai peta kronologi interaktif yang memudahkan murid mengingat fakta utama Sejarah KSSM.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'MENUNGGU',
      layak_akhir: false,
      markah_awal_juri: [
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 81.5 }
      ],
      markah_akhir_juri: []
    },

    // --- KAJIAN TINDAKAN (Venue 1 hingga Venue 5) ---
    {
      peserta_id: 'KOL27-KT-001',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V1',
      giliran_awal: 1,
      masa_slot: '10:10 – 10:30 AM',
      nama_ketua: 'Cikgu Amirul Hakim bin Salleh',
      gambar_url: 'assets/peserta/KOL27-KT-001.jpg',
      ahli: ['Pn. Maznah binti Idris'],
      ahli_detail: [
        { nama: 'Pn. Maznah binti Idris', email: 'maznah.skc@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-KT-001-A1.svg' }
      ],
      organisasi: 'SK Clifford, Kuala Kangsar',
      daerah: 'KUALA KANGSAR',
      negeri: 'PERAK',
      tajuk: 'Penggunaan Teknik "Kotak Pecahan Visual" Meningkatkan Penguasaan Operasi Pecahan Murid Tahun 5',
      butiran_led: 'Intervensi manipulatif visual berperingkat bagi menyelesaikan kekeliruan penyebut tak sama dalam Matematik.',
      abstrak: 'Kajian tindakan ini melibatkan 28 orang murid Tahun 5 yang lemah dalam penambahan dan penolakan pecahan tak sama penyebut. Penggunaan Kotak Pecahan Visual meningkatkan skor min ujian pasca sebanyak 36.4%.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      hadir_akhir: false,
      masa_hadir_akhir: '',
      tarikh_hadir_akhir: '',
      kaedah_hadir_akhir: '',
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 90.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 89.5 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 89.0 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 91.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 89.5 }
      ]
    },
    {
      peserta_id: 'KOL27-KT-002',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V1',
      giliran_awal: 2,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'Pn. Farah Wahida binti Zainal',
      gambar_url: 'assets/peserta/KOL27-KT-002.jpg',
      ahli: [],
      organisasi: 'SMK Anderson, Ipoh',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      tajuk: 'Kaedah "Kerangka 3-Warna" dalam Penulisan Karangan Berformat Bahasa Melayu Tingkatan 4',
      butiran_led: 'Kod warna berstruktur bagi membantu murid membina isi, huraian dan contoh secara koheren.',
      abstrak: 'Kajian ini meneroka keberkesanan teknik pengekodan 3 warna untuk menyusun perenggan karangan respons terbuka. Hasil analisis skrip menunjukkan peningkatan ketara dari segi pengolahan dan kematangan ayat.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      masa_lapor_diri: '',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 86.5 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 85.5 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 87.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 86.0 }
      ]
    },
    {
      peserta_id: 'KOL27-KT-003',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V2',
      giliran_awal: 1,
      masa_slot: '10:10 – 10:30 AM',
      nama_ketua: 'En. Tan Boon Hock',
      gambar_url: 'assets/peserta/KOL27-KT-003.svg',
      ahli: ['Cik Wong Mei Ling'],
      ahli_detail: [
        { nama: 'Cik Wong Mei Ling', email: 'meiling.samtet@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-KT-003-A1.svg' }
      ],
      organisasi: 'SMJK Sam Tet, Ipoh',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      tajuk: 'Pendekatan Gamifikasi Berasaskan Maklum Balas Pantas untuk Konsep Kimia Stoikiometri',
      butiran_led: 'Sesi kuiz berpasukan berperingkat bagi mengurangkan kebimbangan murid terhadap pengiraan mol.',
      abstrak: 'Kajian melibatkan 34 murid Tingkatan 4 aliran Sains. Pendekatan gamifikasi berstruktur berjaya meningkatkan penglibatan aktif dalam kelas dan menurunkan kadar salah konsep pengiraan mol daripada 58% kepada 14%.',
      persetujuan_repositari: 'TERHAD_SSO',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      masa_lapor_diri: '',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 88.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 87.5 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 88.5 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 88.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 87.0 }
      ]
    },
    {
      peserta_id: 'KOL27-KT-004',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V2',
      giliran_awal: 2,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'Pn. Haslinda binti Harun',
      gambar_url: 'assets/peserta/KOL27-KT-004.jpg',
      ahli: [],
      organisasi: 'SK Seri Iskandar, Perak Tengah',
      daerah: 'PERAK TENGAH',
      negeri: 'PERAK',
      tajuk: 'Strategi "Baca-Lakar-Cerita" dalam Meningkatkan Kefahaman Petikan Bahasa Inggeris Tahun 6',
      butiran_led: 'Gabungan lakaran pantas 4 petak untuk membantu murid luar bandar memahami struktur naratif.',
      abstrak: 'Strategi visual Baca-Lakar-Cerita digunakan selama 8 minggu bersama 25 murid Tahun 6. Skor kefahaman inferens meningkat sebanyak 29% dengan tahap keyakinan bertutur yang lebih tinggi.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 81.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 82.0 }
      ],
      markah_akhir_juri: []
    },
    {
      peserta_id: 'KOL27-KT-005',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V3',
      giliran_awal: 1,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'Ustaz Khairul Anuar bin Bakar',
      gambar_url: 'assets/peserta/KOL27-KT-005.jpg',
      ahli: [],
      organisasi: 'SMKA Sultan Azlan Shah, Seri Iskandar',
      daerah: 'PERAK TENGAH',
      negeri: 'PERAK',
      tajuk: 'Kaedah "Irama & Peta Akar" dalam Penguasaan Hukum Tajwid dan Hafazan Terpilih',
      butiran_led: 'Teknik asosiasi irama ringkas dan peta cabang hukum bagi mempercepat ingatan murid Tingkatan 2.',
      abstrak: 'Kajian tindakan ini menilai impak kaedah Irama & Peta Akar terhadap kelancaran bacaan bertajwid 30 murid Tingkatan 2. Dapatan ujian lisan menunjukkan peningkatan ketepatan makhraj dan hukum mad.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      masa_lapor_diri: '',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 85.0 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 86.0 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 85.0 }
      ]
    },
    {
      peserta_id: 'KOL27-KT-006',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V4',
      giliran_awal: 1,
      masa_slot: '10:10 – 10:30 AM',
      nama_ketua: 'Pn. Malathi a/p Krishnan',
      gambar_url: 'assets/peserta/KOL27-KT-006.jpg',
      ahli: ['En. Suresh a/l Velu'],
      ahli_detail: [
        { nama: 'En. Suresh a/l Velu', email: 'suresh.sjkt@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-KT-006-A1.svg' }
      ],
      organisasi: 'SJKT Kampung Simee, Ipoh',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      tajuk: 'Kit Kad Bunyi Fonik Pelbagai Deria untuk Kemahiran Membaca Awal Tahun 1',
      butiran_led: 'Pendekatan taktil dan auditori bagi mengurangkan keciciran literasi asas pada awal persekolahan.',
      abstrak: 'Kajian memfokuskan 18 murid Tahun 1 yang memerlukan bimbingan awal membaca. Intervensi multisensori selama 10 minggu membantu 16 daripada 18 murid melepasi tahap penguasaan minimum.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: true,
      venue_akhir_id: 'V6',
      lapor_diri_akhir: false,
      masa_lapor_diri: '',
      hadir_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 87.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 86.5 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 87.5 }
      ],
      markah_akhir_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 89.0 },
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 87.5 }
      ]
    },
    {
      peserta_id: 'KOL27-KT-007',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V4',
      giliran_awal: 2,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'En. Mohd Ridzuan bin Daud',
      gambar_url: 'assets/peserta/KOL27-KT-007.jpg',
      ahli: [],
      organisasi: 'SMK Sultan Yusuf, Batu Gajah',
      daerah: 'KINTA SELATAN',
      negeri: 'PERAK',
      tajuk: 'Bimbingan Rakan Sebaya Berstruktur dalam Pengaturcaraan Asas Python Tingkatan 3',
      butiran_led: 'Model "Driver-Navigator" berpasangan bagi mengurangkan ralat sintaks dalam subjek Asas Sains Komputer.',
      abstrak: 'Penggunaan model pengaturcaraan berpasangan berstruktur dalam kelas ASK meningkatkan keupayaan murid menyahpepijat kod kendiri dan meningkatkan keyakinan menyelesaikan tugasan projek.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'DILULUSKAN',
      layak_akhir: false,
      markah_awal_juri: [
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 80.5 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 79.5 }
      ],
      markah_akhir_juri: []
    },
    {
      peserta_id: 'KOL27-KT-008',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V5',
      giliran_awal: 1,
      masa_slot: '10:10 – 10:30 AM',
      nama_ketua: 'Pn. Nurul Izzati binti Hamid',
      gambar_url: 'assets/peserta/KOL27-KT-008.jpg',
      ahli: ['Cik Syahirah binti Ali'],
      ahli_detail: [
        { nama: 'Cik Syahirah binti Ali', email: 'syahirah.acs@moe-dl.edu.my', gambar_url: 'assets/peserta/KOL27-KT-008-A1.svg' }
      ],
      organisasi: 'SK Methodist (ACS), Teluk Intan',
      daerah: 'HILIR PERAK',
      negeri: 'PERAK',
      tajuk: 'Jurnal Refleksi Bergambar untuk Menangani Isu Kehadiran & Motivasi Murid Tahap 2',
      butiran_led: 'Intervensi sokongan emosi berteraskan buku log visual mingguan bersama guru kelas dan ibu bapa.',
      abstrak: 'Kajian tindakan berfokuskan kesejahteraan murid ini menunjukkan peningkatan purata kehadiran murid sasaran daripada 71% kepada 93% dalam tempoh satu penggal.',
      persetujuan_repositari: 'TERHAD_SSO',
      status_semakan: 'DILULUSKAN',
      layak_akhir: false,
      markah_awal_juri: [
        { juri_id: 'ketua_juri', juri: 'Ketua Juri · Dr. Razak', skor: 83.0 },
        { juri_id: 'juri_3', juri: 'Juri 3 · En. Zamri', skor: 84.0 }
      ],
      markah_akhir_juri: []
    },
    {
      peserta_id: 'KOL27-KT-009',
      kategori_id: 'CAT_KT',
      venue_awal_id: 'V5',
      giliran_awal: 2,
      masa_slot: '10:35 – 10:55 AM',
      nama_ketua: 'En. Wan Azhar bin Wan Chik',
      gambar_url: 'assets/peserta/KOL27-KT-009.jpg',
      ahli: [],
      organisasi: 'SMK Pangkor, Manjung',
      daerah: 'MANJUNG',
      negeri: 'PERAK',
      tajuk: 'Pembelajaran Berasaskan Projek Komuniti Pulau dalam Mata Pelajaran Geografi Tingkatan 3',
      butiran_led: 'Pemetaan ekosistem pesisir Pulau Pangkor bersama komuniti nelayan bagi pemerkasaan KBAT Geografi.',
      abstrak: 'Pelibatan murid dalam projek lapangan komuniti berjaya meningkatkan penguasaan kemahiran mentafsir data geografi dan kesedaran kelestarian alam sekitar tempatan.',
      persetujuan_repositari: 'AWAM',
      status_semakan: 'PERLU_KEMASKINI',
      catatan_status: 'Sila muat naik semula Kertas Kerja PDF (lampiran jadual dapatan tidak jelas) dan pastikan abstrak tidak melebihi 300 patah perkataan.',
      status_dikemaskini_oleh: 'Prof. Madya Dr. Razak bin Mansor (Ketua Juri)',
      status_dikemaskini_masa: '12 Ogos 2027 · 09:30 AM',
      layak_akhir: false,
      markah_awal_juri: [
        { juri_id: 'juri_2', juri: 'Juri 2 · Dr. Suraya', skor: 82.0 }
      ],
      markah_akhir_juri: []
    }
  ],

  // Config_Rubrik (Dinamik Mengikut Kategori & Pusingan)
  rubrik: {
    CAT_IN: {
      AWAL: [
        { id: 'R_IN_A1', nama: 'Keaslian & Kreativiti Idea Inovasi', skala: '1-3: Asas | 4-6: Baik | 7-8: Tinggi | 9-10: Luar Biasa', maks: 10, berat: 25 },
        { id: 'R_IN_A2', nama: 'Kebolehgunaan & Kesignifikanan dalam Pendidikan', skala: 'Sejauh mana inovasi menyelesaikan masalah sebenar PdP/pengurusan', maks: 10, berat: 25 },
        { id: 'R_IN_A3', nama: 'Impak & Bukti Keberkesanan (Data Rintis)', skala: 'Kualiti data peningkatan prestasi, penjimatan masa/kos', maks: 10, berat: 25 },
        { id: 'R_IN_A4', nama: 'Potensi Replikasi & Kelestarian', skala: 'Mudah diadaptasi oleh sekolah/institusi lain di Perak', maks: 10, berat: 15 },
        { id: 'R_IN_A5', nama: 'Kualiti Dokumentasi & Penyampaian', skala: 'Kejelasan laporan, slaid, demonstrasi & pengurusan masa', maks: 10, berat: 10 }
      ],
      AKHIR: [
        { id: 'R_IN_F1', nama: 'Demonstrasi Langsung & Kematangan Prototaip', skala: 'Keberkesanan demo sebenar di pentas Dewan Besar', maks: 10, berat: 30 },
        { id: 'R_IN_F2', nama: 'Nilai Komersial / Skalabiliti Peringkat Negeri & Kebangsaan', skala: 'Keupayaan diperluas dengan impak meluas', maks: 10, berat: 25 },
        { id: 'R_IN_F3', nama: 'Penguasaan Sesi Soal Jawab & Hujah Panel Juri', skala: 'Ketepatan hujah berasaskan bukti & refleksi kritis', maks: 10, berat: 25 },
        { id: 'R_IN_F4', nama: 'Karisma Pembentangan & Impak Visual Pentas', skala: 'Komunikasi eksekutif & keyakinan pembentang', maks: 10, berat: 20 }
      ]
    },
    CAT_KT: {
      AWAL: [
        { id: 'R_KT_A1', nama: 'Kejelasan Fokus Kajian & Refleksi PdP Lalu', skala: 'Ketepatan mengenal pasti isu sebenar bilik darjah', maks: 10, berat: 20 },
        { id: 'R_KT_A2', nama: 'Kesepaduan Metodologi & Reka Bentuk Intervensi', skala: 'Kesesuaian instrumen, sampel & pelan tindakan', maks: 10, berat: 25 },
        { id: 'R_KT_A3', nama: 'Analisis Data & Dapatan Kajian', skala: 'Ketepatan triangulasi data kualitatif/kuantitatif', maks: 10, berat: 25 },
        { id: 'R_KT_A4', nama: 'Refleksi Selepas Kajian & Cadangan Seterusnya', skala: 'Kedalaman refleksi profesionalisme guru', maks: 10, berat: 15 },
        { id: 'R_KT_A5', nama: 'Gaya Penulisan Akademik & Pembentangan', skala: 'Struktur kertas kerja, rujukan & kelancaran bentang', maks: 10, berat: 15 }
      ],
      AKHIR: [
        { id: 'R_KT_F1', nama: 'Kejelasan Impak Intervensi Terhadap Murid', skala: 'Pembuktian perubahan nyata amalan PdP & pencapaian murid', maks: 10, berat: 35 },
        { id: 'R_KT_F2', nama: 'Ketajaman Hujah & Pertahanan Metodologi (Q&A)', skala: 'Keupayaan menjawab soalan kritis panel juri akhir', maks: 10, berat: 35 },
        { id: 'R_KT_F3', nama: 'Kebolehpindahan Amalan Terbaik ke Sekolah Lain', skala: 'Nilai perkongsian kepada komuniti pendidik Perak', maks: 10, berat: 30 }
      ]
    }
  },

  // Kehadiran_Venue (Rekod Sedia e-Sijil Satu Malaysia — Melalui Popup Kehadiran)
  kehadiranVenue: [
    { id: 'HDR-001', visitor_id: 'VIS-001', masa: '10:08 AM', venue_id: 'V6', nama: 'Cikgu Norhafizah binti Omar', kategori: 'Guru / Warga Sekolah', kod_org: 'ABA8203', organisasi: 'SEKOLAH KEBANGSAAN BOTA KANAN', daerah: 'PERAK TENGAH', negeri: 'PERAK', email: 'norhafizah@moe-dl.edu.my' },
    { id: 'HDR-002', visitor_id: 'VIS-002', masa: '10:12 AM', venue_id: 'V6', nama: 'En. Azman bin Hashim', kategori: 'Pegawai PPD', kod_org: 'PPD', organisasi: 'PPD PERAK TENGAH', daerah: 'PERAK TENGAH', negeri: 'PERAK', email: 'azman.ppd@moe-dl.edu.my' },
    { id: 'HDR-003', visitor_id: 'VIS-003', masa: '10:15 AM', venue_id: 'V1', nama: 'Pn. Zuraidah binti Salleh', kategori: 'Pegawai JPN', kod_org: 'JPN SELANGOR', organisasi: 'JABATAN PENDIDIKAN NEGERI SELANGOR', daerah: '—', negeri: 'SELANGOR', email: 'zuraidah.jpn@moe-dl.edu.my' },
    { id: 'HDR-004', visitor_id: 'VIS-004', masa: '10:18 AM', venue_id: 'V2', nama: 'En. Ravi a/l Chandran', kategori: 'Orang Awam / Ibu Bapa', kod_org: '', organisasi: '', daerah: 'KINTA UTARA', negeri: 'PERAK', email: 'ravi.c@gmail.com' }
  ],

  // Repositari_Index (Arkib Lintas Tahun 2026 & 2027)
  repositari: [
    {
      repo_id: 'REP-2027-001',
      tahun: 2027,
      kategori: 'Inovasi Pendidikan',
      tajuk: 'Kit IoT "PerakSmartLab": Pengesanan Eksperimen Sains Berbantukan AI',
      penulis: 'Ts. Pn. Aisyah binti Rahman',
      organisasi: 'SMK Raja Permaisuri Bainun, Ipoh',
      kata_kunci: ['IoT', 'STEM', 'AI', 'Makmal Sains'],
      abstrak: 'Kit penderia mikro-pengawal berkos rendah bersepadu papan pemuka web analitik AI bagi meningkatkan ketepatan eksperimen Sains Tingkatan 4 sebanyak 41%.',
      tahap_akses: 'TERHAD_SSO',
      lihat: 142,
      muat_turun: 38
    },
    {
      repo_id: 'REP-2027-002',
      tahun: 2027,
      kategori: 'Inovasi Pendidikan',
      tajuk: 'Papan Permainan Hibrid AR "Jejak Kalumpang" untuk Literasi & Numerasi',
      penulis: 'En. Muhammad Syafiq bin Rosli',
      organisasi: 'SK Seri Ampang, Ipoh',
      daerah: 'KINTA UTARA',
      negeri: 'PERAK',
      kata_kunci: ['AR', 'Pemulihan', 'Literasi', 'Warisan Perak'],
      abstrak: 'Bahan bantu mengajar hibrid menggabungkan kad fizikal bermotif Bunga Kalumpang dan imbasan AR luar talian untuk murid pemulihan Tahap 1.',
      tahap_akses: 'AWAM',
      lihat: 218,
      muat_turun: 94
    },
    {
      repo_id: 'REP-2027-003',
      tahun: 2027,
      kategori: 'Kajian Tindakan',
      tajuk: 'Penggunaan Teknik "Kotak Pecahan Visual" Meningkatkan Operasi Pecahan Tahun 5',
      penulis: 'Cikgu Amirul Hakim bin Salleh',
      organisasi: 'SK Clifford, Kuala Kangsar',
      daerah: 'KUALA KANGSAR',
      negeri: 'PERAK',
      kata_kunci: ['Matematik', 'Pecahan', 'Visual', 'Tahun 5'],
      abstrak: 'Intervensi manipulatif visual berperingkat melibatkan 28 murid Tahun 5 yang berjaya meningkatkan skor min ujian pasca sebanyak 36.4%.',
      tahap_akses: 'AWAM',
      lihat: 176,
      muat_turun: 71
    },
    {
      repo_id: 'REP-2027-004',
      tahun: 2027,
      kategori: 'Inovasi Pendidikan',
      tajuk: 'Simulator Litar Pneumatik Interaktif Berasaskan Web untuk TVET',
      penulis: 'Dr. Kavitha a/p Subramaniam',
      organisasi: 'Kolej Vokasional Kuala Kangsar',
      daerah: 'KUALA KANGSAR',
      negeri: 'PERAK',
      kata_kunci: ['TVET', 'Pneumatik', 'Simulator', 'Embargo Paten'],
      abstrak: 'Simulator pelayar web untuk latihan reka bentuk dan pengesanan kerosakan litar pneumatik tanpa memerlukan perkakasan bengkel tambahan.',
      tahap_akses: 'DALAMAN',
      lihat: 24,
      muat_turun: 5
    },
    {
      repo_id: 'REP-2026-014',
      tahun: 2026,
      kategori: 'Kajian Tindakan',
      tajuk: 'Model "Tulis-Semak-Kongsi" Menggunakan Google Docs untuk Karangan Bahasa Melayu',
      penulis: 'Pn. Rohayu binti Mat Noor',
      organisasi: 'SMK Sultan Idris Shah II, Gerik',
      kata_kunci: ['Bahasa Melayu', 'Kolaboratif', 'Google Docs', 'Arkib 2026'],
      abstrak: 'Kajian tindakan arkib Edisi 2026 yang memanfaatkan komen masa nyata Google Docs untuk bimbingan penulisan karangan murid luar bandar.',
      tahap_akses: 'AWAM',
      lihat: 412,
      muat_turun: 189
    },
    {
      repo_id: 'REP-2026-021',
      tahun: 2026,
      kategori: 'Inovasi Pendidikan',
      tajuk: 'e-Sifir Interaktif Suara untuk Murid Berkeperluan Pendidikan Khas (MBPK)',
      penulis: 'En. Azrul Nizam bin Wahab',
      organisasi: 'SK Pendidikan Khas Ipoh',
      kata_kunci: ['MBPK', 'Pendidikan Khas', 'Audio', 'Arkib 2026'],
      abstrak: 'Inovasi pemenang pingat emas Edisi 2026 menggunakan panduan suara dan kod warna berkontras tinggi bagi penguasaan sifir asas MBPK.',
      tahap_akses: 'TERHAD_SSO',
      lihat: 305,
      muat_turun: 112
    }
  ],

  // News_Harian (Publisiti Teams)
  news: [
    {
      news_id: 'NWS-2027-001',
      tarikh: '12 Ogos 2027 · 09:45 AM',
      kategori: 'TERKINI',
      tajuk: 'Tirai Kolokium XXXXX Dibuka Rasmi di Dewan Besar Perak Tengah',
      ringkasan: 'Lebih 450 pendidik, pembentang dan panel juri berhimpun secara fizikal serta dalam talian merentasi 6 venue YouTube Live serentak.',
      kandungan: 'Majlis perasmian anjuran Sektor Sumber Teknologi Pendidikan, Jabatan Pendidikan Negeri Perak yang dikuasakan oleh Pejabat Pendidikan Negeri Perak Daerah Perak Tengah berlangsung penuh gilang-gemilang pagi ini di Dewan Besar. Semua 6 venue kini boleh diikuti melalui pautan Live Kolokium selepas daftar kehadiran ringkas.',
      penulis: 'Pn. Nurul Huda (Unit Publisiti)',
      papar_ticker_led: true,
      pinned: true,
      warna_kad: 'from-neutral-900 to-neutral-800'
    },
    {
      news_id: 'NWS-2027-002',
      tarikh: '12 Ogos 2027 · 10:15 AM',
      kategori: 'PENGUMUMAN',
      tajuk: 'Peringatan Pusingan Akhir: 50% Markah Awal + 50% Markah Pusingan Akhir',
      ringkasan: 'Senarai rasmi Top-K Finalis bagi setiap kategori akan diumumkan jam 2:00 petang selepas semakan kemajuan oleh Ketua Juri.',
      kandungan: 'Semua pembentang diingatkan agar memantau paparan Live Dashboard untuk giliran pembentangan dan aturcara semasa venue. Finalis terbaik bagi setiap kategori akan melangkah ke Pusingan Akhir di Dewan Besar dengan pengiraan 50% markah Pusingan Awal dan 50% markah Pusingan Akhir.',
      penulis: 'Urusetia Induk & Publisiti',
      papar_ticker_led: true,
      pinned: false,
      warna_kad: 'from-amber-700 to-yellow-600'
    },
    {
      news_id: 'NWS-2027-003',
      tarikh: '12 Ogos 2027 · 10:20 AM',
      kategori: 'SOROTAN FOTO',
      tajuk: 'Sambutan Hangat Pembentangan Inovasi & Kajian Tindakan di Venue 1 hingga 6',
      ringkasan: 'Pembentangan kit IoT PerakSmartLab dan teknik visual Matematik mencuri tumpuan penonton YouTube Live seluruh Perak.',
      kandungan: 'Unit Publisiti merakamkan suasana dinamik sepanjang sesi pertama. Penonton dari seluruh daerah di Perak mendaftar kehadiran dan mengikuti pembentangan menerusi Live Kolokium.',
      penulis: 'Tim Fotografi Unit Publisiti',
      papar_ticker_led: true,
      pinned: false,
      warna_kad: 'from-slate-800 to-neutral-900'
    }
  ],

  // Config_Pegawai (Untuk Eskalasi ChatBot Kolokium)
  pegawai: [
    {
      pegawai_id: 'PEG-01',
      skop: 'Pendaftaran, Ahli Kumpulan & Muat Naik Bahan',
      nama: 'Pn. Siti Aminah binti Musa',
      jawatan: 'Ketua Urusetia Pendaftaran',
      email: 'pendaftaran.kolokium@moe-dl.edu.my',
      whatsapp: '60125550101'
    },
    {
      pegawai_id: 'PEG-02',
      skop: 'Penjurian, Rubrik & Pusingan Akhir',
      nama: 'Prof. Madya Dr. Razak bin Mansor',
      jawatan: 'Ketua Juri & Penyelaras Moderasi',
      email: 'dr.razak.ketuajuri@gmail.com',
      whatsapp: '60125550102'
    },
    {
      pegawai_id: 'PEG-03',
      skop: 'Teknikal YouTube Live (Unlisted), Live Kolokium & Venue',
      nama: 'En. Firdaus bin Azman',
      jawatan: 'Ketua Teknikal & Penyiaran Venue (SSTP Perak)',
      email: 'firdaus.venue6@moe-dl.edu.my',
      whatsapp: '60125550103'
    },
    {
      pegawai_id: 'PEG-04',
      skop: 'Surat Rasmi, Kewangan, Sijil & Pertanyaan Umum',
      nama: 'Tn. Hj. Zulkifli bin Othman',
      jawatan: 'Setiausaha Induk (PPD Perak Tengah)',
      email: 'admin.kolokium@moe-dl.edu.my',
      whatsapp: '60125550104'
    }
  ],

  // Pengesahan_Finalis_Awal (Rantaian Pengesahan Senarai Finalis Top-K Pusingan Awal -> Cetakan A4 -> Ketua Urusetia)
  pengesahanFinalisAwal: {
    CAT_IN: {
      status: 'DISERAH_KEPADA_URUSETIA', // 'MENUNGGU_JURI' | 'PERLU_SAH_KETUA_JURI' | 'DISERAH_KEPADA_URUSETIA' | 'DICETAK_FINALIS'
      no_rujukan: 'FIN-KOL27-IN-01',
      disahkan_oleh: 'Prof. Madya Dr. Razak bin Mansor (Ketua Juri)',
      masa_disahkan: '12 Ogos 2027 · 01:45 PTG',
      catatan_ketua_juri: 'Senarai Top-3 Finalis Inovasi Pendidikan disemak berdasarkan purata markah Pusingan Awal dan disahkan layak ke Pusingan Akhir di Dewan Besar.',
      diserahkan_oleh: '',
      masa_cetak: '',
      bil_cetak: 0
    },
    CAT_KT: {
      status: 'PERLU_SAH_KETUA_JURI',
      no_rujukan: 'FIN-KOL27-KT-01',
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_oleh: '',
      masa_cetak: '',
      bil_cetak: 0
    },
    CAT_AT: {
      status: 'MENUNGGU_JURI',
      no_rujukan: 'FIN-KOL27-AT-01',
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_oleh: '',
      masa_cetak: '',
      bil_cetak: 0
    }
  },

  // Keputusan_Rasmi (Rantaian Pengesahan Ketua Juri -> Serahan Ketua Urusetia -> Cetakan MC)
  keputusanRasmi: {
    CAT_IN: {
      status: 'PERLU_SAH_KETUA_JURI', // 'MENUNGGU_JURI' | 'PERLU_SAH_KETUA_JURI' | 'DISERAH_KEPADA_URUSETIA' | 'DICETAK_MC'
      no_rujukan: 'KEP-KOL27-IN-01',
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_mc_oleh: '',
      masa_cetak_mc: '',
      bil_cetak: 0
    },
    CAT_KT: {
      status: 'DISERAH_KEPADA_URUSETIA',
      no_rujukan: 'KEP-KOL27-KT-01',
      disahkan_oleh: 'Prof. Madya Dr. Razak bin Mansor (Ketua Juri)',
      masa_disahkan: '13 Ogos 2027 · 02:35 PTG',
      catatan_ketua_juri: 'Semua markah Pusingan Awal (50%) & Pusingan Akhir (50%) bagi 5 finalis Kajian Tindakan telah disemak, ditentusahkan dan disahkan muktamad untuk diserahkan kepada Ketua Urusetia.',
      diserahkan_mc_oleh: '',
      masa_cetak_mc: '',
      bil_cetak: 0
    },
    CAT_AT: {
      status: 'MENUNGGU_JURI',
      no_rujukan: 'KEP-KOL27-AT-01',
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_mc_oleh: '',
      masa_cetak_mc: '',
      bil_cetak: 0
    }
  },

  // Arkib_Edisi (Snapshot tahunan yang dijana semasa Generate New Year Event)
  arkibEdisi: [],

  // Konfigurasi_Emel (Pusat Notifikasi E-mel Rasmi — Sedia GAS MailApp.sendEmail)
  emailConfig: {
    aktif: true,
    sender_name: 'Urusetia Induk Kolokium Perak (SSTP JPN Perak)',
    sender_email: 'urusetia.kolokium@moe-dl.edu.my',
    reply_to: 'urusetia.kolokium@moe-dl.edu.my',
    akaun_jenis: 'DELIMA_WORKSPACE', // 'DELIMA_WORKSPACE' (1500/hari) | 'GMAIL_BIASA' (100/hari)
    kuota_harian: 1500,
    rizab_kuota_kritikal: 300, // Simpanan wajib kuota harian untuk Peserta, Finalis & Juri
    mod_notifikasi_ku: 'SERTA_MERTA', // 'SERTA_MERTA' | 'RINGKASAN_BERKALA'
    lampiran_pdf_gas: true,
    portal_base_url: 'https://cikguikdotcom.github.io/sistem-pengurusan-program-kolokium/',
    triggers: {
      T01_DAFTAR_PESERTA: true,
      T02_STATUS_SEMAKAN: true,
      T03_PESERTA_EDIT: true,
      T04_FINALIS_SAH: true,
      T05_HADIR_KAUNTER: true,
      T06_ESIJIL_PESERTA: true,
      T07_HADIR_AWAM_RESIT: true,
      T08_LANTIKAN_STAF: true,
      T09_TINDAKAN_KU: true,
      T10_TINDAKAN_KJ: true,
      T11_SERAHAN_MC: true,
      T12_MAKLUM_JURI_FINALIS: true,
      T13_ESIJIL_STAF: true,
      T14_PERINGATAN_H1: true,
      T15_PUBLISITI_ADMIN: true,
      T16_SAH_REMINDER_AWAM: true,
      T17_HEBAHAN_REMINDER_AWAM: true
    }
  },

  // Senarai_Peringatan (Senarai Menunggu & Peringatan Rasmi Orang Awam — Opt-In & Unsubscribe)
  reminderSubscribers: [
    {
      reminder_id: 'REM-001',
      tarikh_daftar: '10 Ogos 2027 · 08:45 AM',
      nama: 'Cikgu Norhafizah binti Karim',
      email: 'norhafizah.karim@moe-dl.edu.my',
      kategori_pelawat: 'Guru / Warga Sekolah',
      minat_umum: true,
      minat_live: true,
      venue_pilihan: 'ALL',
      status: 'AKTIF',
      token_nyahlanggan: 'UNSUB-KOL27-001A',
      bil_emel_diterima: 1
    },
    {
      reminder_id: 'REM-002',
      tarikh_daftar: '10 Ogos 2027 · 10:15 AM',
      nama: 'En. Muhammad Syafiq bin Roslan',
      email: 'syafiq.ppdkinta@moe-dl.edu.my',
      kategori_pelawat: 'Pegawai PPD / JPN',
      minat_umum: true,
      minat_live: true,
      venue_pilihan: 'V6',
      status: 'AKTIF',
      token_nyahlanggan: 'UNSUB-KOL27-002B',
      bil_emel_diterima: 1
    },
    {
      reminder_id: 'REM-003',
      tarikh_daftar: '10 Ogos 2027 · 02:30 PM',
      nama: 'Pn. Kavitha a/p Subramaniam',
      email: 'kavitha.ipgipoh@gmail.com',
      kategori_pelawat: 'Pensyarah / Pelajar IPG / IPT',
      minat_umum: false,
      minat_live: true,
      venue_pilihan: 'KT_ALL',
      status: 'AKTIF',
      token_nyahlanggan: 'UNSUB-KOL27-003C',
      bil_emel_diterima: 1
    },
    {
      reminder_id: 'REM-004',
      tarikh_daftar: '11 Ogos 2027 · 09:05 AM',
      nama: 'En. Lim Boon Hock',
      email: 'boonhock.parent@gmail.com',
      kategori_pelawat: 'Orang Awam / Ibu Bapa',
      minat_umum: true,
      minat_live: true,
      venue_pilihan: 'V6',
      status: 'AKTIF',
      token_nyahlanggan: 'UNSUB-KOL27-004D',
      bil_emel_diterima: 1
    },
    {
      reminder_id: 'REM-005',
      tarikh_daftar: '11 Ogos 2027 · 11:20 AM',
      nama: 'Cik Nurul Ain binti Azizi',
      email: 'nurulain.skseri@moe-dl.edu.my',
      kategori_pelawat: 'Guru / Warga Sekolah',
      minat_umum: true,
      minat_live: false,
      venue_pilihan: 'ALL',
      status: 'NYAHLANGGAN',
      token_nyahlanggan: 'UNSUB-KOL27-005E',
      bil_emel_diterima: 1
    }
  ],

  // Log_Emel (Kotak Keluar & Audit Penghantaran E-mel Rasmi — Dijana Automatik / Pra-Isi)
  emailLogs: [],

  // Audit_Log (Rekod Tindakan Sensitif Sistem)
  auditLogs: [
    {
      log_id: 'LOG-001',
      masa: '09:05 AM',
      actor: 'admin.kolokium@moe-dl.edu.my',
      modul: 'SUPER_ADMIN',
      tindakan: 'LANTIK_PANEL_JURI',
      butiran: 'Melantik Ketua Juri (Dr. Razak), Juri 2 (Dr. Suraya) & Juri 3 (En. Zamri).'
    },
    {
      log_id: 'LOG-002',
      masa: '09:18 AM',
      actor: 'admin.kolokium@moe-dl.edu.my',
      modul: 'SUPER_ADMIN',
      tindakan: 'DAFTAR_URUSETIA',
      butiran: 'Mendaftar En. Firdaus bin Azman sebagai Urusetia Venue 6 (Dewan Besar).'
    },
    {
      log_id: 'LOG-003',
      masa: '09:45 AM',
      actor: 'publisiti.kolokium@gmail.com',
      modul: 'PUBLISITI',
      tindakan: 'TERBIT_NEWS',
      butiran: 'Menerbitkan berita NWS-2027-001 dengan suapan aktif ke News Ticker LED.'
    }
  ]
};

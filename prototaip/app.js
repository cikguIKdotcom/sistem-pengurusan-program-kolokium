/* ==========================================================================
   ENJIN INTERAKTIF PROTOTIP — SISTEM PENGURUSAN PROGRAM KOLOKIUM PERAK
   Prinsip Utama: "What You Need To See Only Based On Role"
   7 Modul Teras + Mod LED Dewan Besar + YouTube Live Unlisted + Popup Kehadiran
   ========================================================================== */

const state = JSON.parse(JSON.stringify(INITIAL_STATE));

const ui = {
  currentPage: 'utama',
  currentSsoId: 'guest',
  ledModeOpen: false,
  ledSpotlightVenueId: 'V6',
  ledLayout: 'SPOTLIGHT', // 'SPOTLIGHT' | 'GRID6' | 'BANNER' | 'INFO'
  ledBandwidthMode: 'FULL_6', // 'FULL_6' | 'LITE_1'
  ledMuted: true, // Lalai SENYAP untuk elak gema PA sistem Dewan Besar
  ledAutoRotateSec: 0, // 0 | 30 | 60
  ledAutoRotateTick: 0,
  ledBannerShowClock: true,
  ledBannerShowTicker: true,
  ledBannerFit: 'cover', // 'cover' | 'contain'
  ledControlsHidden: false,
  ledDraftBannerDataUrl: '',
  ledDraftBannerName: '',
  chatbotDrawerOpen: false,

  // Laman Utama (Marquee, Tab Pintar & Direktori Peserta Berdaftar)
  homePesertaKat: 'ALL',
  homePesertaQuery: '',
  homeMarqueePaused: false,
  homeShowcaseTab: 'peserta', // 'peserta' | 'finalis' | 'taburan'
  homePesertaShowAll: false,
  protoBarCollapsed: false,

  // Modul 1: Pendaftaran & Portal Peserta
  daftarTab: 'borang',
  daftarStep: 1, // 1..4 Multi-Step Wizard
  daftarDraft: {
    tajuk: '',
    butiran_led: '',
    abstrak: '',
    nama: '',
    email: '',
    tel: '',
    org: '',
    akses_repo: 'AWAM',
    ahli_rows: [{ nama: '', email: '', gambar_url: '' }]
  },
  daftarDraftSavedAt: '',
  esijilEmailQuery: '',
  esijilKodQuery: '',
  daftarKategori: 'CAT_IN',
  daftarAhliCount: 1,
  daftarPhotoDataUrl: '',
  daftarPhotoName: '',
  daftarJenisOrg: 'Guru / Warga Sekolah',
  daftarNegeriFilter: '',
  daftarOrgKod: '',
  daftarOrgDaerah: '',
  daftarOrgNegeri: '',
  semakResultId: '',
  pesertaPortalTab: 'profil', // 'profil' | 'slip'
  pesertaEditPhotoUrl: '',
  pesertaEditJenisOrg: 'Guru / Warga Sekolah',
  pesertaEditNegeriFilter: '',

  // Modul 2: Penjurian (Juri & Ketua Juri + Popup + Offline Auto-Sync)
  juriTab: 'nilai', // 'nilai' | 'progress'
  juriPusingan: 'AWAL', // 'AWAL' | 'AKHIR'
  juriFilterStatus: 'ALL', // 'ALL' | 'BELUM' | 'HADIR' | 'SELESAI'
  juriSearchQuery: '',
  juriSelectedPesertaId: 'KOL27-IN-001',
  juriModalOpen: false,
  juriModalShowAbstract: false,
  juriConfirmLock: false,
  juriIntegrityChecked: false,
  juriScores: {},
  juriNotes: {},
  juriLocked: {},
  juriSimulatedOffline: false,
  juriBrowserOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
  juriPendingSync: [],
  juriSyncing: false,
  juriSyncProgress: 0,
  juriLastSavedAt: '',
  juriLastSyncedAt: '',
  adminFilterKategori: 'CAT_KT',
  stageTimers: {}, // { V6: { mode: 'BENTANG'|'QA', totalSec: 600, remainingSec: 600, running: false } }
  adminPreFlightOpen: true,

  // Modul 3: Live Kolokium (YouTube Live Unlisted Embed + Popup Kehadiran Satu Malaysia)
  liveFocusedVenueId: null,
  liveFocusedMuted: false,
  liveBandwidthMode: 'FULL_6', // 'FULL_6' | 'LITE_1' (Jimat Data)
  liveMobileSelectedVenueId: 'V6',
  adminRubrikKatId: 'CAT_IN',
  adminRubrikPusingan: 'AWAL',
  checkedInVenues: {}, // { V6: true, ... }
  visitorProfile: {
    visitor_id: '',
    nama: '',
    kategori: 'Guru / Warga Sekolah',
    kod_org: '',
    organisasi: '',
    daerah: '',
    negeri: '',
    email: ''
  },
  attModalVenueId: null,
  attModalCategory: 'Guru / Warga Sekolah',
  attNegeriFilter: '',

  // Modul 4: Live Dashboard & Panel Urusetia Venue
  urusetiaSelectedVenueId: 'V6',
  urusetiaTab: 'live', // 'live' | 'aturcara' | 'pembentang' | 'kehadiran'
  editingPesertaId: null,

  // Modul 5: Repositari
  repoTahun: 'ALL',
  repoKategori: 'ALL',
  repoAkses: 'ALL',
  repoQuery: '',

  // Modul 6: News Harian
  newsTab: 'portal', // 'portal' | 'cms'
  newsFilterKat: 'ALL',

  // Panel Ketua Urusetia
  kuTab: 'stats', // 'tindakan' | 'stats' | 'peserta' | 'keputusan'
  kuFilterKat: 'ALL',
  kuFilterStatus: 'ALL',
  kuQuery: '',
  mcPrintOrder: 'MC_SUSPEN', // 'MC_SUSPEN' (Ketiga -> Johan) | 'RANKING' (Johan -> Ketiga)
  mcShowScores: false,
  mcPreviewKatId: null,
  finalisPrintShowScores: false,

  // Panel Super Admin
  adminPanelTab: 'users', // 'users' | 'venues' | 'operasi' | 'led' | 'urusetia' | 'moderasi' | 'news' | 'emel' | 'edisi'
  adminModerasiSubTab: 'tindakan', // 'tindakan' | 'mc' | 'matriks'
  adminRegTab: 'juri', // 'juri' | 'ketua_urusetia' | 'urusetia' | 'publisiti' | 'operator_led'
  adminUserRoleFilter: 'ALL',
  adminJuryPusingan: 'AKHIR', // 'AWAL' | 'AKHIR'
  adminJuryVenueId: 'V6',
  adminEditingVenueId: null,

  // Pusat Notifikasi & Log E-mel Rasmi
  emailFilterTrigger: 'ALL',
  emailFilterStatus: 'ALL',
  emailSearchQuery: '',
  emailPreviewId: '',
  emailPreviewTab: 'html', // 'html' | 'text' | 'gas'
  lastGeneratedEmailId: '',
  adminEditingKategoriId: null,
  pendingImportPayload: null,
  pendingImportFilename: '',
  selectiveResetKeys: [],
  selectiveResetMode: 'CLEAR',
  juryBuilderSlots: [
    { gelaran: 'Ketua Juri', nama: 'Prof. Madya Dr. Razak bin Mansor', email: 'dr.razak.ketuajuri@gmail.com', organisasi: 'Fakulti Pendidikan, UPSI' },
    { gelaran: 'Juri 2', nama: 'Dr. Suraya binti Ahmad', email: 'suraya.juri2@moe-dl.edu.my', organisasi: 'IPG Kampus Ipoh' },
    { gelaran: 'Juri 3', nama: 'En. Kamal bin Ariffin', email: 'kamal.juriakhir3@gmail.com', organisasi: 'Panel Industri STEM Perak' }
  ],

  // Modul 7: ChatBot
  chatHistory: [
    {
      sender: 'bot',
      text: 'Salam sejahtera! Saya **ChatBot Kolokium** (berkuasa Gemini API) yang merujuk terus kepada **Kertas Konsep Rasmi Program**. Tanya apa sahaja mengenai syarat penyertaan, lokasi 6 venue YouTube Live, format penjurian 50/50, atau jadual. Jika perlukan tindakan lanjut, saya akan sambungkan terus ke WhatsApp/E-mel pegawai berkenaan.',
      source: 'Kertas Konsep Rasmi Program',
      pegawai: null,
      time: '10:00 AM'
    }
  ]
};

// --- Utiliti Status Semakan & Catatan Wajib (Ketua Hakim/Juri · Ketua Urusetia · Super Admin) ---
const STATUS_SEMAKAN_META = {
  DILULUSKAN: {
    label: 'Diluluskan',
    badge: 'bg-emerald-100 text-emerald-800 border border-emerald-300',
    darkBadge: 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/40',
    icon: '✔',
    needsReason: false,
    reasonLabel: 'Catatan Semakan (Pilihan)',
    reasonPlaceholder: 'Catatan tambahan jika perlu...',
    chips: []
  },
  MENUNGGU: {
    label: 'Menunggu Semakan',
    badge: 'bg-amber-100 text-amber-900 border border-amber-300',
    darkBadge: 'bg-amber-500/25 text-amber-200 border border-amber-400/40',
    icon: '⏳',
    needsReason: false,
    reasonLabel: 'Catatan Semakan (Pilihan)',
    reasonPlaceholder: 'Catatan semakan jika perlu...',
    chips: []
  },
  PERLU_KEMASKINI: {
    label: 'Perlu Dikemaskini',
    badge: 'bg-sky-100 text-sky-900 border border-sky-300',
    darkBadge: 'bg-sky-500/25 text-sky-200 border border-sky-400/40',
    icon: '✎',
    needsReason: true,
    reasonLabel: 'Perkara Yang Perlu Dikemaskini oleh Peserta * (WAJIB)',
    reasonPlaceholder: 'Nyatakan dengan jelas apa yang perlu dikemaskini (cth: Kertas Kerja PDF tidak lengkap, gambar rasmi tidak jelas, format abstrak)...',
    chips: [
      'Kertas Kerja PDF tidak lengkap / rosak — sila muat naik semula',
      'Gambar rasmi tidak jelas / bukan gambar potret rasmi',
      'Tajuk atau abstrak perlu diperbaiki mengikut format Kertas Konsep',
      'Maklumat ahli kumpulan / nama organisasi perlu disemak semula'
    ]
  },
  TARIK_DIRI: {
    label: 'Tarik Diri',
    badge: 'bg-slate-200 text-slate-800 border border-slate-400',
    darkBadge: 'bg-slate-500/30 text-slate-200 border border-slate-400/40',
    icon: '↩',
    needsReason: true,
    reasonLabel: 'Sebab / Rujukan Penarikan Diri * (WAJIB)',
    reasonPlaceholder: 'Nyatakan sebab atau rujukan rasmi penarikan diri peserta...',
    chips: [
      'Permohonan rasmi tarik diri daripada peserta / sekolah',
      'Bertindih dengan tugas rasmi jabatan / KPM',
      'Masalah kesihatan / kecemasan pembentang'
    ]
  },
  DIBATALKAN: {
    label: 'Dibatalkan Penyertaan',
    badge: 'bg-red-100 text-red-800 border border-red-400',
    darkBadge: 'bg-red-600/35 text-red-100 border border-red-400/60',
    icon: '✖',
    needsReason: true,
    reasonLabel: 'Sebab Rasmi Pembatalan Penyertaan * (WAJIB)',
    reasonPlaceholder: 'Nyatakan sebab rasmi penyertaan dibatalkan (cth: melanggar syarat Kertas Konsep, plagiarisme melebihi had, tidak hadir sesi penjurian)...',
    chips: [
      'Melanggar syarat penyertaan Kertas Konsep Kolokium',
      'Isu keaslian karya / plagiarisme melebihi had dibenarkan',
      'Tidak hadir tanpa makluman semasa sesi pembentangan / penjurian',
      'Gagal mengemaskini bahan wajib selepas tempoh lanjutan tamat'
    ]
  }
};

function getStatusSemakanMeta(statusKey) {
  return STATUS_SEMAKAN_META[statusKey] || STATUS_SEMAKAN_META.MENUNGGU;
}

function renderStatusReasonFieldsHtml(prefix, statusKey, currentCatatan = '') {
  const meta = getStatusSemakanMeta(statusKey);
  const boxStyle = statusKey === 'DIBATALKAN'
    ? 'bg-red-50 border-red-300'
    : statusKey === 'PERLU_KEMASKINI'
      ? 'bg-sky-50 border-sky-300'
      : statusKey === 'TARIK_DIRI'
        ? 'bg-slate-100 border-slate-300'
        : 'bg-[#F8F7F4] border-slate-200';
  return `
    <div class="p-3.5 rounded-xl border ${boxStyle} space-y-2">
      <div class="flex flex-wrap items-center justify-between gap-1">
        <label for="${prefix}-catatan" class="text-xs font-extrabold ${statusKey === 'DIBATALKAN' ? 'text-red-900' : statusKey === 'PERLU_KEMASKINI' ? 'text-sky-950' : 'text-slate-700'}">
          ${meta.reasonLabel}
        </label>
        ${meta.needsReason ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${statusKey === 'DIBATALKAN' ? 'bg-red-600 text-white' : 'bg-[#111318] text-amber-300'}">WAJIB DIISI</span>` : ''}
      </div>
      <textarea id="${prefix}-catatan" ${meta.needsReason ? 'required' : ''} rows="3" placeholder="${esc(meta.reasonPlaceholder)}"
        class="w-full px-3 py-2 rounded-xl border ${meta.needsReason ? 'border-slate-400 bg-white' : 'border-slate-300 bg-white'} text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-amber-400">${esc(currentCatatan || '')}</textarea>
      ${meta.chips.length ? `
        <div class="space-y-1">
          <div class="text-[10px] font-bold text-slate-500">Pilihan catatan pantas (klik untuk isi):</div>
          <div class="flex flex-wrap gap-1.5">
            ${meta.chips.map((c, idx) => `
              <button type="button" onclick="applyStatusReasonChip('${prefix}', '${statusKey}', ${idx})"
                class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-[11px] font-semibold text-slate-700 transition text-left">
                + ${esc(c)}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
      ${statusKey === 'DIBATALKAN' || statusKey === 'TARIK_DIRI' ? `
        <div class="text-[11px] font-bold text-red-800">
          ⚠ Nota: Penyertaan berstatus <strong>${meta.label}</strong> akan dikeluarkan secara automatik daripada senarai Finalis &amp; kedudukan pemenang.
        </div>
      ` : ''}
    </div>`;
}

function onStatusSemakanSelectChange(prefix, newStatus) {
  const wrap = document.getElementById(`${prefix}-catatan-wrap`);
  const existingVal = document.getElementById(`${prefix}-catatan`)?.value || '';
  if (wrap) wrap.innerHTML = renderStatusReasonFieldsHtml(prefix, newStatus, existingVal);
}

function applyStatusReasonChip(prefix, statusKey, chipIdx) {
  const chipText = STATUS_SEMAKAN_META[statusKey]?.chips?.[chipIdx];
  const ta = document.getElementById(`${prefix}-catatan`);
  if (!chipText || !ta) return;
  ta.value = ta.value.trim() ? `${ta.value.trim()}; ${chipText}` : chipText;
  ta.focus();
}

function openStatusSemakanModal(pesertaId) {
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const p = getPeserta(pesertaId);
  if (!p) return;
  const curMeta = getStatusSemakanMeta(p.status_semakan);
  const roleTitle = hasRole('KETUA_JURI') ? 'Ketua Hakim / Ketua Juri' : hasRole('KETUA_URUSETIA') ? 'Ketua Urusetia' : 'Super Admin';
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Semakan &amp; Keputusan Status Penyertaan · ${esc(roleTitle)}</div>
        <h3 class="font-heading font-extrabold text-base">Kemaskini Status Semakan — ${esc(p.peserta_id)}</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveStatusSemakanModal(event, '${p.peserta_id}')" class="p-5 space-y-4">
      <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] flex items-center gap-3 text-xs">
        ${getAvatarHtml(p, 'w-12 h-12')}
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono-code font-bold text-[#A16207]">${esc(p.peserta_id)}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${curMeta.badge}">${curMeta.icon} ${esc(curMeta.label)}</span>
          </div>
          <div class="font-heading font-bold text-sm text-[#111318] truncate">${esc(p.nama_ketua)}</div>
          <div class="text-[11px] text-slate-500 line-clamp-1">${esc(p.tajuk)}</div>
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Pilih Status Semakan Baharu *</label>
        <select id="ss-status" onchange="onStatusSemakanSelectChange('ss', this.value)" class="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#111318] text-xs font-extrabold bg-white">
          ${Object.keys(STATUS_SEMAKAN_META).map(st => `<option value="${st}" ${p.status_semakan === st ? 'selected' : ''}>${STATUS_SEMAKAN_META[st].icon} ${STATUS_SEMAKAN_META[st].label}</option>`).join('')}
        </select>
      </div>

      <div id="ss-catatan-wrap">
        ${renderStatusReasonFieldsHtml('ss', p.status_semakan, p.catatan_status || '')}
      </div>

      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">Simpan Status &amp; Catatan</button>
      </div>
    </form>
  `);
}

function saveStatusSemakanModal(e, pesertaId) {
  e.preventDefault();
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const p = getPeserta(pesertaId);
  if (!p) return;
  const newStatus = document.getElementById('ss-status').value;
  const catatan = (document.getElementById('ss-catatan')?.value || '').trim();
  const meta = getStatusSemakanMeta(newStatus);

  if (meta.needsReason && !catatan) {
    showToast(`Catatan adalah WAJIB diisi bagi status "${meta.label}". Sila nyatakan sebab atau perkara yang perlu dikemaskini.`, 'error');
    document.getElementById('ss-catatan')?.focus();
    return;
  }

  const user = getSsoUser();
  const roleLabel = user.juri_gelaran || (hasRole('KETUA_URUSETIA') ? 'Ketua Urusetia' : 'Super Admin');
  const oldStatus = p.status_semakan;
  p.status_semakan = newStatus;
  p.catatan_status = catatan;
  p.status_dikemaskini_oleh = `${user.nama} (${roleLabel})`;
  p.status_dikemaskini_masa = `12 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  if (newStatus === 'DIBATALKAN' || newStatus === 'TARIK_DIRI') {
    p.layak_akhir = false;
    p.hadir_akhir = false;
  }

  recordAudit(hasRole('KETUA_JURI') ? 'PENJURIAN' : 'KETUA_URUSETIA', 'STATUS_SEMAKAN', `${p.status_dikemaskini_oleh} menetapkan status ${p.peserta_id} kepada ${meta.label}${catatan ? ` — Catatan: ${catatan}` : ''}.`);
  notifyEmailStatusChanged(p, oldStatus, p.status_dikemaskini_oleh);
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Status ${p.peserta_id} dikemaskini kepada "${meta.label}"${catatan ? ' beserta catatan rasmi' : ''}!`, newStatus === 'DIBATALKAN' || newStatus === 'TARIK_DIRI' ? 'warn' : 'ok');
}

// --- Lazy Loader Direktori KPM Satu Malaysia (561 KB dimuat hanya apabila diperlukan — jimat LCP awal!) ---
let __kpmDirLoadPromise = null;
function ensureKpmDirectoryLoaded() {
  if (typeof KPM_DIRECTORY !== 'undefined') return Promise.resolve(true);
  if (__kpmDirLoadPromise) return __kpmDirLoadPromise;
  __kpmDirLoadPromise = new Promise(resolve => {
    const sc = document.createElement('script');
    sc.src = 'kpm_directory.js';
    sc.async = true;
    sc.onload = () => {
      if (ui.currentPage === 'daftar' && ui.daftarTab === 'borang') {
        const area = document.getElementById('daftar-org-dynamic');
        if (area) area.innerHTML = renderOrgAutocompleteBlock('f', ui.daftarJenisOrg, ui.daftarNegeriFilter, ui.daftarDraft?.org || '', ui.daftarOrgKod, ui.daftarOrgDaerah, ui.daftarOrgNegeri);
      }
      if (ui.attModalVenueId) {
        const box = document.getElementById('att-dynamic-fields');
        if (box && typeof renderAttDynamicFieldsHtml === 'function') {
          box.innerHTML = renderAttDynamicFieldsHtml(ui.attModalCategory, ui.visitorProfile || {});
        }
      }
      resolve(true);
    };
    sc.onerror = () => resolve(false);
    document.body.appendChild(sc);
  });
  return __kpmDirLoadPromise;
}

function handleCardKeydown(e, el) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    if (el && typeof el.click === 'function') el.click();
  }
}

// --- Utiliti Asas & Keselamatan (Hardening Pakej D) ---
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Pengelak DOM XSS apabila rentetan diselitkan dalam petikan tunggal JS di dalam atribut HTML (onclick="fn('...')")
function escJsAttr(str) {
  if (str === null || str === undefined) return '';
  const jsEscaped = String(str)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/"/g, '\\"')
    .replace(/\r/g, '\\r')
    .replace(/\n/g, '\\n')
    .replace(/</g, '\\x3c')
    .replace(/>/g, '\\x3e');
  return esc(jsEscaped);
}

// Halang skema URL berbahaya (javascript:, vbscript:, data:text/html) pada pautan luar & import JSON
function sanitizeHttpUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  try {
    const u = new URL(s);
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.href;
  } catch (e) {}
  return '';
}

// Penghurai JSON kalis Prototype Pollution (singkirkan kekunci __proto__, constructor, prototype)
function safeJsonParse(raw) {
  return JSON.parse(String(raw || ''), (key, value) => {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') return undefined;
    return value;
  });
}

// Penjana token rawak kriptografi untuk Token QR Finalis & Kod Resit Kehadiran e-Sijil
function generateSecureCode(prefix = 'QR', len = 8) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  try {
    const buf = new Uint8Array(len);
    window.crypto.getRandomValues(buf);
    for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
  } catch (e) {
    for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}-${out}`;
}

function maskEmailForPublic(email) {
  const s = String(email || '').trim();
  const at = s.indexOf('@');
  if (at <= 2) return s;
  return `${s.slice(0, 3)}***${s.slice(at)}`;
}

// Pengesahan muat naik gambar selamat: benarkan JPG, PNG, WebP sahaja (TOLAK SVG) + had saiz fail
function validateSafeImageFile(file, maxMb = 5) {
  if (!file) return { ok: false, msg: 'Tiada fail dipilih.' };
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return {
      ok: false,
      msg: 'Format tidak dibenarkan: Sila muat naik gambar JPG, PNG atau WebP sahaja (fail SVG disekat atas faktor keselamatan).'
    };
  }
  if (file.size > maxMb * 1024 * 1024) {
    return {
      ok: false,
      msg: `Saiz fail terlalu besar (${(file.size / (1024 * 1024)).toFixed(1)} MB). Had maksimum dibenarkan ialah ${maxMb} MB.`
    };
  }
  return { ok: true };
}

function getSsoUser() {
  return state.ssoProfiles.find(p => p.id === ui.currentSsoId) || state.ssoProfiles[0];
}

function getPrimaryRole() {
  const u = getSsoUser();
  if (u.status_aktif === false) return 'AWAM';
  if (u.peranan.includes('SUPER_ADMIN')) return 'SUPER_ADMIN';
  if (u.peranan.includes('KETUA_URUSETIA')) return 'KETUA_URUSETIA';
  if (u.peranan.includes('KETUA_JURI')) return 'KETUA_JURI';
  if (u.peranan.includes('JURI')) return 'JURI';
  if (u.peranan.includes('URUSETIA_VENUE')) return 'URUSETIA_VENUE';
  if (u.peranan.includes('PUBLISITI')) return 'PUBLISITI';
  if (u.peranan.includes('OPERATOR_LED')) return 'OPERATOR_LED';
  if (u.peranan.includes('PESERTA_KETUA')) return 'PESERTA_KETUA';
  if (u.peranan.includes('PESERTA_AHLI')) return 'PESERTA_AHLI';
  return 'AWAM';
}

function hasRole(...roles) {
  const u = getSsoUser();
  if (u.status_aktif === false) return false;
  return roles.some(r => u.peranan.includes(r));
}

function getPeserta(id) {
  return state.peserta.find(p => p.peserta_id === id) || null;
}

function getKategori(id) {
  return state.kategori.find(k => k.kategori_id === id) || state.kategori[0];
}

function getVenue(id) {
  return state.venues.find(v => v.venue_id === id) || null;
}

function getAppointedJudges() {
  return state.ssoProfiles.filter(
    u => u.status_aktif !== false && (u.peranan.includes('KETUA_JURI') || u.peranan.includes('JURI'))
  );
}

function calcAvg(list) {
  if (!list || list.length === 0) return null;
  return list.reduce((a, b) => a + Number(b.skor || 0), 0) / list.length;
}

function calcFinalScore(p) {
  const avgAwal = calcAvg(p.markah_awal_juri);
  const avgAkhir = calcAvg(p.markah_akhir_juri);
  if (avgAwal === null || avgAkhir === null) return null;
  const wA = state.edisiAktif.berat_awal_pct / 100;
  const wF = state.edisiAktif.berat_akhir_pct / 100;
  return (avgAwal * wA) + (avgAkhir * wF);
}

function isRealYoutubeId(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(String(id || '').trim());
}

function extractYoutubeId(raw) {
  const s = (raw || '').trim();
  if (!s) return '';
  const m = s.match(/(?:youtube\.com\/(?:live\/|embed\/|shorts\/|watch\?(?:.*&)?v=)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if (m) return m[1];
  const rawClean = s.replace(/[^A-Za-z0-9_-]/g, '');
  if (rawClean.length === 11) return rawClean;
  const fallbackMatch = s.match(/(?:youtube\.com\/(?:live\/|watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{5,})/);
  return fallbackMatch ? fallbackMatch[1] : rawClean.slice(0, 32);
}

function buildYoutubeEmbedUrl(videoId, opts = {}) {
  const { autoplay = true, muted = true, controls = false, loop = true } = opts;
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    mute: muted ? '1' : '0',
    playsinline: '1',
    rel: '0',
    modestbranding: '1',
    iv_load_policy: '3',
    controls: controls ? '1' : '0',
    fs: controls ? '1' : '0',
    disablekb: controls ? '0' : '1'
  });
  if (loop && !controls) {
    params.set('loop', '1');
    params.set('playlist', videoId);
  }
  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

function getYoutubeThumbUrl(videoId) {
  return isRealYoutubeId(videoId) ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg` : '';
}

function formatNowTime() {
  return new Date().toLocaleTimeString('ms-MY', { hour: '2-digit', minute: '2-digit', hour12: true });
}

const STATE_STORAGE_KEY = 'kolokium_perak_state_v5';

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function getEditionShortPrefix() {
  const ed = state.edisiAktif || {};
  if (ed.kod_singkat && String(ed.kod_singkat).trim()) {
    return String(ed.kod_singkat).trim().toUpperCase();
  }
  const yr = String(ed.tahun || 2027);
  return `KOL${yr.slice(-2)}`;
}

function ensureStateDefaults(target) {
  const fallback = deepClone(INITIAL_STATE);
  if (!target.edisiAktif || typeof target.edisiAktif !== 'object') target.edisiAktif = fallback.edisiAktif;
  if (!target.edisiAktif.kod_singkat) {
    target.edisiAktif.kod_singkat = `KOL${String(target.edisiAktif.tahun || 2027).slice(-2)}`;
  }
  if (!target.edisiAktif.tarikh_tutup_iso) target.edisiAktif.tarikh_tutup_iso = fallback.edisiAktif.tarikh_tutup_iso;
  if (!target.edisiAktif.tarikh_mula_iso) target.edisiAktif.tarikh_mula_iso = fallback.edisiAktif.tarikh_mula_iso;
  if (!target.edisiAktif.tarikh_hari_akhir_iso) target.edisiAktif.tarikh_hari_akhir_iso = fallback.edisiAktif.tarikh_hari_akhir_iso;
  if (!target.edisiAktif.countdown_sasaran) target.edisiAktif.countdown_sasaran = fallback.edisiAktif.countdown_sasaran;
  if (!target.edisiAktif.fasa_semasa) target.edisiAktif.fasa_semasa = fallback.edisiAktif.fasa_semasa;
  if (!target.edisiAktif.status_pendaftaran) target.edisiAktif.status_pendaftaran = 'BUKA';
  if (!target.edisiAktif.mod_kelulusan_daftar) target.edisiAktif.mod_kelulusan_daftar = 'MENUNGGU';
  if (!Array.isArray(target.edisiAktif.garis_masa) || !target.edisiAktif.garis_masa.length) {
    target.edisiAktif.garis_masa = fallback.edisiAktif.garis_masa;
  }
  if (!Array.isArray(target.dokumenRasmi)) target.dokumenRasmi = fallback.dokumenRasmi;
  target.dokumenRasmi.forEach(d => {
    if (d && d.url) d.url = sanitizeHttpUrl(d.url);
  });
  if (!Array.isArray(target.ssoProfiles) || !target.ssoProfiles.length) target.ssoProfiles = fallback.ssoProfiles;
  if (!target.ssoProfiles.some(u => Array.isArray(u.peranan) && u.peranan.includes('OPERATOR_LED'))) {
    const fbOpLed = fallback.ssoProfiles.find(u => Array.isArray(u.peranan) && u.peranan.includes('OPERATOR_LED'));
    if (fbOpLed) {
      const pubIdx = target.ssoProfiles.findIndex(u => u.id === 'publisiti');
      if (pubIdx >= 0) target.ssoProfiles.splice(pubIdx + 1, 0, deepClone(fbOpLed));
      else target.ssoProfiles.push(deepClone(fbOpLed));
    }
  }
  if (!Array.isArray(target.ledBanners) || !target.ledBanners.length) {
    target.ledBanners = deepClone(fallback.ledBanners || []);
  }
  if (!target.ledActiveBannerId || !target.ledBanners.some(b => b.id === target.ledActiveBannerId)) {
    target.ledActiveBannerId = target.ledBanners[0]?.id || '';
  }
  if (!target.panelJuriVenue || typeof target.panelJuriVenue !== 'object') target.panelJuriVenue = {};
  if (!Array.isArray(target.kategori)) target.kategori = [];
  if (!Array.isArray(target.venues)) target.venues = [];
  target.venues.forEach(v => {
    if (!isRealYoutubeId(v.youtube_live_id)) {
      const fb = fallback.venues.find(x => x.venue_id === v.venue_id);
      if (fb) {
        v.youtube_live_url = fb.youtube_live_url;
        v.youtube_live_id = fb.youtube_live_id;
        v.youtube_sample_title = fb.youtube_sample_title || '';
        v.youtube_sample_channel = fb.youtube_sample_channel || '';
        if (fb.kod_finalis_hari_ini && !v.kod_finalis_hari_ini) v.kod_finalis_hari_ini = fb.kod_finalis_hari_ini;
        if (v.venue_id === 'V3' && v.status_venue === 'REHAT' && !v.peserta_semasa_id) {
          v.status_venue = fb.status_venue;
          v.status_pembentangan = fb.status_pembentangan;
          v.peserta_semasa_id = fb.peserta_semasa_id;
          v.peserta_seterusnya_id = fb.peserta_seterusnya_id;
          v.aturcara = fb.aturcara;
        }
      }
    }
  });
  if (!Array.isArray(target.peserta)) target.peserta = [];
  target.peserta.forEach((p, idx) => {
    if (p && !p.qr_token) {
      // Token deterministik unik bagi data demo sedia ada supaya konsisten merentas reload
      const seedHex = ((idx + 1) * 2654435761 >>> 0).toString(36).toUpperCase().padStart(6, 'K').slice(0, 6);
      p.qr_token = `QR-${seedHex}${String(idx + 1).padStart(2, '0')}`;
    }
  });
  if (!target.rubrik || typeof target.rubrik !== 'object') target.rubrik = fallback.rubrik;
  if (!Array.isArray(target.kehadiranVenue)) target.kehadiranVenue = [];
  const emailCodeMap = {};
  target.kehadiranVenue.forEach((k, idx) => {
    if (!k) return;
    const emKey = String(k.email || '').trim().toLowerCase();
    if (k.kod_resit) {
      if (emKey && !emailCodeMap[emKey]) emailCodeMap[emKey] = k.kod_resit;
    } else if (emKey && emailCodeMap[emKey]) {
      k.kod_resit = emailCodeMap[emKey];
    } else {
      const numSeed = String(1001 + idx).padStart(4, '0');
      k.kod_resit = `KHD-${numSeed}`;
      if (emKey) emailCodeMap[emKey] = k.kod_resit;
    }
  });
  if (!Array.isArray(target.repositari)) target.repositari = [];
  if (!Array.isArray(target.news)) target.news = [];
  if (!Array.isArray(target.pegawai)) target.pegawai = [];
  if (!Array.isArray(target.chatbotFaq) || !target.chatbotFaq.length) {
    target.chatbotFaq = deepClone(fallback.chatbotFaq || []);
  }
  if (!target.pengesahanFinalisAwal || typeof target.pengesahanFinalisAwal !== 'object') target.pengesahanFinalisAwal = {};
  if (!target.keputusanRasmi || typeof target.keputusanRasmi !== 'object') target.keputusanRasmi = {};
  if (!Array.isArray(target.arkibEdisi)) target.arkibEdisi = [];
  if (!target.emailConfig || typeof target.emailConfig !== 'object') {
    target.emailConfig = deepClone(fallback.emailConfig);
  } else {
    target.emailConfig = Object.assign(deepClone(fallback.emailConfig), target.emailConfig);
    target.emailConfig.triggers = Object.assign(deepClone(fallback.emailConfig.triggers), target.emailConfig.triggers || {});
  }
  if (!Array.isArray(target.emailLogs)) target.emailLogs = [];
  if (!Array.isArray(target.auditLogs)) target.auditLogs = [];
  return target;
}

function syncUiReferencesAfterStateChange() {
  if (state.kategori.length) {
    if (!state.kategori.some(k => k.kategori_id === ui.daftarKategori)) ui.daftarKategori = state.kategori[0].kategori_id;
    if (!state.kategori.some(k => k.kategori_id === ui.adminFilterKategori)) ui.adminFilterKategori = state.kategori[0].kategori_id;
  }
  if (state.venues.length) {
    if (!state.venues.some(v => v.venue_id === ui.urusetiaSelectedVenueId)) ui.urusetiaSelectedVenueId = state.venues[0].venue_id;
    if (!state.venues.some(v => v.venue_id === ui.adminJuryVenueId)) ui.adminJuryVenueId = state.venues[0].venue_id;
  }
  if (!state.peserta.some(p => p.peserta_id === ui.juriSelectedPesertaId)) {
    ui.juriSelectedPesertaId = state.peserta[0]?.peserta_id || '';
  }
  if (!state.ssoProfiles.some(u => u.id === ui.currentSsoId && u.status_aktif !== false)) {
    const adminUser = state.ssoProfiles.find(u => u.peranan?.includes('SUPER_ADMIN') && u.status_aktif !== false);
    ui.currentSsoId = adminUser ? adminUser.id : (state.ssoProfiles[0]?.id || 'guest');
  }
  ui.adminEditingVenueId = null;
  ui.adminEditingKategoriId = null;
  ui.editingPesertaId = null;
  ui.mcPreviewKatId = null;
}

function replaceStateData(nextStateObj) {
  const normalized = ensureStateDefaults(deepClone(nextStateObj));
  Object.keys(state).forEach(k => delete state[k]);
  Object.assign(state, normalized);
  syncUiReferencesAfterStateChange();
}

function saveStateToStorage() {
  try {
    localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (err) {
    // Jika quota penuh kerana saiz gambar/arkib besar, simpan tanpa snapshot berat arkib
    try {
      const compact = deepClone(state);
      if (Array.isArray(compact.arkibEdisi) && compact.arkibEdisi.length > 3) {
        compact.arkibEdisi = compact.arkibEdisi.slice(0, 3);
      }
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(compact));
      return true;
    } catch (e2) {
      return false;
    }
  }
}

function loadStateFromStorage() {
  try {
    const raw = localStorage.getItem(STATE_STORAGE_KEY);
    if (!raw) return false;
    const parsed = safeJsonParse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.edisiAktif) return false;
    replaceStateData(parsed);
    return true;
  } catch (err) {
    return false;
  }
}

function clearJuriOfflineStore() {
  ui.juriScores = {};
  ui.juriNotes = {};
  ui.juriLocked = {};
  ui.juriPendingSync = [];
  ui.juriLastSavedAt = '';
  ui.juriLastSyncedAt = '';
  ui.juriModalOpen = false;
  ui.juriConfirmLock = false;
  ui.juriIntegrityChecked = false;
  try {
    localStorage.removeItem(JURI_OFFLINE_STORAGE_KEY);
    localStorage.removeItem('kolokium_perak_juri_drafts');
  } catch (e) {}
}

function recordAudit(modul, tindakan, butiran) {
  const u = getSsoUser();
  state.auditLogs.unshift({
    log_id: `LOG-${String(state.auditLogs.length + 1).padStart(3, '0')}`,
    masa: formatNowTime(),
    actor: u.email || 'pelawat_awam',
    modul,
    tindakan,
    butiran
  });
  saveStateToStorage();
}

function showToast(msg, type = 'success') {
  const box = document.getElementById('toast-box');
  if (!box) return;
  const colors = {
    success: 'bg-[#111318] text-white border-amber-400',
    warn: 'bg-amber-950 text-amber-100 border-amber-400',
    error: 'bg-red-950 text-red-100 border-red-400'
  };
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-4 py-3 rounded-xl border-l-4 shadow-xl text-sm font-medium flex items-center gap-2.5 max-w-sm view-enter ${colors[type] || colors.success}`;
  el.innerHTML = `<span class="text-amber-300">✦</span><span>${esc(msg)}</span>`;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 3400);
}

function showEmailSentToast(logEntry) {
  const box = document.getElementById('toast-box');
  if (!box || !logEntry) return;
  const isQueue = logEntry.status === 'BARIS_GILIR';
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-3.5 py-2.5 rounded-xl border-l-4 shadow-xl text-xs font-medium flex items-center justify-between gap-2.5 max-w-sm view-enter ${isQueue ? 'bg-amber-950 text-amber-100 border-amber-300' : 'bg-[#14231D] text-emerald-50 border-emerald-400'}`;
  el.innerHTML = `
    <div class="min-w-0">
      <div class="font-extrabold text-[11px] flex items-center gap-1.5">
        <span>${isQueue ? '📥' : '📧'}</span>
        <span>${isQueue ? 'Dimasukkan Baris Gilir E-mel' : 'E-mel Rasmi Dijana &amp; Dihantar'}</span>
        <span class="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-amber-300">${esc(logEntry.trigger_short || logEntry.trigger_code)}</span>
      </div>
      <div class="text-[11px] text-white/80 truncate mt-0.5">Kepada: ${esc(logEntry.to)}</div>
    </div>
    <button type="button" onclick="openEmailPreviewModal('${escJsAttr(logEntry.log_id)}')" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-[10px] transition">
      👁 Pratonton
    </button>
  `;
  box.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 5200);
}

// ==========================================================================
// ENJIN NOTIFIKASI E-MEL RASMI DWIFORMAT (HTML RASMI + TEKS BIASA FALLBACK)
// Sedia 100% untuk Fasa 1 Google Apps Script: MailApp.sendEmail()
// ==========================================================================
const EMAIL_TRIGGERS_CATALOG = [
  { code: 'T01_DAFTAR_PESERTA', short: 'T01', group: 'PESERTA', auto: true, label: 'Pendaftaran Peserta Diterima & Auto-SSO', penerima: 'Ketua Pembentang (CC Ahli)', desc: 'Dihantar serta-merta apabila borang pendaftaran atau tambah pembentang dihantar.' },
  { code: 'T02_STATUS_SEMAKAN', short: 'T02', group: 'PESERTA', auto: true, label: 'Keputusan Semakan (Lulus / Perlu Kemaskini / Batal)', penerima: 'Ketua Pembentang (CC Ahli)', desc: 'Menyertakan status baharu & catatan wajib Ketua Urusetia / Ketua Juri.' },
  { code: 'T03_PESERTA_EDIT', short: 'T03', group: 'PESERTA', auto: true, label: 'Pengesahan Suntingan Portal Peserta (Edit #1–#3)', penerima: 'Ketua Pembentang (CC Ahli)', desc: 'Merekodkan baki kuota suntingan & pemakluman penghantaran semula semakan.' },
  { code: 'T04_FINALIS_SAH', short: 'T04', group: 'PESERTA', auto: true, label: '★ Tahniah! Layak Finalis Pusingan Akhir & Slip QR', penerima: 'Ketua Finalis (CC Ahli)', desc: 'Dihantar hanya selepas Gate 1 disahkan Ketua Juri · Sertakan Token QR & Venue Akhir.' },
  { code: 'T05_HADIR_KAUNTER', short: 'T05', group: 'PESERTA', auto: true, label: 'Pengesahan Kehadiran Kaunter Venue (Hari Kejadian)', penerima: 'Ketua Finalis', desc: 'Memaklumkan kehadiran telah disahkan Urusetia Venue & penilaian akhir dibuka.' },
  { code: 'T06_ESIJIL_PESERTA', short: 'T06', group: 'PUKAL', auto: false, label: 'e-Sijil Penyertaan & Finalis Sedia Dimuat Turun', penerima: 'Semua Peserta & Ahli Aktif', desc: 'Hantaran pukal 1-klik selepas majlis dengan pautan terus muat turun e-Sijil A4 PDF.' },
  { code: 'T07_HADIR_AWAM_RESIT', short: 'T07', group: 'AWAM', auto: true, label: 'Kehadiran Pengunjung Pertama & Kod Resit (KHD-XXXX)', penerima: 'Pengunjung Awam (Sekali Sahaja)', desc: 'Anti-spam: dihantar 1 kali per e-mel sahaja (tukar venue tidak ulang hantar).' },
  { code: 'T08_LANTIKAN_STAF', short: 'T08', group: 'STAF_JURI', auto: true, label: 'Pemakluman Lantikan Rasmi Staf / Juri / Op. LED & SSO', penerima: 'Pegawai / Panel Dilantik', desc: 'Dihantar apabila Super Admin melantik Juri, Urusetia, Publisiti atau Operator LED.' },
  { code: 'T09_TINDAKAN_KU', short: 'T09', group: 'STAF_JURI', auto: true, label: 'Tindakan Ketua Urusetia (Pendaftaran / Pembetulan Baharu)', penerima: 'Ketua Urusetia', desc: 'Menghormati tetapan Mod Serta-Merta atau Ringkasan Berkala (Digest) bagi jimat kuota.' },
  { code: 'T10_TINDAKAN_KJ', short: 'T10', group: 'STAF_JURI', auto: true, label: 'Tindakan Ketua Juri (100% Markah Kategori Selesai)', penerima: 'Ketua Juri', desc: 'Automatik apabila semua peserta kategori selesai dinilai bagi Pusingan Awal atau Akhir.' },
  { code: 'T11_SERAHAN_MC', short: 'T11', group: 'STAF_JURI', auto: true, label: 'Serahan Keputusan Rasmi kepada Ketua Urusetia (Skrip MC)', penerima: 'Ketua Urusetia (CC Super Admin)', desc: 'SULIT: Tiada nama pemenang atau skor dalam teks e-mel — No. Rujukan & pautan SSO sahaja.' },
  { code: 'T12_MAKLUM_JURI_FINALIS', short: 'T12', group: 'STAF_JURI', auto: true, label: 'Pemakluman Panel Juri Finalis & Urusetia Venue', penerima: 'Panel Juri Akhir & Urusetia Venue', desc: 'Memaklumkan senarai finalis rasmi kategori telah disahkan & sedia untuk hari kejadian.' },
  { code: 'T13_ESIJIL_STAF', short: 'T13', group: 'PUKAL', auto: false, label: 'e-Sijil Penghargaan Panel Juri, Urusetia & Publisiti', penerima: 'Semua Staf & Panel Aktif', desc: 'Hantaran pukal 1-klik pautan e-Sijil penghargaan rasmi peringkat negeri.' },
  { code: 'T14_PERINGATAN_H1', short: 'T14', group: 'PUKAL', auto: false, label: 'Peringatan Rasmi H-1 (Sehari Sebelum Majlis)', penerima: 'Peserta / Finalis & Panel Juri', desc: 'Hantaran pukal 1-klik jadual waktu, lokasi venue dan pautan pantas portal.' },
  { code: 'T15_PUBLISITI_ADMIN', short: 'T15', group: 'STAF_JURI', auto: true, label: 'Pemakluman Terbitan News Harian & Ticker LED', penerima: 'Super Admin & Ketua Urusetia', desc: 'Rekod pemakluman apabila Unit Publisiti menerbitkan berita rasmi baharu.' }
];

function getEmailTriggerMeta(code) {
  return EMAIL_TRIGGERS_CATALOG.find(t => t.code === code) || {
    code,
    short: String(code || 'EML').slice(0, 4),
    group: 'STAF_JURI',
    auto: true,
    label: code,
    penerima: 'Penerima Rasmi',
    desc: ''
  };
}

function getEmailPortalBaseUrl() {
  const configured = sanitizeHttpUrl(state.emailConfig?.portal_base_url || '');
  if (configured) return configured.endsWith('/') ? configured : configured;
  return 'https://cikguikdotcom.github.io/sistem-pengurusan-program-kolokium/';
}

function buildPortalDeepLink(queryStr = '') {
  const base = getEmailPortalBaseUrl().split('?')[0];
  if (!queryStr) return base;
  return `${base}?${queryStr.replace(/^\?/, '')}`;
}

function getTodayIsoDateKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodaySentEmailCount() {
  const today = getTodayIsoDateKey();
  return (state.emailLogs || []).filter(l => l && l.status === 'DIHANTAR' && l.tarikh_iso === today).length;
}

function getStaffEmailsByRoles(roles = []) {
  const set = new Set();
  (state.ssoProfiles || []).forEach(u => {
    if (!u || !u.email || u.status_aktif === false) return;
    if (Array.isArray(u.peranan) && u.peranan.some(r => roles.includes(r))) {
      set.add(u.email.trim().toLowerCase());
    }
  });
  return Array.from(set);
}

function getPesertaCcEmails(p) {
  if (!p) return [];
  const ketua = (p.email_ketua || '').trim().toLowerCase();
  const set = new Set();
  (p.ahli_detail || []).forEach(a => {
    const em = (a?.email || '').trim().toLowerCase();
    if (em && em !== ketua && em.includes('@')) set.add(em);
  });
  return Array.from(set);
}

function buildOfficialEmailPayload({
  triggerCode,
  recipientName = 'Tuan / Puan',
  subjectCore = 'Pemakluman Rasmi Program',
  badgeText = 'PEMAKLUMAN RASMI',
  badgeTone = 'gold', // 'gold' | 'emerald' | 'red' | 'sky'
  introParagraph = '',
  summaryRows = [],
  highlightTitle = '',
  highlightNote = '',
  highlightTone = 'amber', // 'amber' | 'emerald' | 'red' | 'slate'
  ctaLabel = 'Buka Portal Rasmi Kolokium',
  ctaUrl = '',
  refNo = '',
  attachmentNote = ''
}) {
  const ed = state.edisiAktif || {};
  const cfg = state.emailConfig || {};
  const progTag = `${String(ed.nama_program || 'KOLOKIUM').toUpperCase()} ${ed.tahun || 2027}`;
  const fullSubject = `[${progTag}] ${subjectCore}`;
  const safeUrl = sanitizeHttpUrl(ctaUrl) || getEmailPortalBaseUrl();
  const safeRef = refNo || `EML-${getEditionShortPrefix()}-${String(Date.now()).slice(-4)}`;
  const sentDateLabel = `${new Date().toLocaleDateString('ms-MY', { day: '2-digit', month: 'long', year: 'numeric' })} · ${formatNowTime()}`;
  const replyTo = cfg.reply_to || cfg.sender_email || 'urusetia.kolokium@moe-dl.edu.my';

  const badgeColors = {
    gold: { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B' },
    emerald: { bg: '#D1FAE5', text: '#065F46', border: '#10B981' },
    red: { bg: '#FEE2E2', text: '#991B1B', border: '#EF4444' },
    sky: { bg: '#E0F2FE', text: '#075985', border: '#0EA5E9' }
  }[badgeTone] || { bg: '#FEF3C7', text: '#92400E', border: '#F59E0B' };

  const noteColors = {
    amber: { bg: '#FFFBEB', border: '#F59E0B', title: '#92400E', body: '#78350F' },
    emerald: { bg: '#ECFDF5', border: '#10B981', title: '#065F46', body: '#064E3B' },
    red: { bg: '#FEF2F2', border: '#DC2626', title: '#991B1B', body: '#7F1D1D' },
    slate: { bg: '#F8FAFC', border: '#64748B', title: '#1E293B', body: '#334155' }
  }[highlightTone] || { bg: '#FFFBEB', border: '#F59E0B', title: '#92400E', body: '#78350F' };

  const cleanRows = (summaryRows || []).filter(r => r && r.label && r.value !== undefined && r.value !== null && String(r.value).trim() !== '');

  // 1. PAPARAN HTML RASMI (Table-based + Inline CSS — Serasi Gmail, Outlook, Yahoo, Apple Mail)
  const htmlBody = `<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(fullSubject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#F3F1EB;font-family:'Segoe UI',Arial,Helvetica,sans-serif;color:#111318;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F3F1EB;padding:20px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;width:100%;background-color:#FFFFFF;border:1px solid #E5E2DA;border-radius:14px;overflow:hidden;box-shadow:0 4px 16px rgba(17,19,24,0.08);">
          <!-- Jalur Rasmi Bendera Negeri Perak (Putih · Kuning · Hitam) -->
          <tr>
            <td style="padding:0;line-height:0;font-size:0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr><td height="5" style="background-color:#FFFFFF;height:5px;"></td></tr>
                <tr><td height="5" style="background-color:#FACC15;height:5px;"></td></tr>
                <tr><td height="5" style="background-color:#111318;height:5px;"></td></tr>
              </table>
            </td>
          </tr>
          <!-- Kepala Surat Rasmi (Header Perak Dark) -->
          <tr>
            <td style="background-color:#111318;padding:22px 26px;color:#FFFFFF;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="vertical-align:top;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#FACC15;margin-bottom:4px;">${esc(ed.anjuran || 'Anjuran Sektor Sumber Teknologi Pendidikan, JPN Perak')}</div>
                    <div style="font-size:20px;font-weight:800;line-height:1.2;color:#FFFFFF;">${esc(ed.nama_program || 'Kolokium XXXXX')} <span style="color:#FACC15;">${esc(ed.tahun || 2027)}</span></div>
                    <div style="font-size:11px;color:#CBD5E1;margin-top:4px;">${esc(ed.dikuasakan_oleh || 'Dikuasakan oleh Pejabat Pendidikan Daerah Perak Tengah')}</div>
                  </td>
                  <td align="right" style="vertical-align:top;padding-left:12px;">
                    <div style="display:inline-block;background-color:#1E2433;border:1px solid #FACC15;border-radius:8px;padding:6px 10px;text-align:right;">
                      <div style="font-size:9px;color:#94A3B8;text-transform:uppercase;font-weight:700;">No. Rujukan</div>
                      <div style="font-size:11px;color:#FACC15;font-family:Consolas,monospace;font-weight:800;">${esc(safeRef)}</div>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Jalur Badge & Tarikh -->
          <tr>
            <td style="background-color:#F8F7F4;border-bottom:1px solid #E5E2DA;padding:10px 26px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td>
                    <span style="display:inline-block;background-color:${badgeColors.bg};color:${badgeColors.text};border:1px solid ${badgeColors.border};border-radius:999px;padding:3px 10px;font-size:10px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;">${esc(badgeText)}</span>
                  </td>
                  <td align="right" style="font-size:11px;color:#475569;font-weight:600;">${esc(sentDateLabel)}</td>
                </tr>
              </table>
            </td>
          </tr>
          <!-- Kandungan Rasmi -->
          <tr>
            <td style="padding:24px 26px 18px 26px;font-size:13.5px;line-height:1.65;color:#1E293B;">
              <p style="margin:0 0 6px 0;font-style:italic;color:#475569;font-size:12.5px;">Assalamualaikum Warahmatullahi Wabarakatuh dan Salam Sejahtera,</p>
              <p style="margin:0 0 14px 0;font-weight:800;color:#111318;">Tuan/Puan ${esc(recipientName)},</p>
              <div style="margin:0 0 14px 0;padding:10px 14px;background-color:#F8F7F4;border-left:4px solid #111318;font-weight:800;color:#111318;font-size:13px;text-transform:uppercase;letter-spacing:0.3px;">
                PERKARA: ${esc(subjectCore)}
              </div>
              <p style="margin:0 0 16px 0;">${esc(introParagraph)}</p>

              ${cleanRows.length ? `
              <!-- Jadual Ringkasan Maklumat -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin:0 0 18px 0;border:1px solid #E5E2DA;border-radius:10px;overflow:hidden;">
                ${cleanRows.map((r, i) => `
                <tr style="background-color:${i % 2 === 0 ? '#FFFFFF' : '#F8F7F4'};">
                  <td width="38%" style="padding:9px 12px;border-bottom:1px solid #E5E2DA;font-size:12px;font-weight:700;color:#475569;vertical-align:top;">${esc(r.label)}</td>
                  <td style="padding:9px 12px;border-bottom:1px solid #E5E2DA;font-size:12.5px;font-weight:700;color:#111318;vertical-align:top;">${esc(String(r.value))}</td>
                </tr>`).join('')}
              </table>` : ''}

              ${highlightNote ? `
              <!-- Kotak Perhatian / Catatan Rasmi -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px 0;background-color:${noteColors.bg};border:1px solid ${noteColors.border};border-left:4px solid ${noteColors.border};border-radius:8px;">
                <tr>
                  <td style="padding:12px 14px;">
                    ${highlightTitle ? `<div style="font-size:11.5px;font-weight:800;color:${noteColors.title};text-transform:uppercase;margin-bottom:4px;">${esc(highlightTitle)}</div>` : ''}
                    <div style="font-size:12.5px;color:${noteColors.body};line-height:1.55;">${esc(highlightNote)}</div>
                  </td>
                </tr>
              </table>` : ''}

              ${attachmentNote ? `
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px 0;background-color:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;">
                <tr>
                  <td style="padding:10px 14px;font-size:12px;color:#1E3A8A;">
                    <strong>📎 Lampiran PDF (Fasa 1 GAS):</strong> ${esc(attachmentNote)}
                  </td>
                </tr>
              </table>` : ''}

              <!-- Butang Tindakan Utama (CTA) -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:20px 0 14px 0;">
                <tr>
                  <td align="center" style="border-radius:10px;background-color:#111318;">
                    <a href="${esc(safeUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:13px 24px;font-size:13px;font-weight:800;color:#FACC15;text-decoration:none;border-radius:10px;border:1px solid #FACC15;">
                      ${esc(ctaLabel)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <!-- KOTAK PAUTAN ALTERNATIF SALIN & TAMPAL (WAJIB UNTUK KLIEN TANPA SOKONGAN HTML) -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 20px 0;background-color:#F8FAFC;border:1px dashed #94A3B8;border-radius:8px;">
                <tr>
                  <td style="padding:11px 14px;">
                    <div style="font-size:11px;font-weight:700;color:#334155;margin-bottom:5px;">
                      Masalah menekan butang di atas atau aplikasi e-mel tidak menyokong paparan HTML?
                    </div>
                    <div style="font-size:11px;color:#475569;margin-bottom:6px;">
                      Sila <strong>salin (copy)</strong> dan <strong>tampal (paste)</strong> pautan rasmi berikut ke pelayar web anda:
                    </div>
                    <div style="background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;padding:7px 10px;font-family:Consolas,'Courier New',monospace;font-size:11.5px;color:#0F172A;word-break:break-all;">
                      ${esc(safeUrl)}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Penutup Rasmi Perkhidmatan Awam KPM -->
              <p style="margin:0 0 10px 0;">Sekian, terima kasih.</p>
              <p style="margin:0 0 2px 0;font-weight:800;color:#111318;font-size:12.5px;">&ldquo;MALAYSIA MADANI&rdquo;</p>
              <p style="margin:0 0 12px 0;font-weight:800;color:#111318;font-size:12.5px;">&ldquo;BERKHIDMAT UNTUK NEGARA&rdquo;</p>
              <p style="margin:0 0 4px 0;font-size:12.5px;">Saya yang menjalankan amanah,</p>
              <p style="margin:0;font-weight:800;color:#111318;font-size:13px;">${esc(cfg.sender_name || 'Urusetia Induk Kolokium Perak')}</p>
              <p style="margin:2px 0 0 0;font-size:11.5px;color:#475569;">${esc(ed.anjuran || '')}</p>
              <p style="margin:1px 0 0 0;font-size:11.5px;color:#64748B;">${esc(ed.dikuasakan_oleh || '')}</p>
            </td>
          </tr>
          <!-- Pengaki Automatik -->
          <tr>
            <td style="background-color:#F8F7F4;border-top:1px solid #E5E2DA;padding:12px 26px;font-size:10.5px;color:#64748B;line-height:1.5;">
              E-mel rasmi ini dijana secara automatik oleh <strong>Sistem Pengurusan Program Berpusat (${esc(ed.nama_program || 'Kolokium')} ${esc(ed.tahun || 2027)})</strong>.<br/>
              Sebarang pertanyaan rasmi boleh dibalas terus kepada: <strong style="color:#111318;">${esc(replyTo)}</strong> · Rujukan: <span style="font-family:Consolas,monospace;">${esc(safeRef)}</span>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  // 2. VERSI TEKS BIASA (PLAIN TEXT FALLBACK — multipart/alternative untuk klien tanpa sokongan HTML)
  const sep = '================================================================';
  const subSep = '----------------------------------------------------------------';
  const rowsText = cleanRows.length
    ? `\nBUTIRAN RINGKAS:\n${subSep}\n` + cleanRows.map(r => `- ${r.label}: ${String(r.value)}`).join('\n') + `\n${subSep}\n`
    : '';
  const highlightText = highlightNote
    ? `\n[PERHATIAN${highlightTitle ? ` — ${highlightTitle.toUpperCase()}` : ''}]\n${highlightNote}\n`
    : '';
  const attachText = attachmentNote
    ? `\n[LAMPIRAN PDF FASA 1 GAS]\n${attachmentNote}\n`
    : '';

  const textBody = [
    sep,
    `${String(ed.nama_program || 'KOLOKIUM').toUpperCase()} (${ed.tahun || 2027})`,
    ed.anjuran || 'Anjuran Sektor Sumber Teknologi Pendidikan, Jabatan Pendidikan Negeri Perak',
    ed.dikuasakan_oleh || 'Dikuasakan oleh Pejabat Pendidikan Daerah Perak Tengah',
    `No. Rujukan : ${safeRef}`,
    `Tarikh/Masa : ${sentDateLabel}`,
    `Kategori    : ${badgeText}`,
    sep,
    '',
    'Assalamualaikum Warahmatullahi Wabarakatuh dan Salam Sejahtera,',
    '',
    `Tuan/Puan ${recipientName},`,
    '',
    `PERKARA: ${String(subjectCore).toUpperCase()}`,
    '',
    introParagraph,
    rowsText,
    highlightText,
    attachText,
    `PAUTAN RASMI (${ctaLabel.toUpperCase()}):`,
    'Sila klik atau salin (copy) dan tampal (paste) pautan di bawah ke pelayar web anda:',
    '',
    safeUrl,
    '',
    subSep,
    'Sekian, terima kasih.',
    '',
    '"MALAYSIA MADANI"',
    '"BERKHIDMAT UNTUK NEGARA"',
    '',
    'Saya yang menjalankan amanah,',
    cfg.sender_name || 'Urusetia Induk Kolokium Perak',
    ed.anjuran || '',
    ed.dikuasakan_oleh || '',
    subSep,
    `Notis: E-mel ini dijana secara automatik. Pertanyaan rasmi boleh dibalas ke: ${replyTo}`
  ].join('\n');

  return {
    subject: fullSubject,
    htmlBody,
    textBody,
    ctaUrl: safeUrl,
    refNo: safeRef
  };
}

function buildGasMailAppSnippet(logEntry) {
  if (!logEntry) return '';
  const cfg = state.emailConfig || {};
  const ccLine = logEntry.cc ? `    cc: ${JSON.stringify(logEntry.cc)},\n` : '';
  const attachLine = logEntry.attachment_note && cfg.lampiran_pdf_gas
    ? `    // attachments: [janaPdfLampiran("${logEntry.ref_no}")], // ${logEntry.attachment_note}\n`
    : '';
  return `// =========================================================================
// KOD SIAP GOOGLE APPS SCRIPT (FASA 1) — DWIFORMAT HTML + TEKS BIASA
// Pencetus: ${logEntry.trigger_code} · Rujukan: ${logEntry.ref_no}
// =========================================================================
function hantarEmelRasmi_${String(logEntry.trigger_short || 'EML').replace(/[^A-Z0-9]/gi, '')}() {
  var bakiKuota = MailApp.getRemainingDailyQuota();
  if (bakiKuota <= 0) {
    throw new Error("Kuota harian MailApp telah habis. Masukkan ke Log_Emel (BARIS_GILIR).");
  }

  var teksBiasa = ${JSON.stringify(logEntry.text_body || '')};
  var htmlRasmi = ${JSON.stringify(logEntry.html_body || '')};

  MailApp.sendEmail({
    to: ${JSON.stringify(logEntry.to || '')},
${ccLine}    name: ${JSON.stringify(cfg.sender_name || 'Urusetia Induk Kolokium Perak')},
    replyTo: ${JSON.stringify(cfg.reply_to || cfg.sender_email || 'urusetia.kolokium@moe-dl.edu.my')},
    subject: ${JSON.stringify(logEntry.subject || '')},
    body: teksBiasa,      // Fallback Teks Biasa & Pautan Copy-Paste (klien bukan HTML)
    htmlBody: htmlRasmi,  // Paparan Rasmi Kepala Surat Negeri Perak
${attachLine}    noReply: false
  });
}`;
}

function queueOfficialEmail({
  triggerCode,
  to,
  cc = '',
  recipientName = 'Tuan / Puan',
  subjectCore = '',
  badgeText = 'PEMAKLUMAN RASMI',
  badgeTone = 'gold',
  introParagraph = '',
  summaryRows = [],
  highlightTitle = '',
  highlightNote = '',
  highlightTone = 'amber',
  ctaLabel = 'Buka Portal Rasmi Kolokium',
  ctaUrl = '',
  refNo = '',
  attachmentNote = '',
  dedupeKey = '',
  forceStatus = '',
  silent = false,
  customTimestamp = ''
}) {
  const cfg = state.emailConfig || {};
  if (!silent && cfg.aktif === false) {
    return { sent: false, reason: 'SYSTEM_OFF' };
  }
  if (!silent && cfg.triggers && cfg.triggers[triggerCode] === false) {
    return { sent: false, reason: 'TRIGGER_OFF' };
  }

  const toClean = Array.isArray(to)
    ? to.map(x => String(x || '').trim().toLowerCase()).filter(x => x.includes('@')).join(', ')
    : String(to || '').trim().toLowerCase();
  const ccClean = Array.isArray(cc)
    ? cc.map(x => String(x || '').trim().toLowerCase()).filter(x => x.includes('@')).join(', ')
    : String(cc || '').trim().toLowerCase();

  if (!toClean || !toClean.includes('@')) {
    return { sent: false, reason: 'NO_RECIPIENT' };
  }

  if (!Array.isArray(state.emailLogs)) state.emailLogs = [];
  if (dedupeKey && state.emailLogs.some(l => l.dedupe_key === dedupeKey && l.status !== 'GAGAL')) {
    return { sent: false, reason: 'DEDUPED' };
  }

  const meta = getEmailTriggerMeta(triggerCode);
  const attachFinal = (cfg.lampiran_pdf_gas !== false && attachmentNote) ? attachmentNote : '';
  const payload = buildOfficialEmailPayload({
    triggerCode,
    recipientName,
    subjectCore,
    badgeText,
    badgeTone,
    introParagraph,
    summaryRows,
    highlightTitle,
    highlightNote,
    highlightTone,
    ctaLabel,
    ctaUrl,
    refNo,
    attachmentNote: attachFinal
  });

  const quotaLimit = Number(cfg.kuota_harian || 1500);
  const todaySent = getTodaySentEmailCount();
  let finalStatus = forceStatus || 'DIHANTAR';
  let statusNote = '';
  if (!forceStatus && todaySent >= quotaLimit) {
    finalStatus = 'BARIS_GILIR';
    statusNote = `Kuota harian (${quotaLimit}/hari) dicapai — dijadualkan semula pada kitaran seterusnya.`;
  } else if (finalStatus === 'BARIS_GILIR') {
    statusNote = 'Dimasukkan ke baris gilir Mod Ringkasan Berkala (Digest) untuk jimat kuota harian.';
  } else {
    statusNote = `Dihantar melalui ${cfg.sender_email || 'urusetia.kolokium@moe-dl.edu.my'} (Dwiformat HTML + Teks Biasa).`;
  }

  const logEntry = {
    log_id: `EML-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
    ref_no: payload.refNo,
    tarikh_iso: getTodayIsoDateKey(),
    masa: customTimestamp || formatNowTime(),
    trigger_code: triggerCode,
    trigger_short: meta.short,
    trigger_label: meta.label,
    to: toClean,
    cc: ccClean,
    recipient_name: recipientName,
    subject: payload.subject,
    cta_url: payload.ctaUrl,
    html_body: payload.htmlBody,
    text_body: payload.textBody,
    attachment_note: attachFinal,
    status: finalStatus,
    status_note: statusNote,
    dedupe_key: dedupeKey || '',
    resend_count: 0
  };

  state.emailLogs.unshift(logEntry);
  if (state.emailLogs.length > 200) state.emailLogs = state.emailLogs.slice(0, 200);
  ui.lastGeneratedEmailId = logEntry.log_id;
  saveStateToStorage();

  if (!silent) {
    showEmailSentToast(logEntry);
  }
  return { sent: true, log: logEntry };
}

function seedDemoEmailLogsIfNeeded() {
  if (!state || state._emailDemoSeeded) return;
  if (Array.isArray(state.emailLogs) && state.emailLogs.length > 0) {
    state._emailDemoSeeded = true;
    return;
  }
  state._emailDemoSeeded = true;
  const p0 = state.peserta[0];
  const v6 = state.venues.find(v => v.isDewanBesar) || state.venues[0];
  const vis0 = state.kehadiranVenue[0];

  if (p0) {
    const kat0 = getKategori(p0.kategori_id);
    queueOfficialEmail({
      triggerCode: 'T01_DAFTAR_PESERTA',
      to: p0.email_ketua || 'ahmad.farid@moe-dl.edu.my',
      cc: getPesertaCcEmails(p0),
      recipientName: p0.nama_ketua,
      subjectCore: `Pengesahan Pendaftaran & Akses SSO Portal Peserta (${p0.peserta_id})`,
      badgeText: 'PENDAFTARAN DITERIMA',
      badgeTone: 'emerald',
      introParagraph: `Sukacita dimaklumkan bahawa pendaftaran penyertaan anda bagi ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}) telah berjaya direkodkan dalam sistem dan akses Google SSO Portal Peserta telah diaktifkan secara automatik.`,
      summaryRows: [
        { label: 'ID Penyertaan', value: p0.peserta_id },
        { label: 'Tajuk Pembentangan', value: p0.tajuk },
        { label: 'Kategori', value: kat0?.nama || p0.kategori_id },
        { label: 'Organisasi', value: p0.organisasi },
        { label: 'Status Semakan', value: getStatusSemakanMeta(p0.status_semakan).label },
        { label: 'Kuota Suntingan Ketua', value: 'Maksimum 3 kali melalui Portal Peserta (SSO)' }
      ],
      highlightTitle: 'Akses Google SSO Portal Peserta',
      highlightNote: 'Ketua Pembentang boleh menyunting maklumat sehingga 3 kali melalui pautan di bawah. Ahli kumpulan boleh log masuk untuk tujuan semakan paparan sahaja.',
      highlightTone: 'emerald',
      ctaLabel: 'Buka Portal Peserta (Google SSO)',
      ctaUrl: buildPortalDeepLink(`tab=semak&id=${encodeURIComponent(p0.peserta_id)}`),
      refNo: `REG-${p0.peserta_id}`,
      silent: true,
      customTimestamp: '09:12 AM'
    });

    queueOfficialEmail({
      triggerCode: 'T04_FINALIS_SAH',
      to: p0.email_ketua || 'ahmad.farid@moe-dl.edu.my',
      cc: getPesertaCcEmails(p0),
      recipientName: p0.nama_ketua,
      subjectCore: `TAHNIAH! Layak ke Pusingan Akhir & Slip QR Finalis (${p0.peserta_id})`,
      badgeText: '★ FINALIS PUSINGAN AKHIR DISAHKAN',
      badgeTone: 'gold',
      introParagraph: `Tahniah! Berdasarkan keputusan Pusingan Awal yang telah disahkan oleh Ketua Juri, penyertaan anda telah disenaraikan sebagai FINALIS RASMI ke Pusingan Akhir ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}).`,
      summaryRows: [
        { label: 'ID Finalis', value: p0.peserta_id },
        { label: 'Token Keselamatan QR', value: p0.qr_token || 'QR-KOL27A01' },
        { label: 'Tajuk', value: p0.tajuk },
        { label: 'Venue Pusingan Akhir', value: v6 ? `${v6.kod} — ${v6.nama}` : 'Venue 6 — Dewan Besar' },
        { label: 'Tarikh Hari Kejadian', value: state.edisiAktif.tarikh_hari_akhir || `13 Ogos ${state.edisiAktif.tahun}` }
      ],
      highlightTitle: 'Arahan Lapor Diri Hari Kejadian',
      highlightNote: 'Sila muat turun atau cetak Slip QR & Pas Finalis (A4) daripada Portal Peserta dan tunjukkan di kaunter Urusetia Venue sebelum sesi pembentangan bermula.',
      highlightTone: 'amber',
      ctaLabel: 'Muat Turun Slip QR & Pas Finalis',
      ctaUrl: buildPortalDeepLink(`tab=finalis&id=${encodeURIComponent(p0.peserta_id)}`),
      refNo: `FIN-${p0.peserta_id}`,
      attachmentNote: `Slip_QR_Finalis_${p0.peserta_id}.pdf (dijana automatik dalam Fasa 1 GAS).`,
      silent: true,
      customTimestamp: '01:46 PM'
    });
  }

  if (vis0 && vis0.email) {
    const vv = getVenue(vis0.venue_id) || v6;
    queueOfficialEmail({
      triggerCode: 'T07_HADIR_AWAM_RESIT',
      to: vis0.email,
      recipientName: vis0.nama,
      subjectCore: `Pengesahan Kehadiran Live Kolokium & Kod Resit e-Sijil (${vis0.kod_resit || 'KHD-1001'})`,
      badgeText: 'KEHADIRAN & KOD RESIT e-SIJIL',
      badgeTone: 'sky',
      introParagraph: `Terima kasih kerana menyertai siaran langsung ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}). Kehadiran pertama anda telah direkodkan secara rasmi bagi tujuan penjanaan e-Sijil Kehadiran.`,
      summaryRows: [
        { label: 'Nama Pengunjung', value: vis0.nama },
        { label: 'Kategori / Organisasi', value: vis0.organisasi ? `${vis0.kategori} · ${vis0.organisasi}` : vis0.kategori },
        { label: 'Venue Pertama Disertai', value: vv ? `${vv.kod} — ${vv.nama}` : vis0.venue_id },
        { label: 'Kod Resit Rasmi e-Sijil', value: vis0.kod_resit || 'KHD-1001' }
      ],
      highlightTitle: 'Simpan Kod Resit Untuk Muat Turun e-Sijil',
      highlightNote: `Gunakan e-mel anda (${vis0.email}) bersama Kod Resit "${vis0.kod_resit || 'KHD-1001'}" di tab Semak e-Sijil. E-mel ini hanya dihantar sekali sahaja — penyertaan ke venue lain direkodkan automatik di bawah kod resit yang sama.`,
      highlightTone: 'emerald',
      ctaLabel: 'Semak & Muat Turun e-Sijil Kehadiran',
      ctaUrl: buildPortalDeepLink('tab=esijil'),
      refNo: vis0.kod_resit || 'KHD-1001',
      dedupeKey: `T07_${String(vis0.email).trim().toLowerCase()}`,
      silent: true,
      customTimestamp: '10:05 AM'
    });
  }
}

// --- HELPER PENCETUS AUTOMATIK BAGI SEMUA 15 ALIRAN SISTEM ---
function notifyEmailParticipantRegistered(p, source = 'BORANG_AWAM') {
  if (!p) return;
  const kat = getKategori(p.kategori_id);
  const v = getVenue(p.venue_awal_id);
  const stMeta = getStatusSemakanMeta(p.status_semakan);
  const ccList = getPesertaCcEmails(p);

  // T01: Kepada Peserta (To: Ketua, CC: Ahli)
  if (p.email_ketua) {
    queueOfficialEmail({
      triggerCode: 'T01_DAFTAR_PESERTA',
      to: p.email_ketua,
      cc: ccList,
      recipientName: p.nama_ketua,
      subjectCore: `Pengesahan Pendaftaran & Akses SSO Portal Peserta (${p.peserta_id})`,
      badgeText: p.status_semakan === 'DILULUSKAN' ? 'PENDAFTARAN DILULUSKAN' : 'PENDAFTARAN DITERIMA · MENUNGGU SEMAKAN',
      badgeTone: p.status_semakan === 'DILULUSKAN' ? 'emerald' : 'gold',
      introParagraph: `Sukacita dimaklumkan bahawa pendaftaran penyertaan anda bagi ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}) telah diterima melalui ${source === 'URUSETIA_VENUE' ? 'pendaftaran kaunter Urusetia Venue' : 'Borang Pendaftaran Rasmi'} dan akses Google SSO Portal Peserta telah diaktifkan.`,
      summaryRows: [
        { label: 'ID Penyertaan', value: p.peserta_id },
        { label: 'Tajuk Pembentangan', value: p.tajuk },
        { label: 'Kategori', value: kat?.nama || p.kategori_id },
        { label: 'Venue Pusingan Awal', value: v ? `${v.kod} — ${v.nama}` : (p.venue_awal_id || 'Akan dimaklumkan') },
        { label: 'Organisasi', value: p.organisasi || '—' },
        { label: 'Bilangan Pasukan', value: `${1 + (p.ahli_detail?.length || p.ahli?.length || 0)} orang` },
        { label: 'Status Semakan', value: stMeta.label }
      ],
      highlightTitle: p.status_semakan === 'MENUNGGU' ? 'Semakan Ketua Urusetia Sedang Dijalankan' : 'Penyertaan Disahkan Aktif',
      highlightNote: p.status_semakan === 'MENUNGGU'
        ? 'Ketua Urusetia akan menyemak butiran pendaftaran anda. Anda akan menerima e-mel pemakluman rasmi sebaik sahaja status semakan dikemaskini. Ketua Pembentang boleh menyunting maklumat sehingga 3 kali melalui Portal Peserta.'
        : 'Penyertaan anda telah diluluskan. Ketua Pembentang boleh menyemak dan menyunting maklumat sehingga 3 kali melalui Portal Peserta (SSO).',
      highlightTone: p.status_semakan === 'MENUNGGU' ? 'amber' : 'emerald',
      ctaLabel: 'Semak Status & Masuk Portal Peserta',
      ctaUrl: buildPortalDeepLink(`tab=semak&id=${encodeURIComponent(p.peserta_id)}`),
      refNo: `REG-${p.peserta_id}`
    });
  }

  // T09: Tindakan Ketua Urusetia (jika MENUNGGU semakan)
  if (p.status_semakan === 'MENUNGGU') {
    notifyEmailKetuaUrusetiaAction(p, 'DAFTAR_BAHARU');
  }
}

function notifyEmailKetuaUrusetiaAction(p, reasonType = 'DAFTAR_BAHARU') {
  if (!p) return;
  const kuEmails = getStaffEmailsByRoles(['KETUA_URUSETIA']);
  if (!kuEmails.length) return;
  const kat = getKategori(p.kategori_id);
  const isDigestMode = state.emailConfig?.mod_notifikasi_ku === 'RINGKASAN_BERKALA';
  const isResubmit = reasonType === 'PEMBETULAN_PESERTA';

  queueOfficialEmail({
    triggerCode: 'T09_TINDAKAN_KU',
    to: kuEmails,
    recipientName: 'Ketua Urusetia Kolokium',
    subjectCore: isResubmit
      ? `Tindakan Semakan Semula Pembetulan Peserta (${p.peserta_id})`
      : `Tindakan Semakan Pendaftaran Baharu (${p.peserta_id})`,
    badgeText: isResubmit ? 'PEMBETULAN PESERTA · SEMAKAN SEMULA' : 'PENDAFTARAN BAHARU · MENUNGGU',
    badgeTone: 'amber',
    introParagraph: isResubmit
      ? `Ketua Pembentang bagi penyertaan ${p.peserta_id} telah menghantar semula pembetulan maklumat (Status: PERLU KEMASKINI → MENUNGGU). Mohon tindakan semakan semula oleh pihak Ketua Urusetia.`
      : `Satu pendaftaran baharu telah diterima dan berada dalam status MENUNGGU pengesahan Ketua Urusetia.`,
    summaryRows: [
      { label: 'ID Penyertaan', value: p.peserta_id },
      { label: 'Ketua Pembentang', value: `${p.nama_ketua} (${p.email_ketua || '—'})` },
      { label: 'Kategori', value: kat?.nama || p.kategori_id },
      { label: 'Organisasi', value: p.organisasi || '—' },
      { label: 'Tajuk', value: p.tajuk }
    ],
    highlightTitle: isDigestMode ? 'Mod Ringkasan Berkala (Digest) Aktif' : 'Tindakan Segera Diperlukan',
    highlightNote: isDigestMode
      ? 'Rekod ini dimasukkan ke Baris Gilir Ringkasan Berkala bagi menjimatkan kuota harian e-mel.'
      : 'Sila log masuk Google SSO ke Panel Ketua Urusetia → Senarai & Pembetulan Pendaftaran untuk mengesahkan atau meminta kemaskini.',
    highlightTone: 'amber',
    ctaLabel: 'Buka Panel Ketua Urusetia (SSO)',
    ctaUrl: buildPortalDeepLink('tab=daftar'),
    refNo: `KU-${p.peserta_id}-${Date.now().toString().slice(-3)}`,
    forceStatus: isDigestMode ? 'BARIS_GILIR' : '',
    silent: isDigestMode
  });
}

function notifyEmailStatusChanged(p, oldStatus, actorLabel) {
  if (!p || !p.email_ketua) return;
  const meta = getStatusSemakanMeta(p.status_semakan);
  const kat = getKategori(p.kategori_id);
  const toneMap = {
    DILULUSKAN: { badge: 'emerald', note: 'emerald' },
    PERLU_KEMASKINI: { badge: 'gold', note: 'amber' },
    DIBATALKAN: { badge: 'red', note: 'red' },
    TARIK_DIRI: { badge: 'red', note: 'slate' },
    MENUNGGU: { badge: 'sky', note: 'slate' }
  }[p.status_semakan] || { badge: 'gold', note: 'amber' };

  queueOfficialEmail({
    triggerCode: 'T02_STATUS_SEMAKAN',
    to: p.email_ketua,
    cc: getPesertaCcEmails(p),
    recipientName: p.nama_ketua,
    subjectCore: `Keputusan Semakan Penyertaan: ${meta.label.toUpperCase()} (${p.peserta_id})`,
    badgeText: `STATUS: ${meta.label.toUpperCase()}`,
    badgeTone: toneMap.badge,
    introParagraph: `Dimaklumkan bahawa status semakan penyertaan anda bagi ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}) telah dikemaskini oleh ${actorLabel || 'Urusetia Kolokium'}.`,
    summaryRows: [
      { label: 'ID Penyertaan', value: p.peserta_id },
      { label: 'Tajuk', value: p.tajuk },
      { label: 'Kategori', value: kat?.nama || p.kategori_id },
      { label: 'Status Terdahulu', value: getStatusSemakanMeta(oldStatus || 'MENUNGGU').label },
      { label: 'Status Terkini', value: meta.label },
      { label: 'Dikemaskini Oleh', value: actorLabel || p.status_dikemaskini_oleh || 'Urusetia Induk' }
    ],
    highlightTitle: p.catatan_status ? 'Catatan Rasmi Urusetia / Ketua Hakim' : 'Langkah Seterusnya',
    highlightNote: p.catatan_status || (p.status_semakan === 'DILULUSKAN'
      ? 'Penyertaan anda telah disahkan dan layak memasuki jadual penilaian Pusingan Awal. Sila pantau Portal Peserta untuk sebarang pemakluman lanjut.'
      : 'Sila log masuk Portal Peserta (SSO) untuk menyemak butiran terkini penyertaan anda.'),
    highlightTone: toneMap.note,
    ctaLabel: p.status_semakan === 'PERLU_KEMASKINI' ? 'Kemaskini Maklumat di Portal Peserta' : 'Lihat Status di Portal Peserta',
    ctaUrl: buildPortalDeepLink(`tab=semak&id=${encodeURIComponent(p.peserta_id)}`),
    refNo: `STS-${p.peserta_id}-${Date.now().toString().slice(-3)}`
  });
}

function notifyEmailParticipantEdited(p, wasNeedFix) {
  if (!p) return;
  const max = Number(p.maks_edit || 3);
  const used = Number(p.edit_count || 1);
  const baki = Math.max(0, max - used);
  if (p.email_ketua) {
    queueOfficialEmail({
      triggerCode: 'T03_PESERTA_EDIT',
      to: p.email_ketua,
      cc: getPesertaCcEmails(p),
      recipientName: p.nama_ketua,
      subjectCore: `Pengesahan Suntingan Maklumat #${used}/${max} (${p.peserta_id})`,
      badgeText: wasNeedFix ? 'PEMBETULAN DIHANTAR SEMULA' : `SUNTINGAN KE-${used} DARIPADA ${max}`,
      badgeTone: wasNeedFix ? 'sky' : 'emerald',
      introParagraph: `Suntingan maklumat penyertaan anda melalui Portal Peserta (Google SSO) telah berjaya direkodkan dalam sistem.`,
      summaryRows: [
        { label: 'ID Penyertaan', value: p.peserta_id },
        { label: 'Tajuk Terkini', value: p.tajuk },
        { label: 'Organisasi', value: p.organisasi || '—' },
        { label: 'Kekerapan Suntingan', value: `Kali ke-${used} daripada maksimum ${max} kali (Baki: ${baki} kali)` },
        { label: 'Status Semakan Semasa', value: getStatusSemakanMeta(p.status_semakan).label }
      ],
      highlightTitle: wasNeedFix ? 'Status Dikembalikan ke MENUNGGU' : 'Makluman Kuota Suntingan',
      highlightNote: wasNeedFix
        ? 'Pembetulan anda telah dihantar semula kepada Ketua Urusetia untuk pengesahan semula. Anda akan dimaklumkan melalui e-mel setelah disemak.'
        : (baki > 0 ? `Anda masih mempunyai baki ${baki} kali suntingan sebelum kuota tamat atau sebelum penjurian bermula.` : 'Kuota suntingan maksimum (3/3) anda kini telah digunakan sepenuhnya.'),
      highlightTone: wasNeedFix ? 'amber' : 'emerald',
      ctaLabel: 'Buka Portal Peserta (SSO)',
      ctaUrl: buildPortalDeepLink(`tab=semak&id=${encodeURIComponent(p.peserta_id)}`),
      refNo: `EDT-${p.peserta_id}-0${used}`
    });
  }
  if (wasNeedFix) {
    notifyEmailKetuaUrusetiaAction(p, 'PEMBETULAN_PESERTA');
  }
}

function notifyEmailFinalistsConfirmed(katId, topFinalists, rec) {
  const kat = getKategori(katId);
  const venueAkhir = getVenue(kat?.venue_akhir_id || 'V6') || state.venues[0];
  let sentCount = 0;

  // T04: Kepada setiap Finalis yang disahkan (Gate 1)
  (topFinalists || []).forEach(fp => {
    const p = getPeserta(fp.peserta_id) || fp;
    if (!p || !p.email_ketua) return;
    const res = queueOfficialEmail({
      triggerCode: 'T04_FINALIS_SAH',
      to: p.email_ketua,
      cc: getPesertaCcEmails(p),
      recipientName: p.nama_ketua,
      subjectCore: `TAHNIAH! Layak Finalis Pusingan Akhir & Slip QR (${p.peserta_id})`,
      badgeText: '★ FINALIS PUSINGAN AKHIR DISAHKAN',
      badgeTone: 'gold',
      introParagraph: `Tahniah! Berdasarkan keputusan Pusingan Awal bagi kategori ${kat?.nama || katId} yang telah disahkan oleh Ketua Juri (${rec?.no_rujukan || ''}), penyertaan anda telah layak ke Pusingan Akhir ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}).`,
      summaryRows: [
        { label: 'No. Rujukan Pengesahan', value: rec?.no_rujukan || '—' },
        { label: 'ID Finalis', value: p.peserta_id },
        { label: 'Token Keselamatan QR', value: p.qr_token || '—' },
        { label: 'Tajuk Pembentangan', value: p.tajuk },
        { label: 'Venue Pusingan Akhir', value: venueAkhir ? `${venueAkhir.kod} — ${venueAkhir.nama}` : 'Dewan Besar' },
        { label: 'Tarikh Hari Kejadian', value: state.edisiAktif.tarikh_hari_akhir || `13 Ogos ${state.edisiAktif.tahun}` }
      ],
      highlightTitle: 'Arahan Wajib Hari Kejadian Pusingan Akhir',
      highlightNote: 'Sila log masuk Portal Peserta (SSO) untuk memuat turun / mencetak Slip QR & Pas Finalis (A4). Tunjukkan QR atau masukkan Kod Kehadiran Venue di kaunter Urusetia Venue bagi membolehkan penilaian Panel Juri Akhir dimulakan.',
      highlightTone: 'amber',
      ctaLabel: 'Muat Turun Slip QR & Lapor Diri Finalis',
      ctaUrl: buildPortalDeepLink(`tab=finalis&id=${encodeURIComponent(p.peserta_id)}`),
      refNo: `FIN-${p.peserta_id}`,
      attachmentNote: `Slip_QR_Finalis_${p.peserta_id}.pdf (dijana automatik dalam Fasa 1 GAS).`,
      silent: true
    });
    if (res.sent) sentCount++;
  });

  // T12: Kepada Panel Juri Finalis & Urusetia Venue Akhir
  const venueId = venueAkhir?.venue_id || 'V6';
  const finalPanel = (state.panelJuriVenue?.[`AKHIR_${venueId}`] || []).map(j => j.email).filter(Boolean);
  const urusetiaEmails = (state.ssoProfiles || [])
    .filter(u => u && u.email && u.status_aktif !== false && Array.isArray(u.peranan) && u.peranan.includes('URUSETIA_VENUE') && (u.assignedVenues || []).includes(venueId))
    .map(u => u.email);
  const staffTargets = Array.from(new Set([...finalPanel, ...urusetiaEmails]));
  if (staffTargets.length) {
    const res12 = queueOfficialEmail({
      triggerCode: 'T12_MAKLUM_JURI_FINALIS',
      to: staffTargets,
      recipientName: `Panel Juri Finalis & Urusetia ${venueAkhir?.kod || venueId}`,
      subjectCore: `Senarai Finalis Rasmi Kategori ${kat?.nama || katId} Disahkan (${rec?.no_rujukan || ''})`,
      badgeText: 'PUSINGAN AKHIR DIBUKA · PANEL & URUSETIA',
      badgeTone: 'sky',
      introParagraph: `Dimaklumkan bahawa Ketua Juri telah mengesahkan senarai rasmi Top-${(topFinalists || []).length} Finalis bagi kategori ${kat?.nama || katId}. Ruangan Lapor Diri Finalis di kaunter Urusetia Venue dan paparan Panel Juri Finalis kini telah dibuka dalam sistem.`,
      summaryRows: [
        { label: 'No. Rujukan Rasmi', value: rec?.no_rujukan || '—' },
        { label: 'Kategori', value: kat?.nama || katId },
        { label: 'Bilangan Finalis Disahkan', value: `${(topFinalists || []).length} penyertaan` },
        { label: 'Venue Pusingan Akhir', value: venueAkhir ? `${venueAkhir.kod} — ${venueAkhir.nama}` : venueId },
        { label: 'Disahkan Oleh', value: rec?.disahkan_oleh || 'Ketua Juri' }
      ],
      highlightTitle: 'Aliran Hari Kejadian (Gate 2)',
      highlightNote: 'Urusetia Venue hendaklah mengesahkan kehadiran finalis melalui Imbas QR / Kod Venue dahulu sebelum Panel Juri Finalis dapat membuka borang pemarkahan akhir bagi setiap finalis.',
      highlightTone: 'emerald',
      ctaLabel: 'Buka Portal Panel / Urusetia (SSO)',
      ctaUrl: buildPortalDeepLink('tab=utama'),
      refNo: rec?.no_rujukan || `T12-${katId}`,
      silent: true
    });
    if (res12.sent) sentCount++;
  }

  if (sentCount > 0 && state.emailLogs[0]) {
    showEmailSentToast(state.emailLogs[0]);
  }
}

function notifyEmailFinalistCheckedIn(p, v) {
  if (!p || !p.email_ketua) return;
  queueOfficialEmail({
    triggerCode: 'T05_HADIR_KAUNTER',
    to: p.email_ketua,
    recipientName: p.nama_ketua,
    subjectCore: `Pengesahan Kehadiran Finalis di ${v?.kod || 'Venue Akhir'} (${p.peserta_id})`,
    badgeText: 'KEHADIRAN HARI KEJADIAN DISAHKAN',
    badgeTone: 'emerald',
    introParagraph: `Kehadiran anda sebagai Finalis Pusingan Akhir telah berjaya disahkan di kaunter Urusetia Venue. Rekod anda kini dibuka untuk penilaian oleh Panel Juri Finalis.`,
    summaryRows: [
      { label: 'ID Finalis', value: p.peserta_id },
      { label: 'Venue Pusingan Akhir', value: v ? `${v.kod} — ${v.nama}` : (p.venue_akhir_id || '—') },
      { label: 'Tarikh & Masa Sah', value: `${p.tarikh_hadir_akhir || ''} · ${p.masa_hadir_akhir || formatNowTime()}` },
      { label: 'Disahkan Oleh', value: p.disahkan_hadir_oleh || 'Urusetia Venue' }
    ],
    highlightTitle: 'Selamat Membentang!',
    highlightNote: 'Sila bersedia mengikut giliran pembentangan di Live Dashboard Venue dan patuhi had masa yang ditetapkan oleh Urusetia Venue.',
    highlightTone: 'emerald',
    ctaLabel: 'Pantau Giliran di Live Dashboard',
    ctaUrl: buildPortalDeepLink('tab=dashboard'),
    refNo: `HDR-${p.peserta_id}`
  });
}

function notifyEmailVisitorFirstCheckin(rec, v) {
  if (!rec || !rec.email) return;
  const emailLower = String(rec.email).trim().toLowerCase();
  // Anti-spam & jimat kuota GAS: Hantar 1 KALI sahaja bagi setiap e-mel pengunjung!
  queueOfficialEmail({
    triggerCode: 'T07_HADIR_AWAM_RESIT',
    to: emailLower,
    recipientName: rec.nama,
    subjectCore: `Pengesahan Kehadiran Live Kolokium & Kod Resit e-Sijil (${rec.kod_resit})`,
    badgeText: 'KEHADIRAN AWAM & KOD RESIT e-SIJIL',
    badgeTone: 'sky',
    introParagraph: `Terima kasih kerana menyertai siaran langsung ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}). Kehadiran anda telah direkodkan secara rasmi dan Kod Resit keselamatan telah dijana bagi tujuan muat turun e-Sijil Kehadiran.`,
    summaryRows: [
      { label: 'Nama Penuh', value: rec.nama },
      { label: 'Kategori / Organisasi', value: rec.organisasi ? `${rec.kategori} · ${rec.organisasi}` : rec.kategori },
      { label: 'Negeri / Daerah', value: `${rec.negeri || '—'} / ${rec.daerah || '—'}` },
      { label: 'Venue Pertama Disertai', value: v ? `${v.kod} — ${v.nama}` : rec.venue_id },
      { label: 'Kod Resit e-Sijil', value: rec.kod_resit }
    ],
    highlightTitle: 'Makluman Penting (E-mel Sekali Sahaja)',
    highlightNote: `Simpan Kod Resit "${rec.kod_resit}" untuk muat turun e-Sijil Kehadiran A4 PDF. Apabila anda menonton venue lain selepas ini, kehadiran direkodkan secara automatik di bawah kod resit yang sama tanpa menghantar e-mel berulang.`,
    highlightTone: 'emerald',
    ctaLabel: 'Semak & Muat Turun e-Sijil Kehadiran',
    ctaUrl: buildPortalDeepLink('tab=esijil'),
    refNo: rec.kod_resit,
    dedupeKey: `T07_${emailLower}`
  });
}

function notifyEmailStaffAppointed({ nama, email, roleLabel, skopDetail, venueList = [] }) {
  if (!email) return;
  queueOfficialEmail({
    triggerCode: 'T08_LANTIKAN_STAF',
    to: email,
    recipientName: nama,
    subjectCore: `Lantikan Rasmi & Pengaktifan Akses Google SSO (${roleLabel})`,
    badgeText: 'LANTIKAN RASMI & AKSES SSO',
    badgeTone: 'gold',
    introParagraph: `Sukacita dimaklumkan bahawa Tuan/Puan telah dilantik secara rasmi sebagai ${roleLabel} bagi ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}). Akses Google SSO bagi akaun e-mel ini telah diaktifkan mengikut ruang kerja khas peranan anda.`,
    summaryRows: [
      { label: 'Nama Pegawai / Panel', value: nama },
      { label: 'E-mel Google SSO Berdaftar', value: email },
      { label: 'Peranan Dilantik', value: roleLabel },
      { label: 'Skop Tugas / Venue', value: skopDetail || (venueList.length ? venueList.join(', ') : 'Peringkat Program') }
    ],
    highlightTitle: 'Panduan Log Masuk Google SSO',
    highlightNote: `Sila log masuk menggunakan e-mel rasmi (${email}) melalui pautan di bawah. Sistem akan memaparkan ruang kerja khusus peranan ${roleLabel} sahaja bagi memudahkan urusan tugas anda.`,
    highlightTone: 'amber',
    ctaLabel: 'Log Masuk Google SSO Portal',
    ctaUrl: buildPortalDeepLink('tab=utama'),
    refNo: `LNT-${Date.now().toString().slice(-5)}`
  });
}

function notifyEmailKetuaJuriReady(katId, pusinganLabel = 'AKHIR') {
  const kjEmails = getStaffEmailsByRoles(['KETUA_JURI']);
  if (!kjEmails.length) return;
  const kat = getKategori(katId);
  const isAwal = pusinganLabel === 'AWAL';
  const rec = isAwal ? getFinalisAwalRecord(katId) : getKeputusanRecord(katId);
  queueOfficialEmail({
    triggerCode: 'T10_TINDAKAN_KJ',
    to: kjEmails,
    recipientName: 'Ketua Juri Kolokium',
    subjectCore: isAwal
      ? `Tindakan Pengesahan Senarai Finalis Awal: ${kat?.nama || katId} (100% Dinilai)`
      : `Tindakan Pengesahan Keputusan Muktamad 50/50: ${kat?.nama || katId} (100% Dinilai)`,
    badgeText: 'TINDAKAN KETUA JURI · 100% SELESAI',
    badgeTone: 'gold',
    introParagraph: isAwal
      ? `Semua penyertaan aktif bagi kategori ${kat?.nama || katId} telah selesai dinilai bagi Pusingan Awal. Senarai cadangan Finalis Top-${kat?.kuota_finalis_top_k || 3} kini sedia untuk disemak dan disahkan oleh Ketua Juri.`
      : `Semua finalis bagi kategori ${kat?.nama || katId} telah selesai dinilai bagi Pusingan Akhir (50% Awal + 50% Akhir). Keputusan kini sedia untuk disahkan oleh Ketua Juri sebelum diserahkan kepada Ketua Urusetia.`,
    summaryRows: [
      { label: 'No. Rujukan', value: rec?.no_rujukan || '—' },
      { label: 'Kategori', value: kat?.nama || katId },
      { label: 'Peringkat Penilaian', value: isAwal ? 'Pusingan Awal (50%) → Sahkan Finalis' : 'Pusingan Akhir (50/50) → Sahkan Keputusan MC' }
    ],
    highlightTitle: 'Notis Sulit Penjurian',
    highlightNote: 'Demi kerahsiaan dan integriti penjurian, markah serta kedudukan tidak dipaparkan dalam teks e-mel. Sila log masuk Google SSO ke Dashboard Tindakan Ketua Juri untuk menyemak dan mengesahkan.',
    highlightTone: 'amber',
    ctaLabel: 'Buka Dashboard Tindakan Ketua Juri',
    ctaUrl: buildPortalDeepLink('tab=utama'),
    refNo: rec?.no_rujukan || `KJ-${katId}`,
    dedupeKey: `T10_${katId}_${pusinganLabel}`
  });
}

function notifyEmailMcHandoffConfirmed(katId, rec) {
  const kuEmails = getStaffEmailsByRoles(['KETUA_URUSETIA']);
  const adminEmails = getStaffEmailsByRoles(['SUPER_ADMIN']);
  if (!kuEmails.length && !adminEmails.length) return;
  const kat = getKategori(katId);
  queueOfficialEmail({
    triggerCode: 'T11_SERAHAN_MC',
    to: kuEmails.length ? kuEmails : adminEmails,
    cc: kuEmails.length ? adminEmails : [],
    recipientName: 'Ketua Urusetia Kolokium',
    subjectCore: `SULIT: Keputusan Rasmi ${kat?.nama || katId} Sedia Dicetak untuk MC (${rec?.no_rujukan || ''})`,
    badgeText: 'SULIT · SERAHAN KEPUTUSAN RASMI MC',
    badgeTone: 'red',
    introParagraph: `Dimaklumkan bahawa Ketua Juri telah menyemak dan mengesahkan keputusan muktamad (50% Awal + 50% Akhir) bagi kategori ${kat?.nama || katId}. Dokumen Skrip Rasmi Pengacara Majlis (MC) kini sedia dimuat turun atau dicetak dalam format A4 rasmi melalui Dashboard Tindakan Ketua Urusetia.`,
    summaryRows: [
      { label: 'No. Rujukan Rasmi', value: rec?.no_rujukan || '—' },
      { label: 'Kategori', value: kat?.nama || katId },
      { label: 'Disahkan Oleh', value: rec?.disahkan_oleh || 'Ketua Juri' },
      { label: 'Masa Pengesahan', value: rec?.masa_disahkan || formatNowTime() }
    ],
    highlightTitle: 'Klasifikasi SULIT — Tiada Nama Pemenang Dalam E-mel',
    highlightNote: 'Bagi mengelakkan kebocoran keputusan sebelum pengumuman rasmi Majlis Penutupan, senarai pemenang dan skor TIDAK disertakan di dalam e-mel ini. Sila akses melalui Google SSO Panel Ketua Urusetia sahaja.',
    highlightTone: 'red',
    ctaLabel: 'Buka Dashboard Tindakan & Cetak Skrip MC',
    ctaUrl: buildPortalDeepLink('tab=utama'),
    refNo: rec?.no_rujukan || `KEP-${katId}`
  });
}

function notifyEmailNewsPublished(newsItem) {
  if (!newsItem) return;
  const targets = getStaffEmailsByRoles(['SUPER_ADMIN', 'KETUA_URUSETIA']);
  if (!targets.length) return;
  queueOfficialEmail({
    triggerCode: 'T15_PUBLISITI_ADMIN',
    to: targets,
    recipientName: 'Super Admin & Ketua Urusetia',
    subjectCore: `Berita Rasmi Diterbitkan: ${newsItem.tajuk} (${newsItem.news_id})`,
    badgeText: `NEWS HARIAN · ${newsItem.kategori}`,
    badgeTone: 'sky',
    introParagraph: `Unit Publisiti telah menerbitkan berita rasmi baharu di Portal News Harian${newsItem.papar_ticker_led ? ' dan mengaktifkan suapan News Ticker di Mod LED Dewan Besar' : ''}.`,
    summaryRows: [
      { label: 'ID Berita', value: newsItem.news_id },
      { label: 'Kategori', value: newsItem.kategori },
      { label: 'Tajuk', value: newsItem.tajuk },
      { label: 'Penulis', value: newsItem.penulis },
      { label: 'Suapan LED Ticker', value: newsItem.papar_ticker_led ? 'AKTIF' : 'Tidak Aktif' }
    ],
    ctaLabel: 'Lihat Berita di Portal News Harian',
    ctaUrl: buildPortalDeepLink('tab=news'),
    refNo: newsItem.news_id
  });
}

// --- HANTARAN PUKAL 1-KLIK (e-SIJIL PESERTA, e-SIJIL STAF, PERINGATAN H-1, RINGKASAN KU) ---
function sendBulkEsijilPesertaEmails() {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const activePeserta = state.peserta.filter(p => p.status_semakan === 'DILULUSKAN' && p.email_ketua);
  if (!activePeserta.length) {
    showToast('Tiada peserta berstatus DILULUSKAN dengan alamat e-mel ditemui.', 'warn');
    return;
  }
  let sent = 0;
  let queued = 0;
  activePeserta.forEach(p => {
    const isFin = isPesertaFinalist(p);
    const kat = getKategori(p.kategori_id);
    const res = queueOfficialEmail({
      triggerCode: 'T06_ESIJIL_PESERTA',
      to: p.email_ketua,
      cc: getPesertaCcEmails(p),
      recipientName: p.nama_ketua,
      subjectCore: `e-Sijil Rasmi ${isFin ? 'Finalis' : 'Penyertaan'} Sedia Dimuat Turun (${p.peserta_id})`,
      badgeText: isFin ? '★ e-SIJIL FINALIS SEDIA' : 'e-SIJIL PENYERTAAN SEDIA',
      badgeTone: isFin ? 'gold' : 'emerald',
      introParagraph: `Terima kasih atas penyertaan cemerlang Tuan/Puan dan pasukan dalam ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}). e-Sijil rasmi ${isFin ? 'Finalis Pusingan Akhir' : 'Penyertaan'} kini sedia untuk disemak dan dimuat turun dalam format A4 PDF.`,
      summaryRows: [
        { label: 'ID Penyertaan', value: p.peserta_id },
        { label: 'Jenis Sijil', value: isFin ? 'e-Sijil Finalis Pusingan Akhir' : 'e-Sijil Penyertaan Rasmi' },
        { label: 'Kategori', value: kat?.nama || p.kategori_id },
        { label: 'Tajuk', value: p.tajuk }
      ],
      highlightTitle: 'Cara Muat Turun e-Sijil (Individu & Ahli Pasukan)',
      highlightNote: `Masukkan e-mel berdaftar (${p.email_ketua} atau e-mel ahli pasukan) bersama ID Penyertaan "${p.peserta_id}" di ruangan Semak e-Sijil Rasmi melalui pautan di bawah.`,
      highlightTone: 'emerald',
      ctaLabel: 'Muat Turun e-Sijil A4 PDF',
      ctaUrl: buildPortalDeepLink('tab=esijil'),
      refNo: `SJL-${p.peserta_id}`,
      attachmentNote: `eSijil_${isFin ? 'Finalis' : 'Peserta'}_${p.peserta_id}.pdf (Fasa 1 GAS).`,
      silent: true
    });
    if (res.sent) {
      if (res.log.status === 'BARIS_GILIR') queued++; else sent++;
    }
  });
  recordAudit('NOTIFIKASI_EMEL', 'PUKAL_ESIJIL_PESERTA', `Menghantar ${sent} e-mel e-Sijil Peserta/Finalis${queued ? ` (+${queued} baris gilir)` : ''}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`🎓 Berjaya menjana ${sent} e-mel rasmi e-Sijil Peserta/Finalis${queued ? ` (${queued} dalam baris gilir kuota)` : ''}!`);
}

function sendBulkEsijilStafEmails() {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const staff = (state.ssoProfiles || []).filter(u =>
    u && u.email && u.status_aktif !== false && u.id !== 'guest' &&
    !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI')
  );
  if (!staff.length) {
    showToast('Tiada akaun panel juri atau staf aktif ditemui.', 'warn');
    return;
  }
  let sent = 0;
  let queued = 0;
  staff.forEach(u => {
    const roleNames = (u.peranan || []).map(r => ROLE_META[r]?.label || r).join(' / ');
    const res = queueOfficialEmail({
      triggerCode: 'T13_ESIJIL_STAF',
      to: u.email,
      recipientName: u.nama,
      subjectCore: `e-Sijil Penghargaan Rasmi ${u.juri_gelaran || roleNames} (${state.edisiAktif.tahun})`,
      badgeText: 'e-SIJIL PENGHARGAAN PANEL & URUSETIA',
      badgeTone: 'gold',
      introParagraph: `Pihak penganjur merakamkan setinggi-tinggi penghargaan dan ucapan terima kasih atas sumbangan serta komitmen Tuan/Puan sebagai ${u.juri_gelaran || roleNames} dalam menjayakan ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}).`,
      summaryRows: [
        { label: 'Nama Penerima', value: u.nama },
        { label: 'Peranan / Jawatan', value: u.juri_gelaran || roleNames },
        { label: 'Organisasi', value: u.organisasi || '—' },
        { label: 'E-mel Berdaftar', value: u.email }
      ],
      highlightTitle: 'Pengesahan Muat Turun e-Sijil Staf / Juri',
      highlightNote: `Sila masukkan e-mel berdaftar anda (${u.email}) di ruangan Semak e-Sijil Rasmi (tab Pengesahan Staf/Juri) untuk memuat turun e-Sijil Penghargaan A4 PDF.`,
      highlightTone: 'emerald',
      ctaLabel: 'Muat Turun e-Sijil Penghargaan',
      ctaUrl: buildPortalDeepLink('tab=esijil'),
      refNo: `SJL-STF-${String(u.id).toUpperCase().slice(0, 8)}`,
      attachmentNote: `eSijil_Penghargaan_${String(u.id).slice(0, 10)}.pdf (Fasa 1 GAS).`,
      silent: true
    });
    if (res.sent) {
      if (res.log.status === 'BARIS_GILIR') queued++; else sent++;
    }
  });
  recordAudit('NOTIFIKASI_EMEL', 'PUKAL_ESIJIL_STAF', `Menghantar ${sent} e-mel e-Sijil Penghargaan Panel Juri & Urusetia${queued ? ` (+${queued} baris gilir)` : ''}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`🏆 Berjaya menjana ${sent} e-mel rasmi e-Sijil Penghargaan Juri & Urusetia${queued ? ` (${queued} baris gilir)` : ''}!`);
}

function sendBulkH1ReminderEmails() {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const targets = [];
  state.peserta.filter(p => p.status_semakan === 'DILULUSKAN' && p.email_ketua).forEach(p => {
    const v = getVenue(p.venue_awal_id);
    targets.push({
      to: p.email_ketua,
      cc: getPesertaCcEmails(p),
      nama: p.nama_ketua,
      role: isPesertaFinalist(p) ? 'Finalis Pusingan Akhir' : 'Pembentang Rasmi',
      detail: `${p.peserta_id} · ${v ? `${v.kod} (${v.nama})` : p.venue_awal_id} · Slot ${p.masa_slot || '08:30 AM'}`,
      url: buildPortalDeepLink(isPesertaFinalist(p) ? `tab=finalis&id=${encodeURIComponent(p.peserta_id)}` : `tab=semak&id=${encodeURIComponent(p.peserta_id)}`)
    });
  });
  getAppointedJudges().forEach(j => {
    if (!j.email) return;
    targets.push({
      to: j.email,
      cc: [],
      nama: j.nama,
      role: j.juri_gelaran || 'Panel Juri',
      detail: `Venue Jagaan: ${(j.assignedVenues || []).join(', ') || 'Semua Venue'}`,
      url: buildPortalDeepLink('tab=utama')
    });
  });
  if (!targets.length) {
    showToast('Tiada penerima aktif bagi Peringatan H-1.', 'warn');
    return;
  }
  let sent = 0;
  let queued = 0;
  targets.forEach((t, idx) => {
    const res = queueOfficialEmail({
      triggerCode: 'T14_PERINGATAN_H1',
      to: t.to,
      cc: t.cc,
      recipientName: t.nama,
      subjectCore: `PERINGATAN H-1: Jadual & Persediaan ${state.edisiAktif.nama_program} (${state.edisiAktif.tarikh})`,
      badgeText: '⏰ PERINGATAN RASMI H-1',
      badgeTone: 'gold',
      introParagraph: `Ini adalah peringatan mesra sehari sebelum berlangsungnya ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}). Mohon Tuan/Puan memastikan persediaan bahan pembentangan, akses Google SSO serta kehadiran mengikut jadual yang ditetapkan.`,
      summaryRows: [
        { label: 'Tarikh Program', value: state.edisiAktif.tarikh || '12 – 13 Ogos 2027' },
        { label: 'Lokasi Utama', value: state.edisiAktif.lokasi_utama || 'Dewan Besar & Bilik Seminar Utama, Perak Tengah' },
        { label: 'Peranan Anda', value: t.role },
        { label: 'Butiran Tugasan / Venue', value: t.detail }
      ],
      highlightTitle: 'Senarai Semak Pantas',
      highlightNote: 'Hadir 30 minit lebih awal untuk pendaftaran kaunter/lapor diri, pastikan peranti mempunyai sambungan internet (mod luar talian turut disokong bagi Panel Juri), dan semak Live Dashboard untuk giliran semasa.',
      highlightTone: 'amber',
      ctaLabel: 'Buka Portal Rasmi Kolokium',
      ctaUrl: t.url,
      refNo: `H1-${getEditionShortPrefix()}-${String(idx + 1).padStart(3, '0')}`,
      silent: true
    });
    if (res.sent) {
      if (res.log.status === 'BARIS_GILIR') queued++; else sent++;
    }
  });
  recordAudit('NOTIFIKASI_EMEL', 'PUKAL_PERINGATAN_H1', `Menghantar ${sent} e-mel Peringatan H-1 kepada Pembentang & Panel Juri${queued ? ` (+${queued} baris gilir)` : ''}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`⏰ Berjaya menjana ${sent} e-mel Peringatan Rasmi H-1${queued ? ` (${queued} baris gilir)` : ''}!`);
}

function sendKetuaUrusetiaDigestEmail() {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const kuEmails = getStaffEmailsByRoles(['KETUA_URUSETIA']);
  const adminEmails = getStaffEmailsByRoles(['SUPER_ADMIN']);
  const targets = kuEmails.length ? kuEmails : adminEmails;
  if (!targets.length) {
    showToast('Tiada e-mel Ketua Urusetia / Super Admin ditemui.', 'warn');
    return;
  }
  const menunggu = state.peserta.filter(p => p.status_semakan === 'MENUNGGU');
  const perluKemaskini = state.peserta.filter(p => p.status_semakan === 'PERLU_KEMASKINI');
  const diluluskan = state.peserta.filter(p => p.status_semakan === 'DILULUSKAN');
  const queuedDigestItems = (state.emailLogs || []).filter(l => l.trigger_code === 'T09_TINDAKAN_KU' && l.status === 'BARIS_GILIR');

  const res = queueOfficialEmail({
    triggerCode: 'T09_TINDAKAN_KU',
    to: targets,
    cc: kuEmails.length ? adminEmails : [],
    recipientName: 'Ketua Urusetia Kolokium',
    subjectCore: `Ringkasan Berkala Pendaftaran (${menunggu.length} Menunggu · ${perluKemaskini.length} Perlu Kemaskini)`,
    badgeText: 'RINGKASAN BERKALA (DIGEST)',
    badgeTone: 'sky',
    introParagraph: `Berikut ialah laporan ringkasan pendaftaran semasa bagi ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}) untuk tindakan semakan pihak Ketua Urusetia.`,
    summaryRows: [
      { label: 'Jumlah Keseluruhan Penyertaan', value: `${state.peserta.length} penyertaan` },
      { label: 'Menunggu Semakan Baharu', value: `${menunggu.length} penyertaan` },
      { label: 'Perlu Kemaskini Peserta', value: `${perluKemaskini.length} penyertaan` },
      { label: 'Diluluskan Aktif', value: `${diluluskan.length} penyertaan` },
      { label: 'Rekod Baris Gilir Digabungkan', value: `${queuedDigestItems.length} notifikasi tertunda` }
    ],
    highlightTitle: 'Senarai ID Menunggu Semakan',
    highlightNote: menunggu.length
      ? menunggu.slice(0, 8).map(p => `${p.peserta_id} (${p.nama_ketua})`).join(' · ') + (menunggu.length > 8 ? ` ... dan ${menunggu.length - 8} lagi.` : '')
      : 'Tiada pendaftaran berstatus MENUNGGU buat masa ini — semua telah disemak!',
    highlightTone: menunggu.length ? 'amber' : 'emerald',
    ctaLabel: 'Buka Senarai & Pembetulan Pendaftaran',
    ctaUrl: buildPortalDeepLink('tab=utama'),
    refNo: `DGS-${getEditionShortPrefix()}-${String(Date.now()).slice(-4)}`
  });

  if (res.sent) {
    queuedDigestItems.forEach(item => {
      item.status = 'DIHANTAR';
      item.status_note = `Digabungkan dalam e-mel Ringkasan Berkala (${res.log.ref_no}).`;
    });
    saveStateToStorage();
    recordAudit('NOTIFIKASI_EMEL', 'HANTAR_DIGEST_KU', `Menghantar Ringkasan Berkala (${menunggu.length} menunggu) kepada Ketua Urusetia.`);
    renderChrome();
    renderCurrentPage();
  }
}

function resendEmailLog(logId) {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const orig = (state.emailLogs || []).find(l => l.log_id === logId);
  if (!orig) return;
  orig.resend_count = (orig.resend_count || 0) + 1;
  const copy = deepClone(orig);
  copy.log_id = `EML-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  copy.tarikh_iso = getTodayIsoDateKey();
  copy.masa = formatNowTime();
  copy.status = 'DIHANTAR';
  copy.status_note = `Hantaran semula kali ke-${orig.resend_count} oleh ${getSsoUser().nama} (Dwiformat HTML + Teks Biasa).`;
  copy.dedupe_key = '';
  state.emailLogs.unshift(copy);
  if (state.emailLogs.length > 200) state.emailLogs = state.emailLogs.slice(0, 200);
  ui.lastGeneratedEmailId = copy.log_id;
  recordAudit('NOTIFIKASI_EMEL', 'HANTAR_SEMULA_EMEL', `Menghantar semula ${orig.trigger_short} (${orig.ref_no}) kepada ${orig.to}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`↻ E-mel rasmi (${orig.ref_no}) berjaya dihantar semula kepada ${orig.to}!`);
}

function exportEmailLogsCsv() {
  if (!hasRole('SUPER_ADMIN', 'KETUA_URUSETIA')) return;
  const rows = [
    ['No_Rujukan', 'Tarikh', 'Masa', 'Kod_Pencetus', 'Nama_Pencetus', 'Penerima_To', 'CC', 'Subjek', 'Pautan_CTA', 'Status', 'Catatan_Penghantaran']
  ];
  (state.emailLogs || []).forEach(l => {
    rows.push([
      l.ref_no,
      l.tarikh_iso,
      l.masa,
      l.trigger_code,
      l.trigger_label,
      l.to,
      l.cc || '',
      l.subject,
      l.cta_url,
      l.status,
      l.status_note || ''
    ]);
  });
  const csvContent = '\uFEFF' + rows.map(r => r.map(csvEscapeCell).join(',')).join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Log_Emel_Rasmi_${state.edisiAktif.edisi_id || 'KOL2027'}_${getTodayIsoDateKey()}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 150);
  recordAudit('NOTIFIKASI_EMEL', 'EKSPORT_LOG_EMEL_CSV', `Mengeksport ${state.emailLogs.length} rekod Log_Emel ke CSV.`);
  showToast(`⬇ Fail CSV Log_Emel (${state.emailLogs.length} rekod) berjaya dimuat turun!`);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function getInitialsForName(name) {
  return (name || 'KP')
    .replace(/^(Ts\.|Dr\.|Prof\.|Pn\.|En\.|Cikgu|Cik|Ustaz|Tn\.|Hj\.)\s*/gi, '')
    .split(/\s+/)
    .slice(0, 2)
    .map(w => w[0] || '')
    .join('')
    .toUpperCase() || 'KP';
}

function getTeamMembersNormalized(peserta) {
  if (!peserta) return [];
  if (Array.isArray(peserta.ahli_detail) && peserta.ahli_detail.length) {
    return peserta.ahli_detail
      .filter(a => a && (a.nama || a.email))
      .map(a => ({
        nama: a.nama || a.email || 'Ahli Pasukan',
        email: a.email || '',
        gambar_url: a.gambar_url || ''
      }));
  }
  return (peserta.ahli || []).filter(Boolean).map(nm => ({ nama: nm, email: '', gambar_url: '' }));
}

function getSingleMemberAvatarHtml(name, gambarUrl, sizeCls = 'w-10 h-10', ringCls = 'border-2 border-amber-400 shadow-md', titleText = '') {
  const src = gambarUrl || makePortraitSvg(getInitialsForName(name));
  const titleAttr = titleText ? ` title="${esc(titleText)}"` : ` title="${esc(name || 'Pembentang')}"`;
  return `<img src="${src}" alt="${esc(name || 'Pembentang')}"${titleAttr} class="${sizeCls} rounded-full object-cover object-top ${ringCls} shrink-0 bg-[#111318]" />`;
}

function getTeamSubAvatarSize(sizeCls) {
  if (/\bw-(20|24)\b/.test(sizeCls)) return { sz: 'w-12 h-12 sm:w-14 sm:h-14', overlap: '-ml-4' };
  if (/\bw-16\b/.test(sizeCls)) return { sz: 'w-11 h-11', overlap: '-ml-3.5' };
  if (/\bw-14\b/.test(sizeCls)) return { sz: 'w-10 h-10', overlap: '-ml-3' };
  if (/\bw-(11|12)\b/.test(sizeCls)) return { sz: 'w-9 h-9', overlap: '-ml-2.5' };
  return { sz: 'w-7 h-7', overlap: '-ml-2' };
}

function getAvatarHtml(peserta, sizeCls = 'w-12 h-12', showTeam = true) {
  const ketuaImg = getSingleMemberAvatarHtml(
    peserta?.nama_ketua || 'Pembentang',
    peserta?.gambar_url || '',
    sizeCls,
    'border-2 border-amber-400 shadow-md relative z-20',
    `Ketua: ${peserta?.nama_ketua || 'Pembentang'}`
  );
  if (!showTeam || !peserta) return ketuaImg;
  const members = getTeamMembersNormalized(peserta);
  if (!members.length) return ketuaImg;

  const { sz, overlap } = getTeamSubAvatarSize(sizeCls);
  const visible = members.slice(0, 3);
  const extraCount = members.length - visible.length;

  return `
    <div class="inline-flex items-center shrink-0" title="Pasukan (${1 + members.length} org): ${esc(peserta.nama_ketua)}${members.length ? `, ${esc(members.map(m => m.nama).join(', '))}` : ''}">
      ${ketuaImg}
      ${visible.map((m, idx) => getSingleMemberAvatarHtml(
        m.nama,
        m.gambar_url,
        `${sz} ${overlap}`,
        `border-2 border-white ring-1 ring-amber-400/75 shadow relative z-${Math.max(0, 10 - idx * 5)}`,
        `Ahli #${idx + 1}: ${m.nama}`
      )).join('')}
      ${extraCount > 0 ? `<span class="${sz} ${overlap} rounded-full bg-[#111318] text-amber-300 border-2 border-white ring-1 ring-amber-400/75 font-mono-code font-extrabold text-[10px] flex items-center justify-center shrink-0 relative z-0">+${extraCount}</span>` : ''}
    </div>`;
}

function renderTeamMembersGalleryHtml(peserta) {
  if (!peserta) return '';
  const members = getTeamMembersNormalized(peserta);
  const all = [
    { nama: peserta.nama_ketua, peranan: 'Ketua Pembentang', gambar_url: peserta.gambar_url || '', isKetua: true },
    ...members.map((m, idx) => ({ nama: m.nama, peranan: `Ahli Pasukan #${idx + 1}`, gambar_url: m.gambar_url || '', isKetua: false }))
  ];
  return `
    <div class="flex flex-wrap gap-2.5">
      ${all.map(person => `
        <div class="flex items-center gap-2.5 px-3 py-2 rounded-xl border ${person.isKetua ? 'bg-amber-50/70 border-amber-400' : 'bg-white border-slate-200'}">
          ${getSingleMemberAvatarHtml(person.nama, person.gambar_url, 'w-10 h-10', person.isKetua ? 'border-2 border-amber-400 shadow-sm' : 'border-2 border-slate-300 shadow-sm')}
          <div class="min-w-0">
            <div class="text-[9px] font-extrabold uppercase tracking-wider ${person.isKetua ? 'text-[#A16207]' : 'text-slate-500'}">${esc(person.peranan)}</div>
            <div class="font-heading font-bold text-xs text-[#111318] leading-tight">${esc(person.nama)}</div>
          </div>
        </div>
      `).join('')}
    </div>`;
}

// --- Inisialisasi Awal ---
function initApp() {
  document.getElementById('header-kalumpang-logo').innerHTML = KALUMPANG_SVG(30, '#FACC15');
  document.getElementById('footer-kalumpang-logo').innerHTML = KALUMPANG_SVG(34, '#FACC15');
  document.getElementById('chatbot-header-icon').innerHTML = KALUMPANG_SVG(22, '#FACC15');
  document.getElementById('fab-kalumpang-icon').innerHTML = KALUMPANG_SVG(20, '#FACC15');

  try {
    loadStateFromStorage();
    seedDemoEmailLogsIfNeeded();
    loadJuriOfflineStore();
    const savedVis = localStorage.getItem('kolokium_perak_visitor');
    if (savedVis) {
      const parsed = JSON.parse(savedVis);
      const validKats = ['Guru / Warga Sekolah', 'Pegawai PPD', 'Pegawai JPN', 'Pensyarah / Warga IPG', 'KPM / Bahagian / IPT / Agensi', 'Orang Awam / Ibu Bapa'];
      if (!validKats.includes(parsed.kategori)) parsed.kategori = 'Guru / Warga Sekolah';
      ui.visitorProfile = Object.assign(ui.visitorProfile, parsed);
    }
  } catch (e) {}

  window.addEventListener('beforeunload', () => {
    saveStateToStorage();
  });

  // Segerak automatik merentas tab pelayar (contoh: Tab Urusetia Venue ↔ Tab Operator LED!)
  window.addEventListener('storage', (ev) => {
    if (ev.key === STATE_STORAGE_KEY && ev.newValue) {
      try {
        const parsed = safeJsonParse(ev.newValue);
        if (parsed && parsed.edisiAktif) {
          replaceStateData(parsed);
          renderChrome();
          renderCurrentPage();
          if (ui.ledModeOpen) renderLedOverlay();
        }
      } catch (e) {}
    }
  });

  // Pengesan sambungan internet sebenar pelayar (Auto-Reconnect & Auto-Sync Pemarkahan Juri)
  window.addEventListener('offline', () => {
    ui.juriBrowserOffline = true;
    refreshJuriConnectionViews();
    if (hasRole('JURI', 'KETUA_JURI', 'SUPER_ADMIN')) {
      showToast('Sambungan internet terputus! Mod Luar Talian aktif — markah anda kekal selamat dalam peranti.', 'warn');
    }
  });
  window.addEventListener('online', () => {
    ui.juriBrowserOffline = false;
    refreshJuriConnectionViews();
    if (!ui.juriSimulatedOffline) {
      if (ui.juriPendingSync.length > 0) {
        triggerJuriAutoSync(true);
      } else if (hasRole('JURI', 'KETUA_JURI', 'SUPER_ADMIN')) {
        showToast('Sambungan internet telah pulih semula! Auto-simpan dalam talian disambung.');
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      if (ui.ledModeOpen) closeLedMode();
    }
  });

  document.getElementById('app-modal').addEventListener('click', (e) => {
    if (e.target.id === 'app-modal') closeModal();
  });

  loadDaftarDraft();
  renderChrome();
  renderCurrentPage();
  renderChatMessages();
  startLedClock();

  // PAKEJ B: Deep Linking QR Venue (?venue=V1..V6) & Tab Pintas (?tab=esijil|finalis|semak|borang)
  applyUrlDeepLinks();

  // Jika ada rekod luar talian tertinggal daripada sesi terdahulu dan peranti kini online -> auto-sync!
  if (!isJuriOffline() && ui.juriPendingSync.length > 0) {
    setTimeout(() => triggerJuriAutoSync(true), 650);
  }
}

function applyUrlDeepLinks() {
  try {
    const params = new URLSearchParams(window.location.search);
    const venueParam = (params.get('venue') || '').trim().toUpperCase();
    const tabParam = (params.get('tab') || '').trim().toLowerCase();
    if (venueParam && getVenue(venueParam)) {
      ui.currentPage = 'live';
      ui.liveMobileSelectedVenueId = venueParam;
      renderChrome();
      renderCurrentPage();
      setTimeout(() => requestEnterVenue(venueParam), 220);
      return;
    }
    if (['borang', 'semak', 'finalis', 'esijil'].includes(tabParam)) {
      ui.currentPage = 'daftar';
      ui.daftarTab = tabParam;
      renderChrome();
      renderCurrentPage();
    }
  } catch (e) {}
}

function copyVenueDeepLink(venueId) {
  const v = getVenue(venueId);
  if (!v) return;
  const base = `${window.location.origin}${window.location.pathname}`;
  const link = `${base}?venue=${encodeURIComponent(v.venue_id)}`;
  if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
  showToast(`🔗 Pautan QR terus ke ${v.kod} disalin: ?venue=${v.venue_id}`);
}

// ==========================================================================
// NAVIGASI KHAS MENGIKUT PERANAN ("WHAT YOU NEED TO SEE ONLY BASED ON ROLE")
// ==========================================================================
function getRoleHome(role) {
  switch (role) {
    case 'SUPER_ADMIN': return 'admin';
    case 'KETUA_URUSETIA': return 'ketua_urusetia';
    case 'KETUA_JURI': return 'penjurian';
    case 'JURI': return 'penjurian';
    case 'URUSETIA_VENUE': return 'urusetia';
    case 'PUBLISITI': return 'news';
    case 'OPERATOR_LED': return 'led_console';
    case 'PESERTA_KETUA':
    case 'PESERTA_AHLI': return 'portal_peserta';
    default: return 'utama';
  }
}

function getNavItemsForRole(role) {
  switch (role) {
    case 'PESERTA_KETUA':
    case 'PESERTA_AHLI': {
      const items = [{ id: 'peserta_profil', label: 'Maklumat Penyertaan Saya', icon: 'user-check' }];
      if (isPesertaFinalist(getCurrentLoggedPeserta())) {
        items.push({ id: 'peserta_slip', label: '★ Slip QR & Finalis', icon: 'qr-code' });
      }
      return items;
    }
    case 'JURI':
      return [
        { id: 'penjurian', label: 'Portal Pemarkahan Juri', icon: 'award' }
      ];
    case 'KETUA_JURI':
      return [
        { id: 'penjurian_tindakan', label: 'Dashboard Tindakan', icon: 'bell-ring', badgeCount: getKetuaJuriPendingApprovalCount() },
        { id: 'penjurian_progress', label: 'Kemajuan Semua Juri & 50/50', icon: 'bar-chart-3' },
        { id: 'penjurian_nilai', label: 'Borang Pemarkahan Saya', icon: 'award' }
      ];
    case 'KETUA_URUSETIA':
      return [
        { id: 'ku_tindakan', label: 'Dashboard Tindakan & MC', icon: 'bell-ring', badgeCount: getKetuaUrusetiaPendingMcCount() },
        { id: 'ku_stats', label: 'Statistik Dashboard', icon: 'pie-chart' },
        { id: 'ku_peserta', label: 'Senarai & Pembetulan Pendaftaran', icon: 'clipboard-list' },
        { id: 'ku_keputusan', label: 'Progress & Keputusan Penjurian', icon: 'trophy' },
        { id: 'ku_emel', label: 'Log E-mel Rasmi', icon: 'mail', badgeCount: (state.emailLogs || []).filter(l => l.status === 'BARIS_GILIR').length }
      ];
    case 'URUSETIA_VENUE':
      return [
        { id: 'urusetia', label: 'Pengurusan Venue Saya (YouTube · Aturcara · Pembentang · Finalis · Kehadiran)', icon: 'radio' }
      ];
    case 'PUBLISITI':
      return [
        { id: 'news_cms', label: 'Terbitkan News Harian (CMS)', icon: 'pen-square' },
        { id: 'news_portal', label: 'Senarai Berita Terbit', icon: 'newspaper' }
      ];
    case 'OPERATOR_LED':
      return [
        { id: 'led_console', label: 'Kawalan & Banner LED Dewan Besar', icon: 'monitor' },
        { id: 'dashboard', label: 'Semak Live Dashboard', icon: 'layout-dashboard' }
      ];
    case 'SUPER_ADMIN':
      return [
        { id: 'admin_users', label: 'Lantik Staf & Juri', icon: 'users' },
        { id: 'admin_venues', label: 'Venue & Kategori', icon: 'building-2' },
        { id: 'admin_operasi', label: 'Operasi Venue (V1–V6)', icon: 'radio' },
        { id: 'admin_led', label: 'Kawalan & Banner LED', icon: 'monitor' },
        { id: 'admin_urusetia', label: 'Pendaftaran & Statistik', icon: 'clipboard-list' },
        { id: 'admin_moderasi', label: 'Tindakan & Keputusan 50/50', icon: 'trophy', badgeCount: getKetuaJuriPendingApprovalCount() + getKetuaUrusetiaPendingMcCount() },
        { id: 'admin_news', label: 'News & Publisiti', icon: 'newspaper' },
        { id: 'admin_emel', label: 'Notifikasi E-mel', icon: 'mail', badgeCount: (state.emailLogs || []).filter(l => l.status === 'BARIS_GILIR').length },
        { id: 'admin_edisi', label: 'Edisi, Data & Audit', icon: 'settings' }
      ];
    default: // AWAM (Portal Umum — Tiada menu staf/admin/juri!)
      return [
        { id: 'utama', label: 'Utama', icon: 'home' },
        { id: 'daftar', label: 'Pendaftaran', icon: 'file-plus-2' },
        { id: 'live', label: 'Live Kolokium', icon: 'video', liveBadge: true },
        { id: 'dashboard', label: 'Live Dashboard', icon: 'layout-dashboard' },
        { id: 'repositari', label: 'Repositari', icon: 'library' },
        { id: 'news', label: 'News Harian', icon: 'newspaper' },
        { id: 'chatbot', label: 'ChatBot', icon: 'bot' }
      ];
  }
}

function renderChrome() {
  const user = getSsoUser();
  const role = getPrimaryRole();
  const isLogged = Boolean(user.email);
  const ed = state.edisiAktif;

  document.title = `Prototaip · ${ed.nama_program} (${ed.tahun})`;

  const headerBrand = document.getElementById('header-brand-text');
  if (headerBrand) {
    headerBrand.innerHTML = `
      <div class="flex items-center gap-2">
        <span class="text-[10px] font-bold uppercase tracking-[0.12em] text-amber-300 line-clamp-1">${esc(ed.anjuran)}</span>
      </div>
      <h1 class="text-base sm:text-lg font-extrabold text-white leading-tight">
        ${esc(ed.nama_program)} <span class="text-amber-300 font-mono-code text-sm sm:text-base">${esc(ed.tahun)}</span>
      </h1>
      <div class="text-[11px] text-slate-300/90 leading-tight mt-0.5 hidden sm:block">${esc(ed.dikuasakan_oleh)}</div>
    `;
  }

  const footerBrand = document.getElementById('footer-brand-text');
  if (footerBrand) {
    footerBrand.innerHTML = `
      <p class="font-heading font-bold text-white text-sm">${esc(ed.nama_program)} (${esc(ed.tahun)})</p>
      <p class="text-xs text-amber-200/90 mt-0.5">${esc(ed.anjuran)}</p>
      <p class="text-xs text-slate-400 mt-0.5">${esc(ed.dikuasakan_oleh)}</p>
    `;
  }

  const footerEditionBadge = document.getElementById('footer-edition-badge');
  if (footerEditionBadge) {
    footerEditionBadge.textContent = `Edisi Aktif: ${ed.edisi_id || `KOL${ed.tahun}`}`;
  }

  const chatHeaderSub = document.getElementById('chatbot-header-sub');
  if (chatHeaderSub) {
    chatHeaderSub.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Gemini API · Sumber: Kertas Konsep ${esc(ed.tahun)}`;
  }

  // Kawal keterlihatan butang Mod LED (SUPER_ADMIN & OPERATOR_LED SAHAJA), Balloon Tindakan & ChatBot Widget (AWAM SAHAJA)
  const ledBtn = document.getElementById('header-led-btn');
  if (ledBtn) {
    const showLed = role === 'SUPER_ADMIN' || role === 'OPERATOR_LED';
    ledBtn.classList.toggle('hidden', !showLed);
    if (!showLed && ui.ledModeOpen) closeLedMode();
  }

  const balloonBtn = document.getElementById('header-action-balloon');
  if (balloonBtn) {
    const showBalloon = role === 'KETUA_JURI' || role === 'KETUA_URUSETIA' || role === 'SUPER_ADMIN';
    balloonBtn.classList.toggle('hidden', !showBalloon);
    if (showBalloon) {
      const kjCnt = getKetuaJuriPendingApprovalCount();
      const kuCnt = getKetuaUrusetiaPendingMcCount();
      const count = role === 'KETUA_JURI' ? kjCnt : role === 'KETUA_URUSETIA' ? kuCnt : (kjCnt + kuCnt);
      const label = role === 'KETUA_JURI'
        ? (count ? 'Perlu Disahkan' : 'Semua Disahkan')
        : role === 'KETUA_URUSETIA'
          ? (count ? 'Sedia Cetak MC' : 'Semua Dicetak MC')
          : (count ? 'Tindakan Keputusan' : 'Keputusan Selesai');
      balloonBtn.className = count > 0
        ? 'relative px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-red-600/25 hover:bg-red-600/40 border border-red-400/75 text-white font-bold text-xs transition flex items-center gap-1.5 sm:gap-2 shadow-md shrink-0'
        : 'relative px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/45 text-emerald-200 font-bold text-xs transition flex items-center gap-1.5 sm:gap-2 shrink-0';
      balloonBtn.innerHTML = `
        <i data-lucide="bell-ring" class="w-4 h-4 ${count > 0 ? 'text-amber-300' : 'text-emerald-300'}"></i>
        <span class="hidden sm:inline">${label}</span>
        ${count > 0
          ? `<span class="balloon-badge">${count}</span>`
          : `<span class="px-1.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-200 font-mono-code text-[10px]">0</span>`}
      `;
    }
  }

  const chatRoot = document.getElementById('chatbot-widget-root');
  if (chatRoot) {
    chatRoot.classList.toggle('hidden', role !== 'AWAM');
    if (role !== 'AWAM' && ui.chatbotDrawerOpen) toggleChatbotDrawer(false);
  }

  const pill = document.getElementById('header-user-pill');
  if (pill) {
    pill.innerHTML = isLogged
      ? `<span class="w-2 h-2 rounded-full bg-emerald-400"></span>
         <div class="leading-tight">
           <div class="font-bold text-white text-[11px]">${esc(user.juri_gelaran ? `${user.juri_gelaran} · ${user.nama}` : user.nama)}</div>
           <div class="text-[10px] text-amber-300 font-mono-code">${esc(user.email)}</div>
         </div>
         <button onclick="switchSsoProfile('guest')" title="Log Keluar ke Portal Awam" class="ml-1.5 px-2 py-1 rounded bg-white/10 hover:bg-red-600/80 text-white text-[10px] font-bold transition">Log Keluar</button>`
      : `<i data-lucide="user" class="w-3.5 h-3.5 text-slate-400"></i>
         <span class="text-slate-300">Portal Awam</span>
         <button onclick="openSsoModal()" class="ml-1 text-amber-300 hover:underline font-semibold">Log Masuk Staf / Juri</button>`;
  }

  const mobUserBtn = document.getElementById('header-mobile-user-btn');
  if (mobUserBtn) {
    const shortRoleMap = {
      SUPER_ADMIN: 'Admin',
      KETUA_URUSETIA: 'K. Urusetia',
      KETUA_JURI: 'K. Juri',
      JURI: 'Juri',
      URUSETIA_VENUE: 'U. Venue',
      PUBLISITI: 'Publisiti',
      OPERATOR_LED: 'Op. LED',
      PESERTA_KETUA: 'Peserta',
      PESERTA_AHLI: 'Ahli'
    };
    const mobRoleLabel = shortRoleMap[role] || role.replace('_', ' ');
    mobUserBtn.innerHTML = isLogged
      ? `<span class="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></span>
         <span class="max-w-[64px] truncate text-white">${esc(mobRoleLabel)}</span>`
      : `<i data-lucide="log-in" class="w-3.5 h-3.5"></i>
         <span>Log Masuk</span>`;
  }

  renderMobileBottomNav(role);

  const nav = document.getElementById('main-nav');
  if (nav) {
    const items = getNavItemsForRole(role);
    const roleTag = role !== 'AWAM'
      ? `<span class="px-2.5 py-1 rounded-md bg-white/10 border border-amber-400/35 text-amber-300 text-[10px] font-mono-code font-bold uppercase mr-1 shrink-0">Ruang Khas: ${esc(role.replace('_', ' '))}</span>`
      : '';

    nav.innerHTML = roleTag + items.map(item => {
      const active = isNavItemActive(item.id) ? 'active' : '';
      const dot = item.liveBadge ? `<span class="live-dot ml-1"></span>` : '';
      const balloon = item.badgeCount > 0 ? `<span class="balloon-badge ml-1">${item.badgeCount}</span>` : '';
      return `
        <button onclick="navigate('${item.id}')" class="nav-pill ${active} px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5">
          <i data-lucide="${item.icon}" class="w-3.5 h-3.5"></i>
          <span>${esc(item.label)}</span>
          ${dot}${balloon}
        </button>`;
    }).join('');
  }

  const sel = document.getElementById('sso-role-switcher');
  if (sel) {
    sel.innerHTML = state.ssoProfiles
      .map(p => `<option value="${p.id}">${esc(p.label)}${p.status_aktif === false ? ' [DIGANTUNG]' : ''}</option>`)
      .join('');
    sel.value = ui.currentSsoId;
  }

  refreshIcons();
}

function toggleProtoBar(collapse) {
  ui.protoBarCollapsed = Boolean(collapse);
  document.getElementById('proto-switcher-bar')?.classList.toggle('hidden', ui.protoBarCollapsed);
  document.getElementById('proto-switcher-reopen')?.classList.toggle('hidden', !ui.protoBarCollapsed);
}

function getMobileBottomNavItems(role) {
  switch (role) {
    case 'PESERTA_KETUA':
    case 'PESERTA_AHLI': {
      const items = [
        { id: 'peserta_profil', label: 'Profil', icon: 'user-check', active: ui.currentPage === 'portal_peserta' && ui.pesertaPortalTab === 'profil', onClick: "navigate('peserta_profil')" }
      ];
      if (isPesertaFinalist(getCurrentLoggedPeserta())) {
        items.push({ id: 'peserta_slip', label: 'Slip QR', icon: 'qr-code', active: ui.currentPage === 'portal_peserta' && ui.pesertaPortalTab === 'slip', onClick: "navigate('peserta_slip')" });
      }
      items.push({ id: 'logout', label: 'Log Keluar', icon: 'log-out', active: false, onClick: "switchSsoProfile('guest')" });
      return items;
    }
    case 'JURI':
      return [
        { id: 'penjurian', label: 'Pemarkahan', icon: 'award', active: ui.currentPage === 'penjurian', onClick: "navigate('penjurian')" },
        { id: 'sso', label: 'Tukar Akaun', icon: 'shield-check', active: false, onClick: 'openSsoModal()' },
        { id: 'logout', label: 'Log Keluar', icon: 'log-out', active: false, onClick: "switchSsoProfile('guest')" }
      ];
    case 'KETUA_JURI':
      return [
        { id: 'penjurian_tindakan', label: 'Tindakan', icon: 'bell-ring', badge: getKetuaJuriPendingApprovalCount(), active: isNavItemActive('penjurian_tindakan'), onClick: "navigate('penjurian_tindakan')" },
        { id: 'penjurian_progress', label: 'Kemajuan', icon: 'bar-chart-3', active: isNavItemActive('penjurian_progress'), onClick: "navigate('penjurian_progress')" },
        { id: 'penjurian_nilai', label: 'Nilai Saya', icon: 'award', active: isNavItemActive('penjurian_nilai'), onClick: "navigate('penjurian_nilai')" },
        { id: 'logout', label: 'Keluar', icon: 'log-out', active: false, onClick: "switchSsoProfile('guest')" }
      ];
    case 'KETUA_URUSETIA':
      return [
        { id: 'ku_tindakan', label: 'Tindakan', icon: 'bell-ring', badge: getKetuaUrusetiaPendingMcCount(), active: isNavItemActive('ku_tindakan'), onClick: "navigate('ku_tindakan')" },
        { id: 'ku_stats', label: 'Statistik', icon: 'pie-chart', active: isNavItemActive('ku_stats'), onClick: "navigate('ku_stats')" },
        { id: 'ku_peserta', label: 'Peserta', icon: 'clipboard-list', active: isNavItemActive('ku_peserta'), onClick: "navigate('ku_peserta')" },
        { id: 'ku_keputusan', label: 'Keputusan', icon: 'trophy', active: isNavItemActive('ku_keputusan'), onClick: "navigate('ku_keputusan')" },
        { id: 'ku_emel', label: 'E-mel', icon: 'mail', badge: (state.emailLogs || []).filter(l => l.status === 'BARIS_GILIR').length, active: isNavItemActive('ku_emel'), onClick: "navigate('ku_emel')" }
      ];
    case 'URUSETIA_VENUE':
      return [
        { id: 'u_live', label: 'Live/LED', icon: 'video', active: ui.urusetiaTab === 'live', onClick: "ui.urusetiaTab='live'; renderChrome(); renderCurrentPage();" },
        { id: 'u_atur', label: 'Aturcara', icon: 'list-checks', active: ui.urusetiaTab === 'aturcara', onClick: "ui.urusetiaTab='aturcara'; renderChrome(); renderCurrentPage();" },
        { id: 'u_pemb', label: 'Pembentang', icon: 'users', active: ui.urusetiaTab === 'pembentang', onClick: "ui.urusetiaTab='pembentang'; renderChrome(); renderCurrentPage();" },
        { id: 'u_fin', label: 'Finalis', icon: 'badge-check', active: ui.urusetiaTab === 'finalis', onClick: "ui.urusetiaTab='finalis'; renderChrome(); renderCurrentPage();" },
        { id: 'u_hadir', label: 'Hadir', icon: 'clipboard-check', active: ui.urusetiaTab === 'kehadiran', onClick: "ui.urusetiaTab='kehadiran'; renderChrome(); renderCurrentPage();" }
      ];
    case 'PUBLISITI':
      return [
        { id: 'news_cms', label: 'CMS Berita', icon: 'pen-square', active: isNavItemActive('news_cms'), onClick: "navigate('news_cms')" },
        { id: 'news_portal', label: 'Berita Terbit', icon: 'newspaper', active: isNavItemActive('news_portal'), onClick: "navigate('news_portal')" },
        { id: 'logout', label: 'Log Keluar', icon: 'log-out', active: false, onClick: "switchSsoProfile('guest')" }
      ];
    case 'OPERATOR_LED':
      return [
        { id: 'led_console', label: 'Kawalan LED', icon: 'monitor', active: isNavItemActive('led_console'), onClick: "navigate('led_console')" },
        { id: 'open_led', label: 'Lancar LED', icon: 'tv', active: false, onClick: 'openLedMode()' },
        { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', active: isNavItemActive('dashboard'), onClick: "navigate('dashboard')" },
        { id: 'logout', label: 'Keluar', icon: 'log-out', active: false, onClick: "switchSsoProfile('guest')" }
      ];
    case 'SUPER_ADMIN':
      return [
        { id: 'admin_users', label: 'Staf/Juri', icon: 'users', active: isNavItemActive('admin_users'), onClick: "navigate('admin_users')" },
        { id: 'admin_venues', label: 'Venue', icon: 'building-2', active: isNavItemActive('admin_venues'), onClick: "navigate('admin_venues')" },
        { id: 'admin_urusetia', label: 'Daftar', icon: 'clipboard-list', active: isNavItemActive('admin_urusetia'), onClick: "navigate('admin_urusetia')" },
        { id: 'admin_moderasi', label: 'Keputusan', icon: 'trophy', badge: getKetuaJuriPendingApprovalCount() + getKetuaUrusetiaPendingMcCount(), active: isNavItemActive('admin_moderasi'), onClick: "navigate('admin_moderasi')" },
        { id: 'more', label: 'Lagi', icon: 'menu', active: isNavItemActive('admin_operasi') || isNavItemActive('admin_led') || isNavItemActive('admin_news') || isNavItemActive('admin_emel') || isNavItemActive('admin_edisi'), onClick: 'openMobileMoreMenu()' }
      ];
    default: // AWAM
      return [
        { id: 'utama', label: 'Utama', icon: 'home', active: isNavItemActive('utama'), onClick: "navigate('utama')" },
        { id: 'daftar', label: 'Daftar', icon: 'file-plus-2', active: isNavItemActive('daftar'), onClick: "navigate('daftar')" },
        { id: 'live', label: 'Live', icon: 'video', liveDot: true, active: isNavItemActive('live'), onClick: "navigate('live')" },
        { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', active: isNavItemActive('dashboard'), onClick: "navigate('dashboard')" },
        { id: 'more', label: 'Lagi', icon: 'menu', active: isNavItemActive('repositari') || isNavItemActive('news') || isNavItemActive('chatbot'), onClick: 'openMobileMoreMenu()' }
      ];
  }
}

function renderMobileBottomNav(role) {
  const el = document.getElementById('mobile-bottom-nav');
  if (!el) return;
  const items = getMobileBottomNavItems(role);
  const cols = items.length === 5 ? 'grid-cols-5' : items.length === 4 ? 'grid-cols-4' : items.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
  el.innerHTML = `
    <div class="grid ${cols} gap-1 max-w-lg mx-auto">
      ${items.map(it => `
        <button type="button" onclick="${it.onClick}" class="mobile-nav-btn ${it.active ? 'active' : ''}">
          <i data-lucide="${it.icon}" class="w-4 h-4"></i>
          <span class="truncate max-w-full px-0.5">${esc(it.label)}</span>
          ${it.liveDot ? `<span class="live-dot absolute top-1.5 right-3"></span>` : ''}
          ${it.badge > 0 ? `<span class="balloon-badge absolute top-0.5 right-2 !min-w-[16px] !h-[16px] !text-[9px]">${it.badge}</span>` : ''}
        </button>
      `).join('')}
    </div>`;
}

function openMobileMoreMenu() {
  const role = getPrimaryRole();
  const isAdmin = role === 'SUPER_ADMIN';
  const links = isAdmin
    ? [
        { label: 'Operasi Venue (V1–V6)', desc: 'YouTube Live, aturcara, pembentang & finalis hadir', icon: 'radio', action: "closeModal(); navigate('admin_operasi');" },
        { label: 'Kawalan & Banner LED Dewan Besar', desc: 'Muat naik banner majlis & atur susun atur LED', icon: 'monitor', action: "closeModal(); navigate('admin_led');" },
        { label: 'News & Publisiti', desc: 'Terbit, sunting berita & kawalan LED Ticker', icon: 'newspaper', action: "closeModal(); navigate('admin_news');" },
        { label: 'Pusat Notifikasi & Log E-mel Rasmi', desc: 'Kuota GAS, 15 pencetus automatik, pratonton HTML/Teks & pukal', icon: 'mail', action: "closeModal(); navigate('admin_emel');" },
        { label: 'Edisi, Data, Backup & Reset', desc: 'Export/Import JSON, Jana Tahun Baharu & Reset', icon: 'settings', action: "closeModal(); navigate('admin_edisi');" },
        { label: 'Mod LED Dewan Besar', desc: 'Lancar paparan skrin penuh dewan', icon: 'monitor', action: 'closeModal(); openLedMode();' },
        { label: 'Log Keluar ke Portal Awam', desc: 'Tamat sesi Super Admin', icon: 'log-out', action: "closeModal(); switchSsoProfile('guest');" }
      ]
    : [
        { label: 'Repositari Lintas Tahun', desc: 'Arkib kertas kerja & inovasi pendidikan', icon: 'library', action: "closeModal(); navigate('repositari');" },
        { label: 'News Harian Kolokium', desc: 'Berita rasmi & pengumuman Unit Publisiti', icon: 'newspaper', action: "closeModal(); navigate('news');" },
        { label: 'ChatBot Kolokium (Gemini AI)', desc: 'Soal jawab Kertas Konsep & hubungi pegawai', icon: 'bot', action: "closeModal(); navigate('chatbot');" },
        { label: 'Daftar Kehadiran Finalis', desc: 'Lapor diri hari kejadian Pusingan Akhir', icon: 'badge-check', action: "closeModal(); ui.daftarTab='finalis'; navigate('daftar');" },
        { label: 'Semak & Muat Turun e-Sijil Kehadiran', desc: 'Jana e-Sijil kehadiran A4 PDF mengikut e-mel', icon: 'award', action: "closeModal(); ui.daftarTab='esijil'; navigate('daftar');" },
        { label: 'Log Masuk Google SSO', desc: 'Peserta, Juri, Urusetia, Publisiti & Admin', icon: 'shield-check', action: 'openSsoModal();' }
      ];

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white px-5 py-4 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Menu Pantas Mobile</div>
        <h3 class="font-heading font-extrabold text-base">${isAdmin ? 'Modul Tambahan Super Admin' : 'Menu Portal Awam &amp; SSO'}</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white">✕</button>
    </div>
    <div class="p-4 space-y-2">
      ${links.map(l => `
        <button type="button" onclick="${l.action}" class="w-full p-3.5 rounded-xl bg-[#F8F7F4] hover:bg-amber-50 border border-[#E5E2DA] flex items-center gap-3 text-left transition">
          <div class="w-10 h-10 rounded-xl bg-[#111318] text-amber-300 flex items-center justify-center shrink-0">
            <i data-lucide="${l.icon}" class="w-4 h-4"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="font-heading font-bold text-sm text-[#111318]">${l.label}</div>
            <div class="text-xs text-slate-500">${l.desc}</div>
          </div>
          <span class="text-[#A16207] font-extrabold">→</span>
        </button>
      `).join('')}
    </div>
  `, 'max-w-md');
}

function isNavItemActive(itemId) {
  if (itemId === 'peserta_profil') return ui.currentPage === 'portal_peserta' && ui.pesertaPortalTab === 'profil';
  if (itemId === 'peserta_slip') return ui.currentPage === 'portal_peserta' && ui.pesertaPortalTab === 'slip';
  if (itemId === 'penjurian_tindakan') return ui.currentPage === 'penjurian' && ui.juriTab === 'tindakan';
  if (itemId === 'penjurian_progress') return ui.currentPage === 'penjurian' && ui.juriTab === 'progress';
  if (itemId === 'penjurian_nilai') return ui.currentPage === 'penjurian' && ui.juriTab === 'nilai';
  if (itemId === 'ku_tindakan') return ui.currentPage === 'ketua_urusetia' && ui.kuTab === 'tindakan';
  if (itemId === 'ku_stats') return ui.currentPage === 'ketua_urusetia' && ui.kuTab === 'stats';
  if (itemId === 'ku_peserta') return ui.currentPage === 'ketua_urusetia' && ui.kuTab === 'peserta';
  if (itemId === 'ku_keputusan') return ui.currentPage === 'ketua_urusetia' && ui.kuTab === 'keputusan';
  if (itemId === 'ku_emel') return ui.currentPage === 'ketua_urusetia' && ui.kuTab === 'emel';
  if (itemId === 'news_cms') return ui.currentPage === 'news' && ui.newsTab === 'cms';
  if (itemId === 'news_portal') return ui.currentPage === 'news' && ui.newsTab === 'portal';
  if (itemId === 'admin_users') return ui.currentPage === 'admin' && ui.adminPanelTab === 'users';
  if (itemId === 'admin_venues') return ui.currentPage === 'admin' && ui.adminPanelTab === 'venues';
  if (itemId === 'admin_operasi') return ui.currentPage === 'admin' && ui.adminPanelTab === 'operasi';
  if (itemId === 'admin_led') return ui.currentPage === 'admin' && ui.adminPanelTab === 'led';
  if (itemId === 'admin_urusetia') return ui.currentPage === 'admin' && ui.adminPanelTab === 'urusetia';
  if (itemId === 'admin_moderasi') return ui.currentPage === 'admin' && ui.adminPanelTab === 'moderasi';
  if (itemId === 'admin_news') return ui.currentPage === 'admin' && ui.adminPanelTab === 'news';
  if (itemId === 'admin_emel') return ui.currentPage === 'admin' && ui.adminPanelTab === 'emel';
  if (itemId === 'admin_edisi') return ui.currentPage === 'admin' && ui.adminPanelTab === 'edisi';
  return ui.currentPage === itemId;
}

function openRoleActionDashboard() {
  const role = getPrimaryRole();
  if (role === 'KETUA_JURI') navigate('penjurian_tindakan');
  else if (role === 'KETUA_URUSETIA') navigate('ku_tindakan');
  else if (role === 'SUPER_ADMIN') {
    ui.adminModerasiSubTab = getKetuaJuriPendingApprovalCount() > 0 ? 'tindakan' : 'mc';
    navigate('admin_moderasi');
  }
}

function navigate(pageId) {
  const role = getPrimaryRole();

  // Klik logo di header -> pergi ke halaman utama peranan masing-masing
  if (pageId === 'utama' && role !== 'AWAM') {
    pageId = getRoleHome(role);
  }

  if (pageId === 'peserta_profil') {
    ui.currentPage = 'portal_peserta';
    ui.pesertaPortalTab = 'profil';
  } else if (pageId === 'peserta_slip') {
    ui.currentPage = 'portal_peserta';
    ui.pesertaPortalTab = 'slip';
  } else if (pageId === 'penjurian_tindakan') {
    ui.currentPage = 'penjurian';
    ui.juriTab = 'tindakan';
  } else if (pageId === 'penjurian_progress') {
    ui.currentPage = 'penjurian';
    ui.juriTab = 'progress';
  } else if (pageId === 'penjurian_nilai') {
    ui.currentPage = 'penjurian';
    ui.juriTab = 'nilai';
  } else if (pageId.startsWith('ku_')) {
    ui.currentPage = 'ketua_urusetia';
    ui.kuTab = pageId.replace('ku_', '');
  } else if (pageId === 'news_cms') {
    ui.currentPage = 'news';
    ui.newsTab = 'cms';
  } else if (pageId === 'news_portal') {
    ui.currentPage = 'news';
    ui.newsTab = 'portal';
  } else if (pageId.startsWith('admin_')) {
    ui.currentPage = 'admin';
    ui.adminPanelTab = pageId.replace('admin_', '');
  } else {
    ui.currentPage = pageId;
  }

  renderChrome();
  renderCurrentPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchSsoProfile(profileId) {
  ui.currentSsoId = profileId;
  const user = getSsoUser();
  const role = getPrimaryRole();

  // Auto-arahkan terus ke ruang kerja khusus peranan (tiada menu serabut!)
  if (role === 'JURI') {
    ui.currentPage = 'penjurian';
    ui.juriTab = 'nilai';
    if (!isUserFinalistJudge(user)) {
      ui.juriPusingan = 'AWAL';
    } else if (user.assignedPusingan && user.assignedPusingan.length === 1) {
      ui.juriPusingan = user.assignedPusingan[0];
    }
  } else if (role === 'KETUA_JURI') {
    ui.currentPage = 'penjurian';
    ui.juriTab = getKetuaJuriPendingApprovalCount() > 0 ? 'tindakan' : 'progress';
  } else if (role === 'KETUA_URUSETIA') {
    ui.currentPage = 'ketua_urusetia';
    ui.kuTab = getKetuaUrusetiaPendingMcCount() > 0 ? 'tindakan' : 'stats';
  } else if (role === 'URUSETIA_VENUE') {
    ui.currentPage = 'urusetia';
    ui.urusetiaTab = 'live';
    if (user.assignedVenues && user.assignedVenues.length) {
      ui.urusetiaSelectedVenueId = user.assignedVenues[0];
    }
  } else if (role === 'PUBLISITI') {
    ui.currentPage = 'news';
    ui.newsTab = 'cms';
  } else if (role === 'OPERATOR_LED') {
    ui.currentPage = 'led_console';
  } else if (role === 'PESERTA_KETUA' || role === 'PESERTA_AHLI') {
    ui.currentPage = 'portal_peserta';
    ui.pesertaPortalTab = 'profil';
  } else if (role === 'SUPER_ADMIN') {
    ui.currentPage = 'admin';
    ui.adminPanelTab = 'users';
    ui.newsTab = 'cms';
  } else {
    ui.currentPage = 'utama';
    ui.newsTab = 'portal';
  }

  renderChrome();
  renderCurrentPage();
  showToast(
    user.email
      ? `Log masuk SSO: ${user.juri_gelaran ? user.juri_gelaran + ' · ' : ''}${user.nama} — Paparan khas peranan diaktifkan.`
      : 'Kembali ke Portal Awam (tanpa sesi SSO).'
  );
}

function renderCurrentPage() {
  const root = document.getElementById('app-view');
  if (!root) return;

  switch (ui.currentPage) {
    case 'utama': root.innerHTML = renderUtama(); break;
    case 'daftar': ensureKpmDirectoryLoaded(); root.innerHTML = renderDaftar(); break;
    case 'portal_peserta': ensureKpmDirectoryLoaded(); root.innerHTML = renderPortalPeserta(); break;
    case 'penjurian': root.innerHTML = renderPenjurian(); break;
    case 'live': root.innerHTML = renderLiveKolokium(); break;
    case 'dashboard': root.innerHTML = renderLiveDashboard(); break;
    case 'urusetia': root.innerHTML = renderUrusetiaWorkspace(); break;
    case 'led_console': root.innerHTML = renderOperatorLedConsole(); break;
    case 'ketua_urusetia': root.innerHTML = renderKetuaUrusetiaWorkspace(); break;
    case 'repositari': root.innerHTML = renderRepositari(); break;
    case 'news': root.innerHTML = renderNews(); break;
    case 'chatbot': root.innerHTML = renderChatbotPage(); renderChatMessages(); break;
    case 'admin': root.innerHTML = renderSuperAdmin(); break;
    default: root.innerHTML = renderUtama();
  }

  if (ui.ledModeOpen) renderLedOverlay();
  if (ui.currentPage === 'utama') updateHomeCountdownClock();
  refreshIcons();
}

// ==========================================================================
// HALAMAN UTAMA (PORTAL AWAM — BERIDENTITI NEGERI PERAK)
// ==========================================================================
function getActivePublicPeserta() {
  return state.peserta.filter(p => p.status_semakan !== 'DIBATALKAN' && p.status_semakan !== 'TARIK_DIRI');
}

function getHomeCountdownTargetInfo() {
  const ed = state.edisiAktif || {};
  const mode = ed.countdown_sasaran || 'HARI_KOLOKIUM';
  if (mode === 'TUTUP_DAFTAR') {
    return {
      mode,
      title: ed.countdown_label_khusus || 'Baki Masa Tutup Pendaftaran Peserta',
      dateLabel: ed.tarikh_tutup_daftar || `31 Julai ${ed.tahun || 2027}`,
      iso: ed.tarikh_tutup_iso || `${ed.tahun || 2027}-07-31T23:59`
    };
  }
  if (mode === 'HARI_AKHIR') {
    return {
      mode,
      title: ed.countdown_label_khusus || 'Kiraan Detik Hari Pusingan Akhir & Penutupan',
      dateLabel: ed.tarikh_hari_akhir || `13 Ogos ${ed.tahun || 2027}`,
      iso: ed.tarikh_hari_akhir_iso || `${ed.tahun || 2027}-08-13T08:30`
    };
  }
  return {
    mode: 'HARI_KOLOKIUM',
    title: ed.countdown_label_khusus || `Kiraan Detik Hari Pembukaan ${ed.nama_program || 'Kolokium'}`,
    dateLabel: ed.tarikh || `12 – 13 Ogos ${ed.tahun || 2027}`,
    iso: ed.tarikh_mula_iso || `${ed.tahun || 2027}-08-12T08:30`
  };
}

function computeCountdownParts(isoStr) {
  const targetMs = new Date(isoStr).getTime();
  if (Number.isNaN(targetMs)) {
    return { reached: false, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { reached: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return { reached: false, days, hours, mins, secs };
}

function updateHomeCountdownClock() {
  const dEl = document.getElementById('home-cd-days');
  if (!dEl) return;
  const target = getHomeCountdownTargetInfo();
  const c = computeCountdownParts(target.iso);
  const pad = n => String(n).padStart(2, '0');
  dEl.textContent = String(c.days);
  const hEl = document.getElementById('home-cd-hours');
  const mEl = document.getElementById('home-cd-mins');
  const sEl = document.getElementById('home-cd-secs');
  const stEl = document.getElementById('home-cd-status');
  if (hEl) hEl.textContent = pad(c.hours);
  if (mEl) mEl.textContent = pad(c.mins);
  if (sEl) sEl.textContent = pad(c.secs);
  if (stEl) {
    stEl.textContent = c.reached ? '● TARIKH SASARAN SEDANG BERLANGSUNG / DICAPAI' : `● SASARAN: ${target.dateLabel}`;
  }
}

function toggleHomeMarquee() {
  ui.homeMarqueePaused = !ui.homeMarqueePaused;
  const track = document.getElementById('home-marquee-track');
  const btn = document.getElementById('btn-toggle-marquee');
  if (track) track.classList.toggle('marquee-paused', ui.homeMarqueePaused);
  if (btn) btn.innerHTML = ui.homeMarqueePaused ? '▶ Sambung Gerak' : '⏸ Jeda Marquee';
}

function selectHomeCategoryCard(katId) {
  ui.homePesertaKat = katId;
  ui.homeShowcaseTab = 'peserta';
  ui.homePesertaShowAll = true;
  renderCurrentPage();
  setTimeout(() => {
    document.getElementById('home-showcase-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
}

function getFilteredHomePeserta() {
  const list = getActivePublicPeserta();
  const q = (ui.homePesertaQuery || '').trim().toLowerCase();
  return list.filter(p => {
    if (ui.homePesertaKat !== 'ALL' && p.kategori_id !== ui.homePesertaKat) return false;
    if (q) {
      const hay = `${p.peserta_id} ${p.tajuk} ${p.nama_ketua} ${(p.ahli || []).join(' ')} ${p.organisasi} ${p.daerah || ''} ${p.negeri || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderHomePesertaListHtml() {
  const allItems = getFilteredHomePeserta();
  if (!allItems.length) {
    return `<div class="p-8 text-center text-xs text-slate-500">Tiada penyertaan berdaftar yang sepadan dengan carian atau penapis kategori ini.</div>`;
  }
  const hasActiveFilter = Boolean((ui.homePesertaQuery || '').trim()) || ui.homePesertaKat !== 'ALL';
  const showAll = ui.homePesertaShowAll || hasActiveFilter || allItems.length <= 6;
  const visibleItems = showAll ? allItems : allItems.slice(0, 6);

  const rowsHtml = visibleItems.map((p, idx) => {
    const kat = getKategori(p.kategori_id);
    const vAwal = getVenue(p.venue_awal_id);
    const isFin = isPesertaFinalist(p);
    const ahliCount = (p.ahli_detail?.length ? p.ahli_detail : (p.ahli || [])).length;
    return `
      <div role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="openPublicPesertaModal('${p.peserta_id}')" class="p-4 hover:bg-amber-50/50 transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-start gap-3.5 min-w-0 flex-1">
          ${getAvatarHtml(p, 'w-12 h-12')}
          <div class="min-w-0 flex-1 space-y-1">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">#${idx + 1} · ${esc(p.peserta_id)}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300">${esc(kat?.nama || p.kategori_id)}</span>
              ${vAwal ? `<span class="text-[10px] font-mono-code font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${esc(vAwal.kod)}</span>` : ''}
              ${isFin ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-400 text-[#111318]">★ FINALIS</span>` : ''}
            </div>
            <h4 class="font-heading font-bold text-sm text-[#111318] leading-snug">${esc(p.tajuk)}</h4>
            <div class="text-xs text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span class="font-semibold">${esc(p.nama_ketua)}${ahliCount ? ` <span class="text-slate-500 font-normal">(+${ahliCount} ahli)</span>` : ''}</span>
              <span class="text-slate-300">•</span>
              <span class="text-[#A16207] font-semibold">${esc(p.organisasi)}</span>
              ${(p.daerah || p.negeri) ? `<span class="text-[11px] text-slate-500">(${esc([p.daerah, p.negeri].filter(Boolean).join(', '))})</span>` : ''}
            </div>
          </div>
        </div>
        <button type="button" onclick="event.stopPropagation(); openPublicPesertaModal('${p.peserta_id}');" class="px-3.5 py-2 rounded-xl bg-[#F8F7F4] hover:bg-[#111318] text-[#111318] hover:text-amber-300 border border-[#E5E2DA] text-xs font-extrabold whitespace-nowrap transition shrink-0">
          Lihat Sinopsis →
        </button>
      </div>`;
  }).join('');

  const toggleBar = !hasActiveFilter && allItems.length > 6
    ? `<div class="p-3.5 bg-[#F8F7F4] text-center">
         <button type="button" onclick="ui.homePesertaShowAll=!ui.homePesertaShowAll; updateHomePesertaListDom();" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
           ${showAll ? '↑ Ringkaskan kepada 6 Peserta Terawal' : `↓ Lihat Semua ${allItems.length} Peserta Berdaftar (+${allItems.length - 6} lagi)`}
         </button>
       </div>`
    : '';

  return rowsHtml + toggleBar;
}

function updateHomePesertaListDom() {
  const host = document.getElementById('home-peserta-list');
  const countBadge = document.getElementById('home-peserta-filtered-count');
  if (host) host.innerHTML = renderHomePesertaListHtml();
  if (countBadge) countBadge.textContent = `${getFilteredHomePeserta().length} Dipaparkan`;
}

function openPublicPesertaModal(pesertaId) {
  const p = getPeserta(pesertaId);
  if (!p) return;
  const kat = getKategori(p.kategori_id);
  const vAwal = getVenue(p.venue_awal_id);
  const isFin = isPesertaFinalist(p);
  const ahliNames = (p.ahli_detail?.length ? p.ahli_detail.map(a => a.nama) : (p.ahli || [])).filter(Boolean);

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-start justify-between gap-3">
      <div class="flex items-center gap-3.5 min-w-0">
        ${getAvatarHtml(p, 'w-14 h-14')}
        <div class="min-w-0 space-y-1">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-mono-code text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-amber-400 text-[#111318]">${esc(p.peserta_id)}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-white/15 text-amber-200">${esc(kat?.nama || '')}</span>
            ${isFin ? `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500 text-white">★ FINALIS RASMI</span>` : ''}
          </div>
          <h3 class="font-heading font-extrabold text-base leading-snug">${esc(p.tajuk)}</h3>
        </div>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white shrink-0">✕</button>
    </div>
    <div class="p-5 space-y-4 text-xs">
      <!-- Galeri Potret Ketua & Semua Ahli Pasukan -->
      <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-2.5">
        <div class="flex items-center justify-between gap-2">
          <div class="text-[10px] font-bold uppercase text-[#A16207]">Barisan Pembentang &amp; Ahli Pasukan (${1 + ahliNames.length} Orang)</div>
          <span class="text-[10px] font-semibold text-slate-500">${ahliNames.length ? 'Penyertaan Berkumpulan' : 'Penyertaan Individu'}</span>
        </div>
        ${renderTeamMembersGalleryHtml(p)}
      </div>

      <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-1">
        <div class="text-[10px] font-bold uppercase text-[#A16207]">Organisasi &amp; Lokasi</div>
        <div class="font-bold text-[#111318]">${esc(p.organisasi)}</div>
        <div class="text-[11px] text-slate-600">${esc([p.daerah, p.negeri].filter(Boolean).join(', ') || 'Malaysia')}</div>
      </div>
      <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-300 space-y-1">
        <div class="text-[10px] font-bold uppercase text-amber-950">Sinopsis Ringkas</div>
        <div class="text-slate-800 leading-relaxed">${esc(p.butiran_led || p.abstrak || 'Tiada sinopsis ringkas.')}</div>
      </div>
      ${p.abstrak && p.abstrak !== p.butiran_led ? `
        <div class="space-y-1">
          <div class="text-[11px] font-bold uppercase text-slate-500">Abstrak Penuh</div>
          <p class="text-slate-700 leading-relaxed">${esc(p.abstrak)}</p>
        </div>
      ` : ''}
      <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
        <span>Venue Pusingan Awal: <strong class="text-[#111318]">${esc(vAwal?.nama || p.venue_awal_id || 'Akan Ditetapkan')}</strong>${p.masa_slot ? ` (${esc(p.masa_slot)})` : ''}</span>
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">Tutup</button>
      </div>
    </div>
  `);
}

function openOfficialDocPreview(docId) {
  const doc = (state.dokumenRasmi || []).find(d => d.doc_id === docId);
  if (!doc) return;
  doc.muat_turun = Number(doc.muat_turun || 0) + 1;
  saveStateToStorage();
  renderCurrentPage();
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">${esc(doc.kategori)} · ${esc(doc.kemaskini)}</div>
        <h3 class="font-heading font-extrabold text-base">${esc(doc.tajuk)}</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white">✕</button>
    </div>
    <div class="p-5 space-y-4 text-xs">
      <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code font-bold text-[11px]">${esc(doc.format)}</span>
          <span class="text-slate-500 font-mono-code">Jumlah muat turun: <strong>${doc.muat_turun}</strong></span>
        </div>
        <p class="text-slate-700 leading-relaxed">${esc(doc.penerangan)}</p>
        <div class="text-[11px] text-slate-500 font-mono-code break-all">Pautan Dokumen: ${esc(doc.url || '(Templat Prototaip)')}</div>
      </div>
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 font-semibold">
        ✔ Simulasi muat turun direkodkan. Dalam versi produksi Google Workspace, butang ini akan terus membuka / memuat turun fail rasmi daripada Google Drive SSTP JPN Perak.
      </div>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Tutup</button>
        <button type="button" onclick="showToast('⬇ Memuat turun ${escJsAttr(doc.tajuk)} (${escJsAttr(doc.format)})...'); closeModal();" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
          ⬇ Sahkan Muat Turun Fail
        </button>
      </div>
    </div>
  `);
}

function renderUtama() {
  const ed = state.edisiAktif;
  const v6 = state.venues.find(v => v.isDewanBesar) || state.venues[0];
  const p6 = v6 && v6.peserta_semasa_id ? getPeserta(v6.peserta_semasa_id) : null;
  const liveCount = state.venues.filter(v => v.status_venue === 'LIVE').length;
  const totalViewers = state.venues.reduce((s, v) => s + (v.penonton || 0), 0);

  // 1. Breaking News Strip (Cadangan #5)
  const tickerNews = state.news.filter(n => n.papar_ticker_led);
  const breakingList = tickerNews.length ? tickerNews : state.news.slice(0, 3);

  // 2. Statistik Penyertaan Aktif (Keseluruhan & Mengikut Kategori)
  const activePeserta = getActivePublicPeserta();
  const totalActive = activePeserta.length;
  const uniqueOrgs = new Set(activePeserta.map(p => (p.organisasi || '').trim().toUpperCase()).filter(Boolean)).size;
  const uniqueNegeriMap = {};
  const uniqueDaerahMap = {};
  activePeserta.forEach(p => {
    const neg = (p.negeri || 'PERAK').trim().toUpperCase();
    const dae = (p.daerah || 'LAIN-LAIN').trim().toUpperCase();
    uniqueNegeriMap[neg] = (uniqueNegeriMap[neg] || 0) + 1;
    uniqueDaerahMap[dae] = (uniqueDaerahMap[dae] || 0) + 1;
  });
  const negeriSorted = Object.entries(uniqueNegeriMap).sort((a, b) => b[1] - a[1]);
  const daerahSorted = Object.entries(uniqueDaerahMap).sort((a, b) => b[1] - a[1]);

  // 3. Countdown & Garis Masa 4 Fasa (Cadangan #1)
  const cdTarget = getHomeCountdownTargetInfo();
  const cdInit = computeCountdownParts(cdTarget.iso);
  const pad2 = n => String(n).padStart(2, '0');
  const timeline = Array.isArray(ed.garis_masa) && ed.garis_masa.length ? ed.garis_masa : INITIAL_STATE.edisiAktif.garis_masa;
  const currentPhaseIdx = Math.max(0, timeline.findIndex(item => item.id === ed.fasa_semasa));

  // 4. Papan Rasmi Finalis (Diselaraskan Pengesahan Ketua Juri — Cadangan #3)
  const activeKatsWithEntries = state.kategori.filter(k => activePeserta.some(p => p.kategori_id === k.kategori_id));

  // 5. Marquee Cards (Duplicate list for seamless infinite CSS scroll)
  const marqueeCardHtml = (p) => {
    const kat = getKategori(p.kategori_id);
    const ahliCount = (p.ahli_detail?.length ? p.ahli_detail : (p.ahli || [])).length;
    return `
      <div role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="openPublicPesertaModal('${p.peserta_id}')" class="w-[310px] sm:w-[345px] shrink-0 rounded-2xl bg-white border border-[#E5E2DA] hover:border-amber-400 shadow-sm hover:shadow-md p-4 cursor-pointer transition flex flex-col justify-between gap-3">
        <div class="space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2 py-0.5 rounded-md bg-[#111318] text-amber-300 font-mono-code text-[10px] font-extrabold">${esc(kat?.nama || p.kategori_id)}</span>
            <span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(p.peserta_id)}</span>
          </div>
          <h4 class="font-heading font-bold text-xs sm:text-sm text-[#111318] leading-snug line-clamp-2">${esc(p.tajuk)}</h4>
        </div>
        <div class="pt-2.5 border-t border-slate-100 flex items-center gap-2.5">
          ${getAvatarHtml(p, 'w-9 h-9')}
          <div class="min-w-0">
            <div class="text-xs font-bold text-[#111318] truncate">${esc(p.nama_ketua)}${ahliCount ? ` (+${ahliCount})` : ''}</div>
            <div class="text-[11px] text-[#A16207] font-semibold truncate">${esc(p.organisasi)}</div>
            <div class="text-[10px] text-slate-500 truncate">${esc([p.daerah, p.negeri].filter(Boolean).join(', ') || 'Malaysia')}</div>
          </div>
        </div>
      </div>`;
  };

  return `
  <div class="space-y-8 view-enter">
    <!-- 0. JALUR PENGUMUMAN TERKINI (BREAKING NEWS STRIP · UNIT PUBLISITI) -->
    ${breakingList.length ? `
      <div class="rounded-xl bg-[#111318] text-white border border-amber-400/40 overflow-hidden shadow-md flex items-center">
        <div class="px-3.5 py-2.5 bg-amber-400 text-[#111318] font-heading font-extrabold text-[11px] uppercase tracking-wider shrink-0 flex items-center gap-1.5 z-10">
          <span class="live-dot"></span>
          <span>Terkini</span>
        </div>
        <div class="flex-1 overflow-hidden py-2">
          <div class="ticker-track items-center gap-8 text-xs">
            ${[...breakingList, ...breakingList].map(n => `
              <button type="button" onclick="openNewsModal('${n.news_id}')" class="inline-flex items-center gap-2 hover:text-amber-300 transition whitespace-nowrap">
                <span class="px-1.5 py-0.5 rounded bg-white/10 text-amber-300 font-mono-code text-[10px] font-bold">${esc(n.kategori)}</span>
                <span class="font-semibold">${esc(n.tajuk)}</span>
                <span class="text-amber-400/60 mx-2">✦</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    ` : ''}

    <!-- 1. HERO BANNER WARISAN PERAK -->
    <section class="kalumpang-pattern-dark text-white rounded-2xl overflow-hidden shadow-xl border border-amber-400/30 relative">
      <div class="perak-tristripe"></div>
      <div class="p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-5">
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-bold">
            ${KALUMPANG_SVG(18, '#FACC15')}
            <span>EDISI RASMI ${esc(ed.tahun)} · NEGERI PERAK DARUL RIDZUAN</span>
          </div>

          <div class="space-y-2">
            <h2 class="text-2xl sm:text-4xl font-extrabold leading-tight text-white">
              ${esc(ed.nama_program)}
            </h2>
            <div class="space-y-1 border-l-2 border-amber-400 pl-3.5 py-0.5">
              <p class="text-sm sm:text-base font-bold text-amber-300 leading-snug">${esc(ed.anjuran)}</p>
              <p class="text-xs sm:text-sm font-medium text-slate-200 leading-snug">${esc(ed.dikuasakan_oleh)}</p>
            </div>
          </div>

          <p class="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            "${esc(ed.tema)}" — Pusat maklumat rasmi pendaftaran peserta, siaran langsung YouTube Live 6 venue, papan pemuka pembentangan, berita publisiti dan repositori pendidikan.
          </p>

          <div class="flex flex-wrap gap-3 pt-1">
            <button onclick="navigate('live')" class="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-sm shadow-lg shadow-amber-500/20 transition flex items-center gap-2">
              <span class="live-dot"></span>
              <span>Tonton Live Kolokium (${liveCount} Venue)</span>
            </button>
            <button onclick="navigate('dashboard')" class="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm transition flex items-center gap-2">
              <i data-lucide="layout-dashboard" class="w-4 h-4 text-amber-300"></i>
              <span>Live Dashboard &amp; Aturcara</span>
            </button>
            <button onclick="navigate('daftar')" class="px-5 py-3 rounded-xl bg-white hover:bg-amber-50 text-[#111318] font-bold text-sm transition flex items-center gap-2">
              <i data-lucide="file-plus-2" class="w-4 h-4 text-amber-700"></i>
              <span>Daftar Peserta</span>
            </button>
            <button onclick="ui.daftarTab='finalis'; navigate('daftar');" class="px-5 py-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/50 font-bold text-sm transition flex items-center gap-2">
              <i data-lucide="badge-check" class="w-4 h-4 text-emerald-300"></i>
              <span>Kehadiran Finalis</span>
            </button>
          </div>
        </div>

        <!-- KAD SOROTAN DEWAN BESAR DI HERO (DENGAN GAMBAR PEMBENTANG) -->
        <div class="lg:col-span-5">
          <div class="rounded-2xl bg-[#131722]/90 border border-amber-400/40 p-5 shadow-2xl relative overflow-hidden">
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                ${KALUMPANG_SVG(16, '#FACC15')}
                <span>Sedang Berlangsung · Dewan Besar</span>
              </span>
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/50 text-red-300 text-[11px] font-bold">
                <span class="live-dot"></span> ${esc((v6?.status_pembentangan || 'REHAT').replace('_', ' '))}
              </span>
            </div>

            <div class="flex items-start gap-3.5 mb-4">
              ${p6 ? getAvatarHtml(p6, 'w-14 h-14') : ''}
              <div class="min-w-0">
                <div class="text-[11px] text-amber-300 font-mono-code font-bold">${esc(v6?.kod || 'VENUE')} · ${esc(v6?.kategori_nama || 'Kolokium')}</div>
                <h3 class="font-heading font-bold text-sm sm:text-base text-white leading-snug mt-0.5">
                  ${p6 ? esc(p6.tajuk) : 'Sesi Rehat / Persediaan Pembentang'}
                </h3>
                <p class="text-xs text-slate-300 mt-1">
                  ${p6 ? `${esc(p6.nama_ketua)} · <span class="text-amber-200/90">${esc(p6.organisasi)}</span>` : 'Sila rujuk Live Dashboard.'}
                </p>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
              <div class="bg-white/5 rounded-lg p-2">
                <div class="font-mono-code text-lg font-bold text-amber-300">${state.venues.length}</div>
                <div class="text-[10px] text-slate-400 uppercase">Venue Live</div>
              </div>
              <div class="bg-white/5 rounded-lg p-2">
                <div class="font-mono-code text-lg font-bold text-white">${totalActive}</div>
                <div class="text-[10px] text-slate-400 uppercase">Penyertaan</div>
              </div>
              <div class="bg-white/5 rounded-lg p-2">
                <div class="font-mono-code text-lg font-bold text-emerald-300">${totalViewers}</div>
                <div class="text-[10px] text-slate-400 uppercase">Kehadiran Live</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. KIRAAN DETIK (COUNTDOWN) & GARIS MASA 4 FASA PROGRAM (BOLEH DIKEMASKINI SUPER ADMIN) -->
    <section class="academic-card overflow-hidden border border-[#E5E2DA]">
      <div class="grid lg:grid-cols-12">
        <!-- Panel Kiri: Countdown Masa Nyata -->
        <div class="lg:col-span-5 kalumpang-pattern-dark text-white p-5 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r border-amber-400/25">
          <div class="space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Kiraan Detik Rasmi · Edisi ${esc(ed.tahun)}</span>
              <span class="px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold">
                ${ed.status_pendaftaran === 'BUKA' ? 'Pendaftaran Dibuka' : 'Status Aktif'}
              </span>
            </div>
            <h3 class="font-heading font-extrabold text-base sm:text-lg leading-snug">${esc(cdTarget.title)}</h3>
            <div id="home-cd-status" class="text-[11px] font-mono-code text-amber-200/90">
              ${cdInit.reached ? '● TARIKH SASARAN SEDANG BERLANGSUNG / DICAPAI' : `● SASARAN: ${esc(cdTarget.dateLabel)}`}
            </div>
          </div>

          <div class="grid grid-cols-4 gap-2 text-center">
            <div class="rounded-xl bg-white/10 border border-amber-400/35 py-3 px-2">
              <div id="home-cd-days" class="font-mono-code text-2xl sm:text-3xl font-extrabold text-amber-300 leading-none">${cdInit.days}</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-300 mt-1 font-bold">Hari</div>
            </div>
            <div class="rounded-xl bg-white/10 border border-white/15 py-3 px-2">
              <div id="home-cd-hours" class="font-mono-code text-2xl sm:text-3xl font-extrabold text-white leading-none">${pad2(cdInit.hours)}</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-300 mt-1 font-bold">Jam</div>
            </div>
            <div class="rounded-xl bg-white/10 border border-white/15 py-3 px-2">
              <div id="home-cd-mins" class="font-mono-code text-2xl sm:text-3xl font-extrabold text-white leading-none">${pad2(cdInit.mins)}</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-300 mt-1 font-bold">Minit</div>
            </div>
            <div class="rounded-xl bg-white/10 border border-white/15 py-3 px-2">
              <div id="home-cd-secs" class="font-mono-code text-2xl sm:text-3xl font-extrabold text-emerald-300 leading-none">${pad2(cdInit.secs)}</div>
              <div class="text-[10px] uppercase tracking-wider text-slate-300 mt-1 font-bold">Saat</div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300 pt-1 border-t border-white/10">
            <span>📍 ${esc(ed.lokasi_utama)}</span>
            <button type="button" onclick="navigate('daftar')" class="text-amber-300 hover:underline font-extrabold">Daftar Sekarang →</button>
          </div>
        </div>

        <!-- Panel Kanan: Garis Masa 4 Fasa Program -->
        <div class="lg:col-span-7 p-5 sm:p-6 bg-white space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="text-[10px] font-bold uppercase tracking-widest text-[#A16207]">Garis Masa &amp; Kemajuan Fasa Program</span>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Takwim Pelaksanaan ${esc(ed.nama_program)} (${esc(ed.tahun)})</h3>
            </div>
            <span class="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 font-extrabold border border-amber-300">
              Fasa ${currentPhaseIdx + 1} / ${timeline.length}
            </span>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            ${timeline.map((step, idx) => {
              const isDone = idx < currentPhaseIdx;
              const isCurrent = idx === currentPhaseIdx;
              return `
                <div class="p-3.5 rounded-xl border-2 transition ${isCurrent ? 'border-[#111318] bg-amber-50/75 shadow-sm' : isDone ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-[#F8F7F4]'}">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded-full ${isCurrent ? 'bg-[#111318] text-amber-300' : isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}">
                      ${isCurrent ? '● FASA SEMASA' : isDone ? '✔ SELESAI' : `FASA ${idx + 1}`}
                    </span>
                    <span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(step.tarikh)}</span>
                  </div>
                  <div class="font-heading font-bold text-xs text-[#111318]">${esc(step.label)}</div>
                  <p class="text-[11px] text-slate-600 mt-0.5 leading-snug">${esc(step.ringkas || '')}</p>
                </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </section>

    <!-- 3. KAD STATISTIK BILANGAN PESERTA BERDAFTAR (KESELURUHAN & MENGIKUT KATEGORI) -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Statistik Penyertaan Langsung · Satu Malaysia</span>
          <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-[#111318]">Bilangan Peserta Berdaftar (Keseluruhan &amp; Mengikut Kategori)</h3>
        </div>
        <button type="button" onclick="navigate('daftar')" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
          + Sertai Sekarang
        </button>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <!-- Kad Keseluruhan -->
        <button type="button" onclick="selectHomeCategoryCard('ALL')" class="text-left rounded-2xl kalumpang-pattern-dark text-white p-5 border-2 border-amber-400/75 shadow-lg hover:scale-[1.01] transition flex flex-col justify-between gap-3">
          <div class="flex items-center justify-between gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-[#111318] text-[10px] font-extrabold uppercase">Keseluruhan</span>
            <span class="text-amber-300 text-lg">🏆</span>
          </div>
          <div>
            <div class="font-mono-code text-4xl font-extrabold text-amber-300 leading-none">${totalActive}</div>
            <div class="font-heading font-bold text-sm text-white mt-1.5">Jumlah Penyertaan Aktif</div>
          </div>
          <div class="pt-2.5 border-t border-white/15 flex items-center justify-between text-[11px] text-slate-300">
            <span>🏫 ${uniqueOrgs} Organisasi</span>
            <span>📍 ${daerahSorted.length} Daerah · ${negeriSorted.length} Negeri</span>
          </div>
        </button>

        <!-- Kad Dinamik Mengikut Setiap Kategori -->
        ${state.kategori.map(k => {
          const cnt = activePeserta.filter(p => p.kategori_id === k.kategori_id).length;
          const pct = totalActive ? Math.round((cnt / totalActive) * 100) : 0;
          const modeInfo = getKategoriModeBadge(k);
          const isConfirmed = isKategoriFinalisConfirmed(k.kategori_id);
          return `
            <button type="button" onclick="selectHomeCategoryCard('${k.kategori_id}')" class="academic-card academic-card-hover text-left p-5 flex flex-col justify-between gap-3 border-2 ${ui.homePesertaKat === k.kategori_id ? 'border-[#111318] bg-amber-50/40' : 'border-[#E5E2DA]'}">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code text-[10px] font-extrabold">${esc(k.kod)}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${isConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-50 text-amber-900 border border-amber-200'}">
                  ${isConfirmed ? `★ Top-${k.kuota_finalis_top_k} Disahkan` : `Kuota Top-${k.kuota_finalis_top_k}`}
                </span>
              </div>
              <div>
                <div class="flex items-baseline justify-between gap-2">
                  <span class="font-mono-code text-3xl font-extrabold text-[#111318] leading-none">${cnt}</span>
                  <span class="font-mono-code text-xs font-bold text-[#A16207]">${pct}%</span>
                </div>
                <div class="font-heading font-bold text-sm text-[#111318] mt-1 line-clamp-1">${esc(k.nama)}</div>
                <div class="text-[11px] text-slate-500 mt-0.5">${esc(modeInfo.label)}</div>
              </div>
              <div class="space-y-1">
                <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div class="h-full rounded-full bg-amber-400 transition-all" style="width:${pct}%"></div>
                </div>
                <div class="text-[10px] font-bold text-[#A16207] flex items-center justify-between">
                  <span>Lihat senarai kategori</span>
                  <span>→</span>
                </div>
              </div>
            </button>`;
        }).join('')}
      </div>
    </section>

    <!-- 4. MARQUEE BERGERAK PENYERTAAN YANG TELAH MENDAFTAR (TAJUK, NAMA & ORGANISASI) -->
    <section class="academic-card overflow-hidden border-2 border-[#111318]/90">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <span class="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Sorotan Langsung Penyertaan Masuk · ${totalActive} Tajuk Berdaftar</div>
            <h3 class="font-heading font-extrabold text-sm sm:text-base">Marquee Tajuk &amp; Pembentang ${esc(ed.nama_program)} (${esc(ed.tahun)})</h3>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="hidden md:inline text-[11px] text-slate-300">Lalu kursor untuk jeda · Klik kad untuk baca sinopsis</span>
          <button id="btn-toggle-marquee" type="button" onclick="toggleHomeMarquee()" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-[#111318] border border-white/20 text-xs font-extrabold transition">
            ${ui.homeMarqueePaused ? '▶ Sambung Gerak' : '⏸ Jeda Marquee'}
          </button>
        </div>
      </div>

      <div class="p-4 sm:p-5 bg-[#F8F7F4]">
        ${activePeserta.length ? `
          <div class="marquee-mask py-1">
            <div id="home-marquee-track" class="marquee-cards-track ${ui.homeMarqueePaused ? 'marquee-paused' : ''}">
              ${[...activePeserta, ...activePeserta].map(p => marqueeCardHtml(p)).join('')}
            </div>
          </div>
        ` : `
          <div class="p-8 text-center text-xs text-slate-500 bg-white rounded-xl border border-dashed border-slate-300">
            Belum ada penyertaan didaftarkan bagi edisi ini. Daftar penyertaan pertama anda dan tajuk anda akan terus bergerak di sini!
          </div>
        `}
      </div>
    </section>

    <!-- 5. PANEL BERTAB PINTAR: SENARAI PESERTA · ★ FINALIS RASMI · 🇲🇾 TABURAN SATU MALAYSIA -->
    ${(() => {
      const confirmedFinalisTotal = activePeserta.filter(p => isPesertaFinalist(p)).length;
      const scTab = ui.homeShowcaseTab || 'peserta';
      return `
      <section id="home-showcase-section" class="academic-card overflow-hidden border-2 border-[#E5E2DA]">
        <div class="perak-tristripe"></div>
        <div class="px-4 sm:px-5 py-3.5 bg-[#111318] text-white flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Direktori Penyertaan, Finalis &amp; Taburan Satu Malaysia</div>
            <h3 class="font-heading font-extrabold text-base sm:text-lg">Papan Penyertaan Rasmi ${esc(ed.nama_program)} (${esc(ed.tahun)})</h3>
          </div>
          <div class="inline-flex flex-wrap rounded-xl bg-white/10 p-1 gap-1 border border-white/15">
            <button type="button" onclick="ui.homeShowcaseTab='peserta'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-extrabold transition ${scTab === 'peserta' ? 'bg-amber-400 text-[#111318] shadow' : 'text-slate-200 hover:bg-white/10'}">
              📋 Senarai Peserta (${totalActive})
            </button>
            <button type="button" onclick="ui.homeShowcaseTab='finalis'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-extrabold transition ${scTab === 'finalis' ? 'bg-amber-400 text-[#111318] shadow' : 'text-slate-200 hover:bg-white/10'}">
              ★ Finalis Rasmi (${confirmedFinalisTotal})
            </button>
            <button type="button" onclick="ui.homeShowcaseTab='taburan'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-extrabold transition ${scTab === 'taburan' ? 'bg-amber-400 text-[#111318] shadow' : 'text-slate-200 hover:bg-white/10'}">
              🇲🇾 Taburan (${negeriSorted.length} Negeri · ${daerahSorted.length} Daerah)
            </button>
          </div>
        </div>

        ${scTab === 'peserta' ? `
          <div id="home-peserta-section">
            <div class="p-4 bg-[#F8F7F4] border-b border-[#E5E2DA] space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="ui.homePesertaKat='ALL'; renderCurrentPage();" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${ui.homePesertaKat === 'ALL' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
                    Semua (${totalActive})
                  </button>
                  ${state.kategori.map(k => {
                    const cnt = activePeserta.filter(p => p.kategori_id === k.kategori_id).length;
                    return `
                      <button type="button" onclick="ui.homePesertaKat='${k.kategori_id}'; renderCurrentPage();" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${ui.homePesertaKat === k.kategori_id ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
                        ${esc(k.nama)} (${cnt})
                      </button>`;
                  }).join('')}
                </div>
                <span id="home-peserta-filtered-count" class="px-3 py-1 rounded-full bg-[#111318] text-amber-300 font-mono-code font-extrabold text-xs">
                  ${getFilteredHomePeserta().length} Dipaparkan
                </span>
              </div>
              <input id="home-peserta-search" aria-label="Cari tajuk, nama pembentang, sekolah, daerah atau negeri" type="search" value="${esc(ui.homePesertaQuery)}" oninput="ui.homePesertaQuery=this.value; updateHomePesertaListDom();"
                placeholder="Cari tajuk kajian/inovasi, nama pembentang, sekolah, daerah atau negeri..."
                class="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
            </div>
            <div id="home-peserta-list" class="divide-y divide-slate-100">
              ${renderHomePesertaListHtml()}
            </div>
          </div>
        ` : scTab === 'finalis' ? `
          <div class="p-4 sm:p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-slate-600">Hanya kategori yang <strong>telah disahkan oleh Ketua Juri</strong> memaparkan senarai finalis rasmi.</span>
              <button type="button" onclick="ui.daftarTab='finalis'; navigate('daftar');" class="px-3.5 py-1.5 rounded-lg bg-[#111318] text-amber-300 font-extrabold text-xs">Daftar Kehadiran Finalis →</button>
            </div>
            ${activeKatsWithEntries.length ? `
              <div class="grid lg:grid-cols-2 gap-4">
                ${activeKatsWithEntries.map(k => {
                  const confirmed = isKategoriFinalisConfirmed(k.kategori_id);
                  const rec = state.pengesahanFinalisAwal?.[k.kategori_id];
                  const finalisList = confirmed ? activePeserta.filter(p => p.kategori_id === k.kategori_id && isPesertaFinalist(p)) : [];
                  const vAkhir = getVenue(k.venue_akhir_id || 'V6');
                  return `
                    <div class="rounded-2xl overflow-hidden border-2 ${confirmed ? 'border-emerald-400/80 bg-white' : 'border-amber-300 bg-white'}">
                      <div class="px-4 py-3 ${confirmed ? 'bg-[#111318] text-white' : 'bg-amber-50 border-b border-amber-200 text-[#111318]'} flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div class="text-[10px] font-bold uppercase tracking-wider ${confirmed ? 'text-amber-300' : 'text-[#A16207]'}">
                            ${confirmed ? `✔ Disahkan Ketua Juri · ${esc(rec?.no_rujukan || '')}` : '⏳ Menunggu Pengesahan Ketua Juri'}
                          </div>
                          <h4 class="font-heading font-extrabold text-sm">${esc(k.nama)} (Top-${k.kuota_finalis_top_k})</h4>
                        </div>
                        <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold ${confirmed ? 'bg-emerald-500 text-white' : 'bg-amber-200 text-amber-950'}">
                          ${confirmed ? `${finalisList.length} Finalis Rasmi` : 'Belum Diumumkan'}
                        </span>
                      </div>
                      <div class="p-4">
                        ${confirmed && finalisList.length ? `
                          <div class="divide-y divide-slate-100">
                            ${finalisList.map((p, idx) => `
                              <div role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="openPublicPesertaModal('${p.peserta_id}')" class="py-3 first:pt-0 last:pb-0 flex items-start gap-3 cursor-pointer hover:bg-amber-50/40 rounded-lg px-2 transition">
                                <span class="w-7 h-7 rounded-full bg-amber-400 text-[#111318] font-mono-code font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
                                ${getAvatarHtml(p, 'w-10 h-10')}
                                <div class="min-w-0 flex-1">
                                  <div class="flex flex-wrap items-center gap-1.5">
                                    <span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(p.peserta_id)}</span>
                                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">${esc(vAkhir?.lokasi || 'Dewan Besar')}</span>
                                  </div>
                                  <div class="font-heading font-bold text-xs sm:text-sm text-[#111318] leading-snug line-clamp-1">${esc(p.tajuk)}</div>
                                  <div class="text-[11px] text-slate-600 truncate">${esc(p.nama_ketua)} · <span class="text-[#A16207] font-semibold">${esc(p.organisasi)}</span></div>
                                </div>
                              </div>
                            `).join('')}
                          </div>
                        ` : `
                          <div class="p-5 text-center space-y-1.5 bg-amber-50/50 rounded-xl border border-dashed border-amber-300">
                            <div class="text-xl">⏳</div>
                            <div class="font-heading font-extrabold text-xs text-[#111318]">Masih Belum Mendapat Keputusan Finalis</div>
                            <p class="text-[11px] text-slate-600">Senarai rasmi Top-${k.kuota_finalis_top_k} bagi kategori <strong>${esc(k.nama)}</strong> hanya akan dipaparkan selepas disahkan oleh Ketua Juri.</p>
                          </div>
                        `}
                      </div>
                    </div>`;
                }).join('')}
              </div>
            ` : `<div class="p-6 text-center text-xs text-slate-500">Belum ada senarai finalis yang diumumkan bagi edisi ini.</div>`}
          </div>
        ` : `
          <div class="p-5 grid md:grid-cols-2 gap-6 text-xs">
            <div class="space-y-3">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Taburan Mengikut Negeri (${negeriSorted.length} Negeri)</div>
              ${negeriSorted.length ? negeriSorted.map(([neg, cnt]) => {
                const pct = totalActive ? Math.round((cnt / totalActive) * 100) : 0;
                return `
                  <div class="space-y-1">
                    <div class="flex items-center justify-between font-bold text-[#111318]">
                      <span>${esc(neg)}</span>
                      <span class="font-mono-code text-[#A16207]">${cnt} penyertaan (${pct}%)</span>
                    </div>
                    <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                      <div class="h-full rounded-full bg-[#111318]" style="width:${pct}%"></div>
                    </div>
                  </div>`;
              }).join('') : `<div class="text-slate-500">Tiada data negeri lagi.</div>`}
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950">
                🇲🇾 Terbuka kepada seluruh Malaysia — data negeri &amp; daerah dikemaskini automatik sebaik peserta mendaftar melalui direktori KPM.
              </div>
            </div>
            <div class="space-y-3">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Taburan Mengikut Daerah / PPD (${daerahSorted.length} Daerah)</div>
              ${daerahSorted.length ? daerahSorted.map(([dae, cnt]) => {
                const pct = totalActive ? Math.round((cnt / totalActive) * 100) : 0;
                return `
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-xs">
                      <span class="font-semibold text-slate-800 truncate pr-2">${esc(dae)}</span>
                      <span class="font-mono-code font-bold text-[#111318] shrink-0">${cnt} (${pct}%)</span>
                    </div>
                    <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div class="h-full rounded-full bg-amber-400" style="width:${Math.max(8, pct)}%"></div>
                    </div>
                  </div>`;
              }).join('') : `<div class="text-slate-500">Tiada data daerah lagi.</div>`}
            </div>
          </div>
        `}
      </section>`;
    })()}

    <!-- 6. SUDUT MUAT TURUN DOKUMEN RASMI (KERTAS KONSEP, TEMPLAT & BUKU PROGRAM) -->
    <section class="space-y-4">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Rujukan &amp; Templat Rasmi Peserta</span>
          <h3 class="font-heading text-xl sm:text-2xl font-extrabold text-[#111318]">Sudut Muat Turun Dokumen Rasmi</h3>
        </div>
        <span class="text-xs text-slate-500">${(state.dokumenRasmi || []).length} Dokumen Tersedia</span>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        ${(state.dokumenRasmi || []).map(doc => `
          <div class="academic-card academic-card-hover p-4 flex flex-col justify-between gap-3">
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-extrabold">${esc(doc.kategori)}</span>
                <span class="font-mono-code text-[10px] text-slate-500 font-bold">${esc(doc.format)}</span>
              </div>
              <h4 class="font-heading font-bold text-sm text-[#111318] leading-snug">${esc(doc.tajuk)}</h4>
              <p class="text-[11px] text-slate-600 leading-relaxed line-clamp-3">${esc(doc.penerangan)}</p>
            </div>
            <div class="space-y-2 pt-2 border-t border-slate-100">
              <div class="flex items-center justify-between text-[10px] text-slate-500 font-mono-code">
                <span>${esc(doc.kemaskini)}</span>
                <span>⬇ ${Number(doc.muat_turun || 0)} muat turun</span>
              </div>
              <button type="button" onclick="openOfficialDocPreview('${esc(doc.doc_id)}')" class="w-full py-2 px-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition flex items-center justify-center gap-1.5">
                <i data-lucide="file-down" class="w-3.5 h-3.5"></i>
                <span>Muat Turun / Pratonton</span>
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <!-- KAD PINTAS LOG MASUK KHAS PERANAN (UNTUK JURI, KETUA JURI, URUSETIA, PUBLISITI, ADMIN) -->
    <section class="academic-card p-5 bg-gradient-to-r from-[#111318] to-[#1B1F2A] text-white border-amber-400/35 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div class="flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-amber-400/15 border border-amber-400/45 flex items-center justify-center shrink-0">
          <i data-lucide="shield-check" class="w-5 h-5 text-amber-300"></i>
        </div>
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Akses Google SSO Khas Peranan</div>
          <h3 class="font-heading font-bold text-base text-white">Panel Juri, Ketua Juri, Urusetia Venue, Unit Publisiti &amp; Super Admin</h3>
          <p class="text-xs text-slate-300 mt-0.5">Sebaik log masuk, sistem hanya memaparkan ruang kerja tugasan anda sahaja tanpa menu lain yang menyerabutkan.</p>
        </div>
      </div>
      <button onclick="openSsoModal()" class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs shadow transition shrink-0">
        Log Masuk Google SSO →
      </button>
    </section>

    <!-- NEWS HARIAN TERKINI -->
    <section class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Unit Publisiti</span>
          <h3 class="font-heading text-xl font-extrabold text-[#111318]">News Harian Terkini</h3>
        </div>
        <button onclick="navigate('news')" class="text-xs font-bold text-[#111318] hover:text-[#A16207] flex items-center gap-1">
          <span>Lihat Semua Berita</span>
          <i data-lucide="chevron-right" class="w-4 h-4"></i>
        </button>
      </div>
      <div class="grid md:grid-cols-3 gap-4">
        ${state.news.slice(0, 3).map(n => `
          <article role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="openNewsModal('${n.news_id}')" class="academic-card academic-card-hover overflow-hidden cursor-pointer flex flex-col">
            <div class="h-28 bg-gradient-to-br ${n.warna_kad} p-4 flex flex-col justify-between relative overflow-hidden">
              <div class="absolute right-2 bottom-2 opacity-20">${KALUMPANG_SVG(64, '#FACC15')}</div>
              <div class="flex items-center justify-between relative z-10">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-[#111318]">${esc(n.kategori)}</span>
                ${n.papar_ticker_led ? `<span class="text-[10px] text-amber-200 font-mono-code">● LED Ticker</span>` : ''}
              </div>
              <span class="text-[11px] text-white/80 font-mono-code relative z-10">${esc(n.tarikh)}</span>
            </div>
            <div class="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h4 class="font-heading font-bold text-sm text-[#111318] leading-snug mb-1.5">${esc(n.tajuk)}</h4>
                <p class="text-xs text-slate-600 line-clamp-2">${esc(n.ringkasan)}</p>
              </div>
              <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>${esc(n.penulis)}</span>
                <span class="font-bold text-[#A16207]">Baca →</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  </div>`;
}

// ==========================================================================
// MODUL 1: BORANG PENDAFTARAN PESERTA (WAJIB GAMBAR · AUTO-SUGGEST · AUTO SSO)
// ==========================================================================
function getKategoriMaxMembers(kat) {
  if (!kat) return state.edisiAktif.maks_ahli || 4;
  if (kat.jenis_penyertaan === 'INDIVIDU') return 1;
  return Math.max(2, Number(kat.maks_ahli) || state.edisiAktif.maks_ahli || 4);
}

function getKategoriModeBadge(kat) {
  const maks = getKategoriMaxMembers(kat);
  if (kat?.jenis_penyertaan === 'INDIVIDU' || maks <= 1) {
    return { label: '👤 Individu (1 Orang)', short: 'Individu', isIndividu: true, maks: 1 };
  }
  return { label: `👥 Berkumpulan (Maks ${maks} Org)`, short: `Berkumpulan (Maks ${maks})`, isIndividu: false, maks };
}

function onSelectDaftarKategori(katId) {
  ui.daftarKategori = katId;
  const kat = getKategori(katId);
  const mode = getKategoriModeBadge(kat);
  if (mode.isIndividu) {
    ui.daftarAhliCount = 0;
  } else {
    ui.daftarAhliCount = Math.min(Math.max(ui.daftarAhliCount, 1), mode.maks - 1);
  }
  renderCurrentPage();
}

function handleDaftarPhotoUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const chk = validateSafeImageFile(file, 5);
  if (!chk.ok) {
    showToast(chk.msg, 'warn');
    if (e.target) e.target.value = '';
    return;
  }
  compressUploadedImageFile(file, 768, 0.86).then(dataUrl => {
    ui.daftarPhotoDataUrl = dataUrl;
    ui.daftarPhotoName = file.name;
    updateDaftarPhotoPreviewDom();
    persistDaftarDraft();
    showToast(`Gambar rasmi "${file.name}" berjaya dimuat naik!`);
  }).catch(() => showToast('Gagal memproses gambar rasmi.', 'error'));
}

function useSampleDaftarPhoto() {
  const namaVal = (document.getElementById('f-nama')?.value || '').trim();
  const initials = namaVal.split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'PR';
  ui.daftarPhotoDataUrl = makePortraitSvg(initials, '#FACC15', '#0F172A');
  ui.daftarPhotoName = 'gambar_rasmi_pembentang.png';
  updateDaftarPhotoPreviewDom();
  showToast('Contoh gambar rasmi pembentang dimuatkan untuk ujian pendaftaran!');
}

function updateDaftarPhotoPreviewDom() {
  const prev = document.getElementById('reg-photo-preview');
  const status = document.getElementById('reg-photo-status');
  const box = document.getElementById('reg-photo-card');
  if (prev) {
    prev.innerHTML = ui.daftarPhotoDataUrl
      ? `<img src="${ui.daftarPhotoDataUrl}" alt="Gambar Rasmi" class="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-md bg-[#111318]" />`
      : `<div class="w-20 h-20 rounded-2xl bg-slate-200 border-2 border-dashed border-slate-400 flex flex-col items-center justify-center text-slate-500 text-[10px] font-bold text-center p-1"><span>Tiada</span><span>Gambar</span></div>`;
  }
  if (status) {
    status.innerHTML = ui.daftarPhotoDataUrl
      ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✔ Dimuat Naik: ${esc(ui.daftarPhotoName || 'gambar_rasmi.jpg')}</span>`
      : `<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-extrabold">* WAJIB MUAT NAIK GAMBAR RASMI</span>`;
  }
  if (box) {
    box.classList.remove('border-red-500', 'ring-2', 'ring-red-400');
  }
}

function onDaftarOrgCategoryChange(jenis) {
  ui.daftarJenisOrg = jenis;
  ui.daftarDraft.org = '';
  ui.daftarOrgKod = '';
  ui.daftarOrgDaerah = '';
  ui.daftarOrgNegeri = '';
  const area = document.getElementById('daftar-org-dynamic');
  if (area) area.innerHTML = renderOrgAutocompleteBlock('f', ui.daftarJenisOrg, ui.daftarNegeriFilter, '', '', '', '');
  persistDaftarDraft();
  refreshIcons();
}

function onDaftarNegeriFilterChange(negeri) {
  ui.daftarNegeriFilter = negeri;
  persistDaftarDraft();
  onOrgSuggestInput('f', document.getElementById('f-org')?.value || '');
}

function renderOrgAutocompleteBlock(prefix, jenisOrg, negeriFilter, curOrg = '', curKod = '', curDaerah = '', curNegeri = '') {
  const negeriList = typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.negeri : ['PERAK'];
  const jpnList = typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.jpn : [];
  const isJpn = jenisOrg === 'Pegawai JPN';
  const isAuto = jenisOrg === 'Guru / Warga Sekolah' || jenisOrg === 'Pegawai PPD' || jenisOrg === 'Pensyarah / Warga IPG';
  const placeholder = jenisOrg === 'Guru / Warga Sekolah'
    ? 'Taip nama/kod sekolah (cth: SK Seri Iskandar, SMK Bainun, ABA8203)...'
    : jenisOrg === 'Pegawai PPD'
      ? 'Taip nama PPD (cth: PPD Perak Tengah, PPD Kinta Utara)...'
      : jenisOrg === 'Pensyarah / Warga IPG'
        ? 'Taip nama IPG (cth: IPG Kampus Ipoh)...'
        : 'Taip nama Bahagian KPM / Universiti / Agensi...';

  return `
    <div class="grid sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Kategori Organisasi / Institusi *</label>
        <select id="${prefix}-jenis-org" onchange="${prefix === 'f' ? 'onDaftarOrgCategoryChange(this.value)' : 'onEditPesertaOrgCategoryChange(this.value)'}" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
          <option value="Guru / Warga Sekolah" ${jenisOrg === 'Guru / Warga Sekolah' ? 'selected' : ''}>Sekolah KPM (10,259 Sekolah · Auto-Suggest)</option>
          <option value="Pegawai PPD" ${jenisOrg === 'Pegawai PPD' ? 'selected' : ''}>Pejabat Pendidikan Daerah — PPD (146 PPD · Auto-Suggest)</option>
          <option value="Pegawai JPN" ${jenisOrg === 'Pegawai JPN' ? 'selected' : ''}>Jabatan Pendidikan Negeri — JPN / JPWP (16 JPN)</option>
          <option value="Pensyarah / Warga IPG" ${jenisOrg === 'Pensyarah / Warga IPG' ? 'selected' : ''}>Institut Pendidikan Guru — IPG (26 Kampus · Auto-Suggest)</option>
          <option value="KPM / Bahagian / IPT / Agensi" ${jenisOrg === 'KPM / Bahagian / IPT / Agensi' ? 'selected' : ''}>Bahagian KPM / Universiti / Kolej / Agensi Lain</option>
        </select>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Penapis Negeri (Pilihan · 16 Negeri/WP)</label>
        <select id="${prefix}-negeri-filter" onchange="${prefix === 'f' ? 'onDaftarNegeriFilterChange(this.value)' : 'onEditPesertaNegeriFilterChange(this.value)'}" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs bg-white">
          <option value="">— Semua Negeri (Satu Malaysia) —</option>
          ${negeriList.map(n => `<option value="${esc(n)}" ${negeriFilter === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
        </select>
      </div>
    </div>

    ${isJpn ? `
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Pilih Jabatan Pendidikan Negeri (JPN / JPWP) *</label>
        <select id="${prefix}-org" required onchange="onSelectJpnOrg('${prefix}', this.value)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
          <option value="">— Pilih JPN / JPWP —</option>
          ${jpnList.map(j => `<option value="${esc(j.nama)}" data-negeri="${esc(j.negeri)}" ${curOrg === j.nama ? 'selected' : ''}>${esc(j.nama)}</option>`).join('')}
        </select>
      </div>
    ` : `
      <div class="relative">
        <label class="block text-xs font-bold text-slate-700 mb-1">
          Nama Sekolah / Organisasi * ${isAuto ? '<span class="text-[#A16207] font-semibold">(Taip 2 huruf &amp; pilih daripada cadangan Satu Malaysia)</span>' : ''}
        </label>
        <input id="${prefix}-org" required type="text" autocomplete="off" value="${esc(curOrg)}"
          oninput="onOrgSuggestInput('${prefix}', this.value)"
          onfocus="onOrgSuggestInput('${prefix}', this.value)"
          placeholder="${placeholder}"
          class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
        <div id="${prefix}-org-suggest" class="hidden absolute left-0 right-0 top-full mt-1 bg-white border-2 border-[#111318] rounded-xl shadow-2xl max-h-56 overflow-y-auto z-40 divide-y divide-slate-100"></div>
      </div>
    `}

    <div class="grid sm:grid-cols-3 gap-3">
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Kod Sekolah / Organisasi</label>
        <input id="${prefix}-org-kod" type="text" value="${esc(curKod)}" placeholder="Auto-isi / Pilihan" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8F7F4] font-mono-code text-xs uppercase font-bold" />
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Daerah / PPD</label>
        <input id="${prefix}-org-daerah" type="text" value="${esc(curDaerah)}" placeholder="Auto-isi mengikut organisasi" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8F7F4] text-xs font-semibold" />
      </div>
      <div>
        <label class="block text-[11px] font-bold text-slate-600 mb-1">Negeri</label>
        <input id="${prefix}-org-negeri" type="text" value="${esc(curNegeri)}" placeholder="Auto-isi mengikut organisasi" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8F7F4] text-xs font-semibold" />
      </div>
    </div>
  `;
}

function onSelectJpnOrg(prefix, namaJpn) {
  const jpnObj = (typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.jpn : []).find(j => j.nama === namaJpn);
  const kodEl = document.getElementById(`${prefix}-org-kod`);
  const dEl = document.getElementById(`${prefix}-org-daerah`);
  const nEl = document.getElementById(`${prefix}-org-negeri`);
  if (kodEl) kodEl.value = jpnObj ? `JPN ${jpnObj.negeri}` : '';
  if (dEl) dEl.value = '—';
  if (nEl) nEl.value = jpnObj ? jpnObj.negeri : '';
  if (prefix === 'f') persistDaftarDraft();
}

function onOrgSuggestInput(prefix, query) {
  if (prefix === 'f') persistDaftarDraft();
  const box = document.getElementById(`${prefix}-org-suggest`);
  if (!box) return;
  const jenis = document.getElementById(`${prefix}-jenis-org`)?.value || 'Guru / Warga Sekolah';
  const nf = document.getElementById(`${prefix}-negeri-filter`)?.value || '';
  if (jenis === 'KPM / Bahagian / IPT / Agensi' || jenis === 'Pegawai JPN') {
    box.classList.add('hidden');
    return;
  }
  const hits = searchKpmDirectory(jenis, query, nf);
  if (!hits.length) {
    box.classList.add('hidden');
    return;
  }
  window.__orgSuggestCache = window.__orgSuggestCache || {};
  window.__orgSuggestCache[prefix] = hits;
  box.innerHTML = hits.map((h, i) => `
    <button type="button" onclick="selectOrgSuggestHit('${prefix}', ${i})" class="w-full text-left px-3.5 py-2.5 hover:bg-amber-50 transition block">
      <div class="font-bold text-xs text-[#111318]">${esc(h.nama)}</div>
      <div class="text-[10px] font-mono-code text-[#A16207]">${esc(h.sub)}</div>
    </button>
  `).join('');
  box.classList.remove('hidden');
}

function selectOrgSuggestHit(prefix, idx) {
  const hit = window.__orgSuggestCache?.[prefix]?.[idx];
  if (!hit) return;
  const orgEl = document.getElementById(`${prefix}-org`);
  const kodEl = document.getElementById(`${prefix}-org-kod`);
  const dEl = document.getElementById(`${prefix}-org-daerah`);
  const nEl = document.getElementById(`${prefix}-org-negeri`);
  const box = document.getElementById(`${prefix}-org-suggest`);
  if (orgEl) orgEl.value = hit.nama;
  if (kodEl) kodEl.value = hit.kod || '';
  if (dEl) dEl.value = hit.daerah || '';
  if (nEl) nEl.value = hit.negeri || '';
  if (box) box.classList.add('hidden');
  if (prefix === 'f') persistDaftarDraft();
}

const DAFTAR_DRAFT_KEY = 'kolokium_perak_daftar_draft_v1';

function loadDaftarDraft() {
  try {
    const raw = localStorage.getItem(DAFTAR_DRAFT_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object') {
      ui.daftarDraft = Object.assign({
        tajuk: '', butiran_led: '', abstrak: '', nama: '', email: '', tel: '', org: '', akses_repo: 'AWAM',
        ahli_rows: [{ nama: '', email: '', gambar_url: '' }]
      }, saved.daftarDraft || {});
      if (saved.daftarKategori && state.kategori.some(k => k.kategori_id === saved.daftarKategori)) ui.daftarKategori = saved.daftarKategori;
      if (saved.daftarJenisOrg) ui.daftarJenisOrg = saved.daftarJenisOrg;
      if (saved.daftarNegeriFilter !== undefined) ui.daftarNegeriFilter = saved.daftarNegeriFilter;
      if (saved.daftarOrgKod !== undefined) ui.daftarOrgKod = saved.daftarOrgKod;
      if (saved.daftarOrgDaerah !== undefined) ui.daftarOrgDaerah = saved.daftarOrgDaerah;
      if (saved.daftarOrgNegeri !== undefined) ui.daftarOrgNegeri = saved.daftarOrgNegeri;
      if (saved.daftarPhotoDataUrl) ui.daftarPhotoDataUrl = saved.daftarPhotoDataUrl;
      if (saved.daftarPhotoName) ui.daftarPhotoName = saved.daftarPhotoName;
      if (saved.savedAt) ui.daftarDraftSavedAt = saved.savedAt;
      if (Array.isArray(ui.daftarDraft.ahli_rows)) ui.daftarAhliCount = ui.daftarDraft.ahli_rows.length;
    }
  } catch (e) {}
}

function captureDaftarDraftFromDom() {
  const val = id => document.getElementById(id)?.value;
  if (val('f-tajuk') !== undefined) ui.daftarDraft.tajuk = val('f-tajuk');
  if (val('f-butiran-led') !== undefined) ui.daftarDraft.butiran_led = val('f-butiran-led');
  if (val('f-abstrak') !== undefined) ui.daftarDraft.abstrak = val('f-abstrak');
  if (val('f-nama') !== undefined) ui.daftarDraft.nama = val('f-nama');
  if (val('f-email') !== undefined) ui.daftarDraft.email = val('f-email');
  if (val('f-tel') !== undefined) ui.daftarDraft.tel = val('f-tel');
  if (val('f-org') !== undefined) ui.daftarDraft.org = val('f-org');
  if (val('f-org-kod') !== undefined) ui.daftarOrgKod = val('f-org-kod');
  if (val('f-org-daerah') !== undefined) ui.daftarOrgDaerah = val('f-org-daerah');
  if (val('f-org-negeri') !== undefined) ui.daftarOrgNegeri = val('f-org-negeri');
  if (val('f-jenis-org') !== undefined) ui.daftarJenisOrg = val('f-jenis-org');
  if (val('f-akses-repo') !== undefined) ui.daftarDraft.akses_repo = val('f-akses-repo');

  const rows = document.querySelectorAll('#ahli-container .ahli-row');
  if (rows.length) {
    ui.daftarDraft.ahli_rows = Array.from(rows).map(row => ({
      nama: row.querySelector('input[name="ahli_nama"]')?.value || '',
      email: row.querySelector('input[name="ahli_email"]')?.value || '',
      gambar_url: row.querySelector('input[name="ahli_gambar"]')?.value || ''
    }));
  }
}

function persistDaftarDraft() {
  captureDaftarDraftFromDom();
  ui.daftarDraftSavedAt = formatNowTime();
  try {
    localStorage.setItem(DAFTAR_DRAFT_KEY, JSON.stringify({
      daftarDraft: ui.daftarDraft,
      daftarKategori: ui.daftarKategori,
      daftarJenisOrg: ui.daftarJenisOrg,
      daftarNegeriFilter: ui.daftarNegeriFilter,
      daftarOrgKod: ui.daftarOrgKod,
      daftarOrgDaerah: ui.daftarOrgDaerah,
      daftarOrgNegeri: ui.daftarOrgNegeri,
      daftarPhotoDataUrl: ui.daftarPhotoDataUrl,
      daftarPhotoName: ui.daftarPhotoName,
      savedAt: ui.daftarDraftSavedAt
    }));
  } catch (e) {}
  const lbl = document.getElementById('daftar-draft-status');
  if (lbl) lbl.textContent = `💾 Draf auto-disimpan ${ui.daftarDraftSavedAt}`;
}

function clearDaftarDraft(withToast = true) {
  ui.daftarStep = 1;
  ui.daftarDraft = {
    tajuk: '', butiran_led: '', abstrak: '', nama: '', email: '', tel: '', org: '', akses_repo: 'AWAM',
    ahli_rows: [{ nama: '', email: '', gambar_url: '' }]
  };
  ui.daftarPhotoDataUrl = '';
  ui.daftarPhotoName = '';
  ui.daftarOrgKod = '';
  ui.daftarOrgDaerah = '';
  ui.daftarOrgNegeri = '';
  ui.daftarAhliCount = 1;
  ui.daftarDraftSavedAt = '';
  try { localStorage.removeItem(DAFTAR_DRAFT_KEY); } catch (e) {}
  if (withToast) {
    renderCurrentPage();
    showToast('Draf borang pendaftaran telah dikosongkan.', 'warn');
  }
}

function validateDaftarStep(stepNum) {
  captureDaftarDraftFromDom();
  const d = ui.daftarDraft;
  if (stepNum === 1) {
    if (!d.tajuk.trim()) { showToast('Sila isi Tajuk Penuh Pembentangan terlebih dahulu.', 'warn'); document.getElementById('f-tajuk')?.focus(); return false; }
    if (!d.butiran_led.trim()) { showToast('Sila isi Sinopsis Ringkas untuk paparan LED.', 'warn'); document.getElementById('f-butiran-led')?.focus(); return false; }
    if (!d.abstrak.trim()) { showToast('Sila isi Abstrak Penuh penyertaan anda.', 'warn'); document.getElementById('f-abstrak')?.focus(); return false; }
  }
  if (stepNum === 2) {
    if (!ui.daftarPhotoDataUrl) {
      const box = document.getElementById('reg-photo-card');
      if (box) box.classList.add('border-red-500', 'ring-2', 'ring-red-400');
      showToast('Gambar Rasmi Ketua Pembentang adalah WAJIB dimuat naik!', 'error');
      return false;
    }
    if (!d.nama.trim()) { showToast('Sila isi Nama Penuh Ketua Pembentang.', 'warn'); document.getElementById('f-nama')?.focus(); return false; }
    if (!d.email.trim() || !d.email.includes('@')) { showToast('Sila masukkan E-mel Google SSO yang sah.', 'warn'); document.getElementById('f-email')?.focus(); return false; }
    if (!d.tel.trim()) { showToast('Sila isi No. Telefon / WhatsApp.', 'warn'); document.getElementById('f-tel')?.focus(); return false; }
    if (!d.org.trim()) { showToast('Sila pilih atau taip Nama Sekolah / Organisasi.', 'warn'); document.getElementById('f-org')?.focus(); return false; }
  }
  return true;
}

function goDaftarStep(targetStep) {
  const next = Math.max(1, Math.min(4, Number(targetStep) || 1));
  if (next > ui.daftarStep) {
    for (let s = ui.daftarStep; s < next; s++) {
      if (!validateDaftarStep(s)) return;
    }
  } else {
    captureDaftarDraftFromDom();
  }
  persistDaftarDraft();
  ui.daftarStep = next;
  renderCurrentPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderDaftar() {
  const kat = getKategori(ui.daftarKategori);
  const katMode = getKategoriModeBadge(kat);
  const maxExtraAhli = Math.max(0, katMode.maks - 1);
  if (katMode.isIndividu) ui.daftarAhliCount = 0;
  else if (ui.daftarAhliCount > maxExtraAhli) ui.daftarAhliCount = maxExtraAhli;

  const d = ui.daftarDraft || {};
  const step = Math.max(1, Math.min(4, Number(ui.daftarStep) || 1));
  const ahliRows = Array.isArray(d.ahli_rows) && d.ahli_rows.length
    ? d.ahli_rows.slice(0, maxExtraAhli)
    : Array.from({ length: Math.min(ui.daftarAhliCount, maxExtraAhli) }).map(() => ({ nama: '', email: '', gambar_url: '' }));
  const semakPeserta = ui.semakResultId ? getPeserta(ui.semakResultId.trim().toUpperCase()) : null;

  const wizardSteps = [
    { n: 1, title: 'Kategori & Tajuk', icon: 'file-text' },
    { n: 2, title: 'Gambar, Profil & Ahli', icon: 'users' },
    { n: 3, title: 'Bahan & Repositari', icon: 'upload-cloud' },
    { n: 4, title: 'Pratonton & Pengakuan', icon: 'check-circle-2' }
  ];

  const filledAhliPreview = ahliRows.filter(a => (a.nama || a.email || '').trim());

  return `
  <div class="space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Pendaftaran Berpandu · Kehadiran Finalis · e-Sijil Kehadiran</span>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318]">Pendaftaran, Kehadiran &amp; e-Sijil</h2>
        <p class="text-sm text-slate-600 mt-1">Borang 4 langkah dengan auto-simpan draf, semakan status, lapor diri finalis dan muat turun e-Sijil kehadiran Satu Malaysia.</p>
      </div>
      <div class="inline-flex flex-wrap rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
        <button onclick="ui.daftarTab='borang'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-bold transition ${ui.daftarTab === 'borang' ? 'bg-[#111318] text-amber-300' : 'text-slate-600 hover:text-black'}">1. Borang Daftar</button>
        <button onclick="ui.daftarTab='semak'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-bold transition ${ui.daftarTab === 'semak' ? 'bg-[#111318] text-amber-300' : 'text-slate-600 hover:text-black'}">2. Semak Status</button>
        <button onclick="ui.daftarTab='finalis'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-bold transition ${ui.daftarTab === 'finalis' ? 'bg-[#111318] text-amber-300' : 'text-amber-900 bg-amber-50 hover:bg-amber-100'}">★ Kehadiran Finalis</button>
        <button onclick="ui.daftarTab='esijil'; renderCurrentPage();" class="px-3 py-2 rounded-lg text-xs font-bold transition ${ui.daftarTab === 'esijil' ? 'bg-[#111318] text-amber-300' : 'text-emerald-900 bg-emerald-50 hover:bg-emerald-100'}">🎓 e-Sijil Kehadiran</button>
      </div>
    </div>

    ${ui.daftarTab === 'borang' ? (state.edisiAktif.status_pendaftaran === 'TUTUP' ? `
      <div id="daftar-closed-banner" class="academic-card overflow-hidden border-2 border-red-400">
        <div class="perak-tristripe"></div>
        <div class="p-8 sm:p-10 text-center space-y-4 bg-gradient-to-b from-red-50/70 to-white">
          <div class="w-16 h-16 mx-auto rounded-2xl bg-[#111318] text-amber-300 flex items-center justify-center text-3xl shadow-lg">🔒</div>
          <div class="space-y-1.5 max-w-xl mx-auto">
            <div class="text-[11px] font-extrabold uppercase tracking-widest text-red-700">Tempoh Pendaftaran Ditutup · Edisi ${esc(state.edisiAktif.tahun)}</div>
            <h3 class="font-heading font-extrabold text-xl sm:text-2xl text-[#111318]">Borang Pendaftaran Peserta Kini Ditutup</h3>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Pendaftaran baharu bagi <strong>${esc(state.edisiAktif.nama_program)} (${esc(state.edisiAktif.tahun)})</strong> telah ditutup pada <strong>${esc(state.edisiAktif.tarikh_tutup_daftar)}</strong>. Peserta yang telah berdaftar masih boleh menyemak status, log masuk ke Portal Peserta atau mencetak Slip QR Finalis.
            </p>
          </div>
          <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
            <button type="button" onclick="ui.daftarTab='semak'; renderCurrentPage();" class="px-4 py-2.5 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">2. Semak Status Pendaftaran</button>
            <button type="button" onclick="ui.daftarTab='finalis'; renderCurrentPage();" class="px-4 py-2.5 rounded-xl bg-amber-400 text-[#111318] text-xs font-extrabold">★ Kehadiran Finalis</button>
            <button type="button" onclick="openSsoModal('Log masuk sebagai Ketua Pembentang untuk menyemak portal penyertaan anda.')" class="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold">Log Masuk Portal Peserta</button>
          </div>
        </div>
      </div>
    ` : `
      <!-- BAR KEMAJUAN WIZARD 4-LANGKAH + AUTO-SIMPAN DRAF -->
      <div class="academic-card p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 font-mono-code font-extrabold text-[11px]">Langkah ${step} / 4</span>
            <span id="daftar-draft-status" class="text-[11px] font-semibold text-emerald-700">
              ${ui.daftarDraftSavedAt ? `💾 Draf auto-disimpan ${esc(ui.daftarDraftSavedAt)}` : '💾 Auto-simpan draf aktif (selamat jika putus internet)'}
            </span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-[11px] font-mono-code px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-300">Tutup: ${esc(state.edisiAktif.tarikh_tutup_daftar)}</span>
            <button type="button" onclick="clearDaftarDraft(true)" class="text-[11px] font-bold text-slate-500 hover:text-red-700 underline">↺ Kosongkan Draf</button>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          ${wizardSteps.map(ws => {
            const isCur = step === ws.n;
            const isDone = ws.n < step;
            return `
              <button type="button" onclick="goDaftarStep(${ws.n})" class="p-2.5 rounded-xl border-2 text-left transition flex items-center gap-2.5 ${isCur ? 'border-[#111318] bg-amber-50 shadow-sm' : isDone ? 'border-emerald-300 bg-emerald-50/50' : 'border-slate-200 bg-white hover:border-amber-300'}">
                <span class="w-7 h-7 rounded-full font-mono-code font-extrabold text-xs flex items-center justify-center shrink-0 ${isCur ? 'bg-[#111318] text-amber-300' : isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}">
                  ${isDone ? '✔' : ws.n}
                </span>
                <div class="min-w-0">
                  <div class="text-[10px] font-bold uppercase tracking-wider ${isCur ? 'text-[#A16207]' : 'text-slate-500'}">Langkah ${ws.n}</div>
                  <div class="font-heading font-bold text-xs text-[#111318] truncate">${ws.title}</div>
                </div>
              </button>`;
          }).join('')}
        </div>
      </div>

      <form onsubmit="handleDaftarSubmit(event)" class="grid lg:grid-cols-12 gap-6">
        <div class="lg:col-span-8 space-y-5">
          <!-- LANGKAH 1: KATEGORI & TAJUK -->
          <div class="academic-card p-5 sm:p-6 space-y-4 ${step === 1 ? '' : 'hidden'}">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 class="font-heading font-bold text-base text-[#111318]">Langkah 1: Pilihan Kategori &amp; Tajuk Pembentangan</h3>
              <span class="text-[11px] font-bold text-[#A16207]">Wajib diisi</span>
            </div>

            <div class="grid sm:grid-cols-3 gap-3">
              ${state.kategori.map(k => {
                const m = getKategoriModeBadge(k);
                return `
                  <label class="cursor-pointer rounded-xl border-2 p-3.5 transition ${ui.daftarKategori === k.kategori_id ? 'border-[#111318] bg-amber-50/70 shadow-sm' : 'border-slate-200 hover:border-amber-400 bg-white'}">
                    <input type="radio" name="kategori_id" value="${k.kategori_id}" ${ui.daftarKategori === k.kategori_id ? 'checked' : ''} onchange="captureDaftarDraftFromDom(); onSelectDaftarKategori('${k.kategori_id}'); persistDaftarDraft();" class="sr-only" />
                    <div class="flex items-center justify-between mb-1">
                      <span class="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${esc(k.kod)}</span>
                      <span class="text-[10px] font-semibold text-slate-500">Top-${k.kuota_finalis_top_k} Akhir</span>
                    </div>
                    <div class="font-heading font-bold text-sm text-[#111318]">${esc(k.nama)}</div>
                    <div class="mt-1">
                      <span class="inline-block px-2 py-0.5 rounded text-[10px] font-extrabold ${m.isIndividu ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-950'}">${m.label}</span>
                    </div>
                    <p class="text-[11px] text-slate-600 mt-1.5 leading-snug">${esc(k.penerangan)}</p>
                  </label>`;
              }).join('')}
            </div>

            <div>
              <label for="f-tajuk" class="block text-xs font-bold text-slate-700 mb-1">Tajuk Penuh Pembentangan (${esc(kat.nama)}) *</label>
              <input id="f-tajuk" type="text" value="${esc(d.tajuk || '')}" oninput="persistDaftarDraft()" placeholder="Contoh: Kit Inovasi / Kajian Tindakan Meningkatkan..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
            </div>

            <div>
              <div class="flex items-center justify-between mb-1">
                <label for="f-butiran-led" class="block text-xs font-bold text-slate-700">Sinopsis Ringkas untuk Paparan Live Dashboard LED (Maks 180 aksara) *</label>
                <span id="led-char-count" class="text-[11px] font-mono-code text-slate-500">${(d.butiran_led || '').length} / 180</span>
              </div>
              <input id="f-butiran-led" maxlength="180" value="${esc(d.butiran_led || '')}" oninput="document.getElementById('led-char-count').textContent = this.value.length + ' / 180'; persistDaftarDraft();" type="text" placeholder="1–2 baris penerangan ringkas projek..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>

            <div>
              <label for="f-abstrak" class="block text-xs font-bold text-slate-700 mb-1">Abstrak Penuh (Maks 300 patah perkataan) *</label>
              <textarea id="f-abstrak" rows="3" oninput="persistDaftarDraft()" placeholder="Nyatakan latar belakang isu, kaedah/inovasi, dan dapatan utama..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400">${esc(d.abstrak || '')}</textarea>
            </div>

            <div class="flex justify-end pt-2 border-t border-slate-100">
              <button type="button" onclick="goDaftarStep(2)" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow transition">
                Seterusnya: Gambar, Profil &amp; Ahli →
              </button>
            </div>
          </div>

          <!-- LANGKAH 2: GAMBAR RASMI (WAJIB), KETUA PEMBENTANG, ORGANISASI AUTO-SUGGEST & AHLI -->
          <div class="academic-card p-5 sm:p-6 space-y-4 ${step === 2 ? '' : 'hidden'}">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h3 class="font-heading font-bold text-base text-[#111318]">Langkah 2: Gambar Rasmi (Wajib), Ketua &amp; Organisasi</h3>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${katMode.isIndividu ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-950'}">${katMode.label}</span>
            </div>

            <!-- WAJIB MUAT NAIK GAMBAR RASMI -->
            <div id="reg-photo-card" class="p-4 rounded-xl bg-amber-50/60 border-2 border-dashed border-amber-400 flex flex-col sm:flex-row items-center gap-4">
              <div id="reg-photo-preview" class="shrink-0">
                ${ui.daftarPhotoDataUrl
                  ? `<img src="${ui.daftarPhotoDataUrl}" alt="Gambar Rasmi" class="w-20 h-20 rounded-2xl object-cover object-top border-2 border-amber-400 shadow-md bg-[#111318]" />`
                  : `<div class="w-20 h-20 rounded-2xl bg-slate-200 border-2 border-dashed border-slate-400 flex flex-col items-center justify-center text-slate-500 text-[10px] font-bold text-center p-1"><span>Tiada</span><span>Gambar</span></div>`}
              </div>
              <div class="flex-1 space-y-2 text-center sm:text-left">
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span class="font-heading font-bold text-sm text-[#111318]">Gambar Rasmi Ketua Pembentang</span>
                  <span id="reg-photo-status">
                    ${ui.daftarPhotoDataUrl
                      ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✔ Dimuat Naik: ${esc(ui.daftarPhotoName || 'gambar_rasmi.jpg')}</span>`
                      : `<span class="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-extrabold">* WAJIB MUAT NAIK GAMBAR RASMI</span>`}
                  </span>
                </div>
                <p class="text-[11px] text-slate-600">Gambar rasmi berukuran pasport/korporat (JPG/PNG) wajib dimuat naik untuk paparan <strong>Live Dashboard</strong>, <strong>Skrin LED Dewan Besar</strong> &amp; <strong>Portal Juri</strong>.</p>
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <label class="px-3.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold cursor-pointer transition">
                    📷 Pilih Fail Gambar Rasmi *
                    <input id="f-photo-file" type="file" accept="image/png,image/jpeg,image/webp" onchange="handleDaftarPhotoUpload(event); setTimeout(persistDaftarDraft, 250);" class="sr-only" />
                  </label>
                  <button type="button" onclick="useSampleDaftarPhoto(); persistDaftarDraft();" class="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-100 border border-amber-400 text-amber-950 text-[11px] font-bold transition">
                    Guna Contoh Gambar Rasmi (Ujian)
                  </button>
                </div>
              </div>
            </div>

            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Nama Penuh Ketua Pembentang *</label>
                <input id="f-nama" type="text" value="${esc(d.nama || '')}" oninput="persistDaftarDraft()" placeholder="Contoh: Cikgu Ahmad Fikri bin Musa" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">E-mel Google SSO Ketua Pembentang * <span class="text-[#A16207] font-semibold">(Auto-Login &amp; Edit 3×)</span></label>
                <input id="f-email" type="email" value="${esc(d.email || '')}" oninput="persistDaftarDraft()" placeholder="nama@gmail.com atau @moe-dl.edu.my" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">No. Telefon / WhatsApp *</label>
                <input id="f-tel" type="tel" value="${esc(d.tel || '')}" oninput="persistDaftarDraft()" placeholder="012-3456789" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
              </div>
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950 flex items-center gap-2">
                <span>🔐</span>
                <span>E-mel anda &amp; ahli kumpulan akan <strong>automatik diaktifkan untuk Google SSO</strong> ke Portal Peserta (Ketua: boleh edit 3× · Ahli: paparan sahaja).</span>
              </div>
            </div>

            <!-- TYPE-TO-FILL ORGANISASI SATU MALAYSIA -->
            <div id="daftar-org-dynamic" class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-3">
              ${renderOrgAutocompleteBlock('f', ui.daftarJenisOrg, ui.daftarNegeriFilter, d.org || '', ui.daftarOrgKod, ui.daftarOrgDaerah, ui.daftarOrgNegeri)}
            </div>

            <!-- AHLI KUMPULAN (DINAMIK MENGIKUT TETAPAN KATEGORI) -->
            <div class="pt-2">
              ${katMode.isIndividu ? `
                <div class="p-3.5 rounded-xl bg-sky-50 border border-sky-300 text-xs text-sky-950 font-semibold flex items-center gap-2">
                  <span>👤</span>
                  <span>Kategori <strong>${esc(kat.nama)}</strong> ditetapkan oleh Super Admin untuk <strong>Penyertaan Individu Sahaja (1 Orang)</strong>. Tiada ahli kumpulan tambahan dibenarkan.</span>
                </div>
              ` : `
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <span class="text-xs font-bold text-slate-700">Ahli Kumpulan Tambahan (Maks ${maxExtraAhli} ahli · Jumlah maks ${katMode.maks} orang)</span>
                    <div class="text-[11px] text-slate-500">Muat naik foto &amp; e-mel setiap ahli supaya wajah ahli turut dipaparkan bersama pasukan.</div>
                  </div>
                  <button type="button" onclick="addAhliRow()" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 transition">+ Tambah Ahli</button>
                </div>
                <div id="ahli-container" class="space-y-2">
                  ${ahliRows.map((a, idx) => `
                    <div class="ahli-row grid sm:grid-cols-12 gap-2 items-center p-2 rounded-xl bg-[#F8F7F4] border border-slate-200">
                      <div class="sm:col-span-2 flex items-center gap-1.5">
                        <img src="${esc(a.gambar_url || makePortraitSvg(`A${idx + 1}`))}" alt="Foto Ahli #${idx + 1}" class="ahli-photo-preview w-9 h-9 rounded-full object-cover object-top border border-amber-400 bg-[#111318] shrink-0" />
                        <label class="cursor-pointer px-2 py-1.5 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-[10px] font-bold text-[#111318] whitespace-nowrap" title="Muat naik gambar ahli">
                          📷 Foto
                          <input type="file" accept="image/*" onchange="handleAhliRowPhotoUpload(this); setTimeout(persistDaftarDraft, 250);" class="hidden" />
                        </label>
                        <input type="hidden" name="ahli_gambar" value="${esc(a.gambar_url || '')}" />
                      </div>
                      <input type="text" name="ahli_nama" value="${esc(a.nama || '')}" oninput="persistDaftarDraft()" placeholder="Nama Penuh Ahli #${idx + 1} (Pilihan)" class="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
                      <input type="email" name="ahli_email" value="${esc(a.email || '')}" oninput="persistDaftarDraft()" placeholder="E-mel SSO Ahli #${idx + 1} (Paparan Sahaja)" class="sm:col-span-4 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
                      <button type="button" onclick="removeAhliRow(this); persistDaftarDraft();" class="sm:col-span-1 px-2.5 py-2 rounded-lg bg-white hover:bg-red-100 border border-slate-200 text-slate-600 hover:text-red-700 text-xs font-bold">✕</button>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button type="button" onclick="goDaftarStep(1)" class="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">← Kembali (Langkah 1)</button>
              <button type="button" onclick="goDaftarStep(3)" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow transition">Seterusnya: Muat Naik Bahan →</button>
            </div>
          </div>

          <!-- LANGKAH 3: MUAT NAIK BAHAN -->
          <div class="academic-card p-5 sm:p-6 space-y-4 ${step === 3 ? '' : 'hidden'}">
            <h3 class="font-heading font-bold text-base text-[#111318] border-b border-slate-100 pb-3">Langkah 3: Muat Naik Bahan (${esc(kat.nama)}) &amp; Persetujuan Repositari</h3>
            <div class="grid sm:grid-cols-2 gap-4">
              <div class="p-3.5 rounded-xl border border-dashed border-slate-300 bg-[#F8F7F4]">
                <label class="block text-xs font-bold text-[#111318] mb-1">Kertas Kerja Penuh (PDF) ${kat.wajib_kertas ? '<span class="text-red-600">* Wajib</span>' : '(Pilihan)'}</label>
                <input type="file" accept=".pdf" class="text-xs text-slate-600 w-full" />
              </div>
              <div class="p-3.5 rounded-xl border border-dashed border-slate-300 bg-[#F8F7F4]">
                <label class="block text-xs font-bold text-[#111318] mb-1">Slaid Pembentangan (PDF/PPTX) ${kat.wajib_slaid ? '<span class="text-red-600">* Wajib</span>' : '(Pilihan)'}</label>
                <input type="file" accept=".pdf,.ppt,.pptx" class="text-xs text-slate-600 w-full" />
              </div>
              ${kat.wajib_poster ? `
                <div class="p-3.5 rounded-xl border border-dashed border-amber-400 bg-amber-50/60">
                  <label class="block text-xs font-bold text-amber-950 mb-1">Poster / Brosur Inovasi <span class="text-red-600">* Wajib bagi Inovasi</span></label>
                  <input type="file" accept=".pdf,.png,.jpg" class="text-xs text-slate-600 w-full" />
                </div>
              ` : ''}
              ${kat.wajib_video ? `
                <div class="p-3.5 rounded-xl border border-dashed border-amber-400 bg-amber-50/60">
                  <label class="block text-xs font-bold text-amber-950 mb-1">Pautan Video Demonstrasi <span class="text-red-600">* Wajib</span></label>
                  <input type="url" placeholder="https://youtu.be/..." class="w-full px-3 py-1.5 rounded-lg border border-amber-300 text-xs bg-white" />
                </div>
              ` : ''}
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1.5">Pilihan Tahap Akses Repositari Digital *</label>
              <select id="f-akses-repo" onchange="persistDaftarDraft()" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
                <option value="AWAM" ${(d.akses_repo || 'AWAM') === 'AWAM' ? 'selected' : ''}>Terbuka Kepada Awam (Disyorkan)</option>
                <option value="TERHAD_SSO" ${d.akses_repo === 'TERHAD_SSO' ? 'selected' : ''}>Terhad Pengguna Berdaftar SSO Sahaja</option>
                <option value="EMBARGO_INOVASI" ${d.akses_repo === 'EMBARGO_INOVASI' ? 'selected' : ''}>Embargo / Dalaman Sahaja (Inovasi belum dipatenkan)</option>
              </select>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
              <button type="button" onclick="goDaftarStep(2)" class="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">← Kembali (Langkah 2)</button>
              <button type="button" onclick="goDaftarStep(4)" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow transition">Seterusnya: Pratonton &amp; Pengakuan →</button>
            </div>
          </div>

          <!-- LANGKAH 4: PRATONTON KAD PENYERTAAN & PENGESAHAN PENGAKUAN RASMI -->
          <div class="space-y-4 ${step === 4 ? '' : 'hidden'}">
            <!-- Pratonton Kad Penyertaan (Elak Kesilapan Ejaan Sebelum Hantar!) -->
            <div class="academic-card overflow-hidden border-2 border-amber-400">
              <div class="perak-tristripe"></div>
              <div class="px-5 py-3 bg-[#111318] text-white flex items-center justify-between gap-2">
                <span class="font-heading font-bold text-xs text-amber-300">👁 PRATONTON KAD PENYERTAAN (SEMAK EJAAN SEBELUM HANTAR)</span>
                <button type="button" onclick="goDaftarStep(2)" class="text-[11px] text-amber-300 underline font-bold">Sunting Maklumat</button>
              </div>
              <div class="p-5 space-y-3 text-xs bg-[#F8F7F4]">
                <div class="flex items-start gap-3.5">
                  ${getSingleMemberAvatarHtml(d.nama || 'Ketua', ui.daftarPhotoDataUrl, 'w-14 h-14', 'border-2 border-amber-400 shadow-md')}
                  <div class="min-w-0 flex-1 space-y-1">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code text-[10px] font-extrabold">${esc(kat.nama)}</span>
                      <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 text-[10px] font-bold">${esc(katMode.short)}</span>
                    </div>
                    <h4 class="font-heading font-extrabold text-sm sm:text-base text-[#111318]">${esc(d.tajuk || '(Tajuk belum diisi)')}</h4>
                    <div class="font-bold text-slate-800">${esc(d.nama || '(Nama Ketua)')} · <span class="font-mono-code text-[#A16207]">${esc(d.email || '')}</span></div>
                    <div class="text-slate-600">${esc(d.org || '(Organisasi)')}${ui.daftarOrgDaerah || ui.daftarOrgNegeri ? ` · ${esc([ui.daftarOrgDaerah, ui.daftarOrgNegeri].filter(Boolean).join(', '))}` : ''}</div>
                  </div>
                </div>
                ${filledAhliPreview.length ? `
                  <div class="pt-2 border-t border-slate-200 flex flex-wrap gap-2">
                    ${filledAhliPreview.map((a, i) => `
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold">
                        ${getSingleMemberAvatarHtml(a.nama || `A${i + 1}`, a.gambar_url, 'w-5 h-5', 'border border-amber-400')}
                        <span>${esc(a.nama || a.email)}</span>
                      </span>
                    `).join('')}
                  </div>
                ` : ''}
                <div class="p-3 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed">
                  <strong>Sinopsis LED:</strong> ${esc(d.butiran_led || '—')}
                </div>
              </div>
            </div>

            <!-- BAHAGIAN 4: PENGESAHAN & PENGAKUAN RASMI PESERTA (WAJIB TICK) -->
            <div id="reg-akuan-card" class="academic-card p-5 sm:p-6 border-2 border-[#111318] bg-amber-50/50 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2 border-b border-amber-300/70 pb-2.5">
                <h3 class="font-heading font-extrabold text-base text-[#111318]">Langkah 4: Pengesahan &amp; Pengakuan Rasmi Peserta</h3>
                <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold">WAJIB DITANDAKAN</span>
              </div>
              <label class="flex items-start gap-3 p-4 rounded-xl bg-white border-2 border-amber-400 cursor-pointer text-xs sm:text-sm text-slate-800 leading-relaxed hover:bg-amber-50/40 transition">
                <input id="f-pengakuan-syarat" type="checkbox" onchange="updateDaftarAkuanUi(this.checked)" class="w-5 h-5 mt-0.5 accent-[#111318] shrink-0 cursor-pointer" />
                <span>
                  <strong>Saya dengan ini mengaku dan mengesahkan</strong> bahawa saya telah membaca syarat penyertaan dan <strong>Kertas Konsep</strong> rasmi <strong>${esc(state.edisiAktif.nama_program)} (${esc(state.edisiAktif.tahun)})</strong> serta telah memilih kategori yang tepat iaitu <strong class="px-1.5 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code text-xs">${esc(kat.nama)}</strong> untuk penyertaan ini. Saya juga mengesahkan karya ini adalah asli dan saya faham bahawa sekiranya berlaku kesilapan kategori penyertaan atau didapati melanggar mana-mana syarat yang ditetapkan, <strong class="text-red-700 underline">penyertaan saya boleh dibatalkan</strong>.
                </span>
              </label>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
                <button type="button" onclick="goDaftarStep(3)" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700">← Kembali (Langkah 3)</button>
                <button type="submit" class="px-6 py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2">
                  <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                  <span>Hantar Pendaftaran &amp; Aktifkan SSO</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 space-y-4">
          <div class="kalumpang-pattern-dark text-white rounded-2xl p-5 border border-amber-400/35 sticky top-36 space-y-4">
            <div class="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              ${KALUMPANG_SVG(18, '#FACC15')}
              <span>Ringkasan Pendaftaran</span>
            </div>
            <div class="space-y-2.5 text-xs border-y border-white/10 py-3.5">
              <div class="flex justify-between"><span class="text-slate-400">Program</span><span class="font-bold text-white">${esc(state.edisiAktif.nama_program)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Kategori</span><span class="font-bold text-amber-300">${esc(kat.nama)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Mod Penyertaan</span><span class="font-bold text-sky-300">${esc(katMode.short)}</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Langkah Semasa</span><span class="font-mono-code font-bold text-amber-200">${step} / 4</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Had Edit Peserta</span><span class="font-mono-code text-emerald-300">Ketua · Maks 3 Kali</span></div>
              <div class="flex justify-between"><span class="text-slate-400">Akses SSO</span><span class="font-semibold text-emerald-300">Auto-Aktif (Ketua &amp; Ahli)</span></div>
            </div>
            <div id="reg-akuan-badge" class="p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-[11px] text-amber-200 font-semibold">
              ${step < 4
                ? `Lengkapkan Langkah 1 hingga 4. Draf anda disimpan automatik dalam peranti.`
                : `⚠ Sila tandakan kotak <strong>Pengesahan &amp; Pengakuan Rasmi</strong> sebelum menghantar pendaftaran.`}
            </div>
            ${step < 4 ? `
              <button type="button" onclick="goDaftarStep(${step + 1})" class="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-sm shadow-lg transition">
                Teruskan ke Langkah ${step + 1} →
              </button>
            ` : `
              <button type="submit" class="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                <span>Hantar Pendaftaran &amp; Aktifkan SSO</span>
              </button>
            `}
          </div>
        </div>
      </form>
    `) : ui.daftarTab === 'semak' ? `
      <div class="academic-card p-6 max-w-3xl space-y-5">
        <div>
          <h3 class="font-heading font-bold text-lg text-[#111318]">Semak Status Pendaftaran &amp; Giliran Venue</h3>
          <p class="text-xs text-slate-600 mt-0.5">Contoh ID: <button onclick="document.getElementById('semak-id-input').value='KOL27-IN-001'; handleSemakStatus();" class="font-mono-code font-bold text-[#A16207] underline">KOL27-IN-001</button> · <button onclick="document.getElementById('semak-id-input').value='KOL27-KT-001'; handleSemakStatus();" class="font-mono-code font-bold text-[#A16207] underline">KOL27-KT-001</button></p>
        </div>
        <div class="flex gap-2">
          <input id="semak-id-input" type="text" value="${esc(ui.semakResultId)}" placeholder="Masukkan ID Peserta (cth: KOL27-IN-001)" class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 font-mono-code text-sm uppercase focus:outline-none focus:ring-2 focus:ring-amber-400" />
          <button onclick="handleSemakStatus()" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-bold text-sm">Semak</button>
        </div>
        ${ui.semakResultId ? (semakPeserta ? (() => {
          const smMeta = getStatusSemakanMeta(semakPeserta.status_semakan);
          return `
          <div class="rounded-xl border border-amber-300 bg-amber-50/60 p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-mono-code font-bold text-sm px-3 py-1 rounded-lg bg-[#111318] text-amber-300">${esc(semakPeserta.peserta_id)}</span>
              <span class="px-3 py-1 rounded-full text-xs font-extrabold ${smMeta.badge}">${smMeta.icon} ${esc(smMeta.label)}</span>
            </div>
            ${semakPeserta.catatan_status ? `
              <div class="p-3 rounded-xl text-xs border ${semakPeserta.status_semakan === 'DIBATALKAN' ? 'bg-red-50 border-red-300 text-red-900' : semakPeserta.status_semakan === 'PERLU_KEMASKINI' ? 'bg-sky-50 border-sky-300 text-sky-950' : 'bg-white border-slate-300 text-slate-800'}">
                <div class="font-extrabold mb-0.5">${semakPeserta.status_semakan === 'PERLU_KEMASKINI' ? '✎ Perkara Yang Perlu Dikemaskini:' : semakPeserta.status_semakan === 'DIBATALKAN' ? '✖ Sebab Pembatalan Penyertaan:' : 'Catatan Status Semakan:'}</div>
                <div>${esc(semakPeserta.catatan_status)}</div>
                ${semakPeserta.status_dikemaskini_oleh ? `<div class="text-[10px] opacity-75 mt-1">Oleh: ${esc(semakPeserta.status_dikemaskini_oleh)} · ${esc(semakPeserta.status_dikemaskini_masa || '')}</div>` : ''}
              </div>
            ` : ''}
            <h4 class="font-heading font-bold text-base text-[#111318]">${esc(semakPeserta.tajuk)}</h4>
            <div class="grid sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div><strong>Pembentang:</strong> ${esc(semakPeserta.nama_ketua)}</div>
              <div><strong>Organisasi:</strong> ${esc(semakPeserta.organisasi)}</div>
              <div><strong>Venue Awal:</strong> ${esc(getVenue(semakPeserta.venue_awal_id)?.nama || '-')}</div>
              <div><strong>Slot &amp; Giliran:</strong> Giliran #${semakPeserta.giliran_awal || '-'} · ${esc(semakPeserta.masa_slot || '-')}</div>
            </div>
            ${isPesertaFinalist(semakPeserta) ? `
              <button onclick="openFinalistSlipModal('${semakPeserta.peserta_id}')" class="px-4 py-2 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">★ Lihat / Cetak Slip QR Finalis</button>
            ` : !isKategoriFinalisConfirmed(semakPeserta.kategori_id) ? `
              <div class="p-2.5 rounded-lg bg-white border border-amber-300 text-[11px] text-amber-950 font-semibold">
                ⏳ Keputusan Finalis Pusingan Awal bagi kategori <strong>${esc(getKategori(semakPeserta.kategori_id).nama)}</strong> masih belum mendapat pengesahan rasmi Ketua Juri. Slip QR Finalis hanya dijana selepas disahkan.
              </div>
            ` : `
              <div class="text-[11px] text-slate-600 font-semibold">Slip QR &amp; Pas Finalis hanya akan dijana sekiranya penyertaan layak ke Pusingan Akhir.</div>
            `}
          </div>`;
        })() : `<div class="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">ID Peserta "${esc(ui.semakResultId)}" tidak ditemui.</div>`) : ''}
      </div>
    ` : ''}

    ${ui.daftarTab === 'finalis' ? renderFinalistCheckinTab() : ''}
    ${ui.daftarTab === 'esijil' ? renderEsijilKehadiranTab() : ''}
  </div>`;
}

// ==========================================================================
// PAKEJ B: MODUL SEMAK & MUAT TURUN E-SIJIL KEHADIRAN (A4 PDF 1 MUKA SURAT)
// ==========================================================================
function renderEsijilKehadiranTab() {
  const defaultEmail = ui.esijilEmailQuery || ui.visitorProfile?.email || '';
  const defaultKod = ui.esijilKodQuery || ui.visitorProfile?.kod_resit || '';
  const cleanEmail = defaultEmail.trim().toLowerCase();
  const cleanKod = defaultKod.trim().toUpperCase();
  const emailRecords = cleanEmail
    ? state.kehadiranVenue.filter(k => (k.email || '').trim().toLowerCase() === cleanEmail)
    : [];
  const matchedRecords = (cleanEmail && cleanKod)
    ? emailRecords.filter(k => String(k.kod_resit || '').trim().toUpperCase() === cleanKod)
    : [];
  const kodMismatch = Boolean(cleanEmail && emailRecords.length > 0 && cleanKod && matchedRecords.length === 0);
  const kodMissing = Boolean(cleanEmail && !cleanKod);

  const sampleVisitors = [];
  const seenEm = new Set();
  state.kehadiranVenue.forEach(k => {
    const em = String(k.email || '').trim().toLowerCase();
    if (em && !seenEm.has(em) && sampleVisitors.length < 3) {
      seenEm.add(em);
      sampleVisitors.push({ email: em, kod: k.kod_resit || 'KHD-1001' });
    }
  });

  return `
  <div class="space-y-6">
    <div class="academic-card p-5 sm:p-6 max-w-3xl space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700">e-Sijil Kehadiran Dalam Talian · Perlindungan Privasi 2-Faktor</span>
          <h3 class="font-heading font-extrabold text-lg text-[#111318]">Semak &amp; Muat Turun e-Sijil Kehadiran</h3>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 font-mono-code text-[11px] font-extrabold">${state.kehadiranVenue.length} Rekod Hadir</span>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">
        Atas faktor <strong>perlindungan privasi (PII)</strong>, masukkan <strong>E-mel Kehadiran</strong> bersama <strong>Kod Resit Kehadiran</strong> (cth: <code class="font-mono-code font-bold text-[#A16207]">KHD-1001</code>) yang dipaparkan semasa anda mendaftar masuk di <strong>Live Kolokium</strong> untuk menjana e-Sijil rasmi (PDF A4).
      </p>
      <form onsubmit="handleEsijilLookup(event)" class="grid sm:grid-cols-12 gap-2">
        <div class="sm:col-span-6">
          <label for="esijil-email-input" class="sr-only">Alamat E-mel Kehadiran</label>
          <input id="esijil-email-input" required type="email" value="${esc(defaultEmail)}" placeholder="E-mel kehadiran (cth: norhafizah@moe-dl.edu.my)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <div class="sm:col-span-3">
          <label for="esijil-kod-input" class="sr-only">Kod Resit Kehadiran</label>
          <input id="esijil-kod-input" required type="text" value="${esc(defaultKod)}" placeholder="Kod Resit (KHD-1001)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono-code text-sm uppercase font-bold focus:outline-none focus:ring-2 focus:ring-amber-400" />
        </div>
        <button type="submit" class="sm:col-span-3 px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs whitespace-nowrap">🎓 Semak e-Sijil</button>
      </form>
      ${sampleVisitors.length ? `
        <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span class="text-slate-600 font-medium">Ujian demo (padanan sah bertopeng):</span>
          ${sampleVisitors.map(sv => `
            <button type="button" onclick="ui.esijilEmailQuery='${escJsAttr(sv.email)}'; ui.esijilKodQuery='${escJsAttr(sv.kod)}'; renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-300 font-mono-code font-bold text-amber-950 transition">
              ${esc(maskEmailForPublic(sv.email))} · ${esc(sv.kod)}
            </button>
          `).join('')}
        </div>
      ` : ''}
    </div>

    ${cleanEmail ? (matchedRecords.length ? `
      <div class="space-y-4 max-w-4xl">
        <div class="academic-card p-4 bg-emerald-50/75 border-2 border-emerald-400 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs text-emerald-950">
            <div class="font-heading font-extrabold text-sm">✔ Pengesahan 2-Faktor Berjaya (${matchedRecords.length} Sesi Venue · Kod ${esc(cleanKod)})</div>
            <div>e-Sijil rasmi anda bagi <strong>${esc(state.edisiAktif.nama_program)} (${esc(state.edisiAktif.tahun)})</strong> sedia dimuat turun dalam format PDF 1 muka surat A4.</div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="btn-esijil-download-pdf" type="button" onclick="downloadEsijilPdf('${escJsAttr(cleanEmail)}', '${escJsAttr(cleanKod)}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download PDF e-Sijil (A4)</span>
            </button>
            <button type="button" onclick="printEsijil('${escJsAttr(cleanEmail)}', '${escJsAttr(cleanKod)}')" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Cetak e-Sijil (A4)</span>
            </button>
          </div>
        </div>

        <div id="esijil-preview-box">
          ${buildOfficialEsijilHtml(matchedRecords)}
        </div>
      </div>
    ` : kodMismatch || kodMissing ? `
      <div id="esijil-auth-blocked" class="academic-card p-6 max-w-3xl bg-red-50 border-2 border-red-300 text-xs text-red-950 space-y-2">
        <div class="font-heading font-extrabold text-sm">🔒 Pengesahan Kod Resit Kehadiran Tidak Sepadan</div>
        <p>Atas sebab perlindungan privasi data peribadi (PII), paparan e-Sijil hanya dibuka apabila <strong>E-mel</strong> dan <strong>Kod Resit Kehadiran</strong> (${esc(cleanKod || 'kosong')}) sepadan dengan rekod pendaftaran venue anda.</p>
      </div>
    ` : `
      <div class="academic-card p-6 max-w-3xl bg-amber-50 border border-amber-300 text-xs text-amber-950 space-y-2">
        <div class="font-heading font-extrabold text-sm">Tiada Rekod Kehadiran Ditemui bagi "${esc(defaultEmail)}"</div>
        <p>Sila pastikan anda telah mendaftar kehadiran ringkas semasa memasuki mana-mana venue di <strong>Live Kolokium</strong> menggunakan alamat e-mel yang sama.</p>
        <button type="button" onclick="navigate('live')" class="px-4 py-2 rounded-xl bg-[#111318] text-amber-300 font-extrabold text-xs">Buka Live Kolokium &amp; Daftar Hadir →</button>
      </div>
    `) : ''}
  </div>`;
}

function handleEsijilLookup(e) {
  e.preventDefault();
  ui.esijilEmailQuery = (document.getElementById('esijil-email-input')?.value || '').trim();
  ui.esijilKodQuery = (document.getElementById('esijil-kod-input')?.value || '').trim().toUpperCase();
  renderCurrentPage();
}

function buildOfficialEsijilHtml(records) {
  const ed = state.edisiAktif;
  const first = records[0];
  const serial = `SIJ-${getEditionShortPrefix()}-${String(first.id || '001').replace(/\D/g, '').padStart(3, '0')}`;
  const venueNames = Array.from(new Set(records.map(r => getVenue(r.venue_id)?.nama || r.venue_id)));
  const orgLine = [first.organisasi, first.daerah && first.daerah !== '—' ? first.daerah : '', first.negeri].filter(Boolean).join(', ');

  return `
  <div class="bg-white text-[#111318] rounded-2xl border-4 border-[#111318] overflow-hidden shadow-xl">
    <div class="perak-tristripe"></div>
    <div class="p-6 sm:p-9 relative">
      <div class="border-2 border-amber-400/80 rounded-xl p-6 sm:p-8 text-center space-y-5 relative overflow-hidden">
        <div class="flex flex-col items-center gap-2">
          <div class="w-16 h-16 rounded-2xl bg-[#111318] border-2 border-amber-400 flex items-center justify-center shadow">
            ${KALUMPANG_SVG(44, '#FACC15')}
          </div>
          <div class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#A16207]">${esc(ed.anjuran)}</div>
          <div class="text-[11px] font-semibold text-slate-600">${esc(ed.dikuasakan_oleh)}</div>
        </div>

        <div class="space-y-1">
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold tracking-wide text-[#111318]">SIJIL KEHADIRAN DIGITAL</h2>
          <div class="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p class="text-xs text-slate-600 pt-2">Dengan ini diperakui bahawa</p>
        </div>

        <div class="space-y-1 py-2">
          <div class="font-heading text-xl sm:text-2xl font-extrabold text-[#111318] uppercase tracking-tight">${esc(first.nama)}</div>
          <div class="text-xs font-bold text-[#A16207]">${esc(first.kategori)}</div>
          ${orgLine ? `<div class="text-xs text-slate-700 font-medium">${esc(orgLine)}</div>` : ''}
        </div>

        <div class="max-w-xl mx-auto space-y-2 text-xs text-slate-700 leading-relaxed">
          <p>telah menghadiri dan menyertai sesi pembentangan secara langsung dalam</p>
          <div class="font-heading font-extrabold text-base sm:text-lg text-[#111318]">${esc(ed.nama_program)} (${esc(ed.tahun)})</div>
          <p class="italic text-slate-600">"${esc(ed.tema)}"</p>
          <div class="text-[11px] font-bold text-slate-700">Tarikh: ${esc(ed.tarikh)} · Lokasi: ${esc(ed.lokasi_utama)}</div>
          <div class="pt-1 flex flex-wrap justify-center gap-1.5">
            ${venueNames.map(vn => `<span class="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-300 text-amber-950 font-bold text-[10px]">✔ ${esc(vn)}</span>`).join('')}
          </div>
        </div>

        <div class="pt-6 mt-4 border-t border-slate-200 grid grid-cols-3 gap-4 items-end text-left">
          <div class="text-center space-y-1">
            <div class="h-10 border-b border-slate-400 w-36 mx-auto"></div>
            <div class="font-heading font-bold text-[11px] text-[#111318]">Pengarah Pendidikan</div>
            <div class="text-[10px] text-slate-500">Jabatan Pendidikan Negeri Perak</div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="p-1 bg-white border border-slate-200 rounded-lg scale-90">${MOCK_QR_SVG(serial)}</div>
            <div class="font-mono-code text-[10px] font-extrabold text-[#A16207]">${esc(serial)}</div>
            <div class="text-[9px] text-slate-500">Sijil Dijana Komputer · Sah Disemak</div>
          </div>
          <div class="text-center space-y-1">
            <div class="h-10 border-b border-slate-400 w-36 mx-auto"></div>
            <div class="font-heading font-bold text-[11px] text-[#111318]">Pegawai Pendidikan Daerah</div>
            <div class="text-[10px] text-slate-500">PPD Perak Tengah</div>
          </div>
        </div>
      </div>
    </div>
    <div class="perak-tristripe"></div>
  </div>`;
}

function downloadEsijilPdf(emailKey, kodResit = '') {
  const cleanKod = String(kodResit || '').trim().toUpperCase();
  const recs = state.kehadiranVenue.filter(k =>
    (k.email || '').trim().toLowerCase() === emailKey &&
    (!cleanKod || String(k.kod_resit || '').trim().toUpperCase() === cleanKod)
  );
  if (!recs.length) {
    showToast('Pengesahan e-mel dan kod resit kehadiran diperlukan.', 'error');
    return;
  }
  const serial = `SIJ-${getEditionShortPrefix()}-${String(recs[0].id || '001').replace(/\D/g, '').padStart(3, '0')}`;
  const filename = `eSijil_Kehadiran_${serial}.pdf`;
  const sourceEl = document.getElementById('esijil-preview-box');
  const btn = document.getElementById('btn-esijil-download-pdf');
  recordAudit('ESIJIL', 'MUAT_TURUN_ESIJIL', `Pengunjung ${recs[0].nama} (${emailKey}) memuat turun ${filename}.`);
  if (typeof window.html2pdf === 'function' && sourceEl) {
    if (btn) { btn.disabled = true; btn.innerHTML = '<span>⏳ Menjana PDF e-Sijil (A4)...</span>'; }
    exportSinglePageA4Pdf(sourceEl, filename, 10)
      .then(() => showToast(`🎓 e-Sijil "${filename}" (1 muka surat A4) berjaya dimuat turun!`))
      .catch(() => showToast(`Gunakan butang "Cetak e-Sijil (A4)" → Save as PDF untuk simpan "${filename}".`, 'warn'))
      .finally(() => {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i data-lucide="file-down" class="w-4 h-4"></i><span>Download PDF e-Sijil (A4)</span>'; refreshIcons(); }
      });
  } else {
    printEsijil(emailKey);
  }
}

function printEsijil(emailKey, kodResit = '') {
  const cleanKod = String(kodResit || '').trim().toUpperCase();
  const recs = state.kehadiranVenue.filter(k =>
    (k.email || '').trim().toLowerCase() === emailKey &&
    (!cleanKod || String(k.kod_resit || '').trim().toUpperCase() === cleanKod)
  );
  if (!recs.length) {
    showToast('Pengesahan e-mel dan kod resit kehadiran diperlukan.', 'error');
    return;
  }
  const printHost = document.getElementById('print-mc-sheet');
  if (printHost) printHost.innerHTML = buildOfficialEsijilHtml(recs);
  showToast(`🖨 Menghantar e-Sijil Kehadiran bagi ${recs[0].nama} ke pencetak A4!`);
  setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
}

function renderFinalistCheckinTab() {
  const allFinalis = state.peserta.filter(p => isPesertaFinalist(p));
  const hadirList = allFinalis.filter(p => p.hadir_akhir);
  const laporDiriList = allFinalis.filter(p => !p.hadir_akhir && p.lapor_diri_akhir);
  const belumList = allFinalis.filter(p => !p.hadir_akhir && !p.lapor_diri_akhir);
  const activeKats = state.kategori.filter(k => state.peserta.some(p => p.kategori_id === k.kategori_id));
  const unconfirmedKats = activeKats.filter(k => !isKategoriFinalisConfirmed(k.kategori_id));
  const v6 = state.venues.find(v => v.isDewanBesar) || state.venues[0];
  const demoCode = v6?.kod_finalis_hari_ini || 'FIN-V6-27';

  return `
  <div class="space-y-4">
    <!-- Status Pengesahan Keputusan Finalis Ikut Kategori -->
    <div class="academic-card p-4 bg-[#F8F7F4] flex flex-wrap items-center justify-between gap-2 text-xs">
      <div class="font-heading font-bold text-[#111318]">Status Pengesahan Finalis (Oleh Ketua Juri):</div>
      <div class="flex flex-wrap gap-1.5">
        ${activeKats.map(k => {
          const ok = isKategoriFinalisConfirmed(k.kategori_id);
          return `<span class="px-2.5 py-1 rounded-full font-bold text-[11px] border ${ok ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-amber-100 text-amber-950 border-amber-300'}">${ok ? '✔' : '⏳'} ${esc(k.nama)} (${ok ? 'Disahkan · Buka Lapor Diri' : 'Belum Keputusan Finalis'})</span>`;
        }).join('')}
      </div>
    </div>

    ${unconfirmedKats.length ? `
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950">
        ⏳ <strong>Nota:</strong> Kategori <strong>${unconfirmedKats.map(k => esc(k.nama)).join(', ')}</strong> masih belum mendapat keputusan rasmi finalis daripada Ketua Juri. Daftar kehadiran finalis bagi kategori tersebut hanya akan dibuka selepas pengesahan Ketua Juri.
      </div>
    ` : ''}

  <div class="grid lg:grid-cols-12 gap-6">
    <!-- Borang Pengesahan Kehadiran Finalis (Hari Kejadian) -->
    <form onsubmit="handleFinalistCheckinSubmit(event)" class="lg:col-span-6 academic-card overflow-hidden h-fit">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          ${KALUMPANG_SVG(30, '#FACC15')}
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Pusingan Akhir · Tarikh Hari Kejadian: ${esc(state.edisiAktif.tarikh_hari_akhir || '13 Ogos 2027')}</div>
            <h3 class="font-heading font-extrabold text-base">Daftar Lapor Diri Kehadiran Finalis</h3>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full ${allFinalis.length ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300' : 'bg-amber-500/20 border border-amber-400/50 text-amber-200'} text-[10px] font-bold">
          ${allFinalis.length ? 'KAUNTER DIBUKA' : 'MENUNGGU KEPUTUSAN'}
        </span>
      </div>

      <div class="p-5 space-y-4">
        ${allFinalis.length ? `
          <p class="text-xs text-slate-600 leading-relaxed">
            Khusus untuk <strong>Finalis yang telah disahkan oleh Ketua Juri</strong>. Masukkan <strong>ID Peserta Finalis</strong> dan <strong>Kod Kehadiran Venue Hari Kejadian</strong> untuk melapor diri. Rekod lapor diri anda akan terus naik ke kaunter <strong>Urusetia Venue</strong> — sebaik Urusetia Venue mengesahkan kehadiran anda, barulah borang penjurian finalis dibuka kepada panel Juri Finalis.
          </p>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">1. ID Peserta Finalis (Disahkan Ketua Juri) *</label>
            <input id="fin-peserta-id" required type="text" placeholder="Contoh: ${esc(belumList[0]?.peserta_id || allFinalis[0]?.peserta_id || 'KOL27-IN-003')}" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono-code text-sm uppercase focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
            ${belumList.length ? `
              <div class="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
                <span class="text-slate-500">Cuba klik ID finalis belum lapor diri:</span>
                ${belumList.slice(0, 4).map(p => `
                  <button type="button" onclick="document.getElementById('fin-peserta-id').value='${p.peserta_id}'; document.getElementById('fin-venue-kod').value='${esc(demoCode)}';"
                    class="px-2 py-0.5 rounded bg-amber-50 hover:bg-amber-100 border border-amber-300 font-mono-code font-bold text-amber-950 transition">
                    ${esc(p.peserta_id)}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">2. Venue Pusingan Akhir *</label>
              <select id="fin-venue-id" class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
                ${state.venues.map(v => `<option value="${v.venue_id}" ${v.venue_id === 'V6' ? 'selected' : ''}>${esc(v.kod)} — ${esc(v.lokasi)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">3. Kod Kehadiran Venue (Hari Ini) *</label>
              <input id="fin-venue-kod" required type="text" placeholder="Cth: ${esc(demoCode)}" class="w-full px-3 py-2.5 rounded-xl border-2 border-[#111318] font-mono-code text-sm font-bold uppercase focus:outline-none focus:ring-2 focus:ring-amber-400" />
              <div class="text-[10px] text-slate-500 mt-1">Kod demo kaunter Dewan Besar (V6): <strong class="font-mono-code text-[#A16207]">${esc(demoCode)}</strong></div>
            </div>
          </div>

          <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2">
            <i data-lucide="badge-check" class="w-4 h-4"></i>
            <span>Hantar Lapor Diri ke Urusetia Venue</span>
          </button>
        ` : `
          <div class="p-6 rounded-xl bg-amber-50 border-2 border-amber-300 text-center space-y-2">
            <div class="text-2xl">⏳</div>
            <div class="font-heading font-extrabold text-sm text-[#111318]">Masih Belum Mendapat Keputusan Finalis</div>
            <p class="text-xs text-slate-600">Tiada kategori yang telah disahkan senarai finalisnya oleh Ketua Juri setakat ini. Borang daftar kehadiran finalis akan dibuka sebaik sahaja Ketua Juri mengesahkan senarai finalis.</p>
          </div>
        `}
      </div>
    </form>

    <!-- Status Senarai Finalis Hari Kejadian -->
    <div class="lg:col-span-6 academic-card overflow-hidden flex flex-col">
      <div class="px-5 py-4 bg-[#111318] text-white flex items-center justify-between gap-2">
        <div>
          <h3 class="font-heading font-bold text-sm">Status Kehadiran Finalis Disahkan (${hadirList.length} Disahkan · ${laporDiriList.length} Lapor Diri / ${allFinalis.length})</h3>
          <p class="text-[11px] text-slate-300">Hanya finalis daripada kategori yang telah disahkan Ketua Juri dipaparkan.</p>
        </div>
        <span class="font-mono-code text-xs px-2.5 py-1 rounded bg-amber-400 text-[#111318] font-extrabold">${esc(state.edisiAktif.tarikh_hari_akhir || '13 Ogos 2027')}</span>
      </div>
      <div class="divide-y divide-slate-100 max-h-[430px] overflow-y-auto">
        ${allFinalis.length ? allFinalis.map(p => `
          <div class="p-3.5 flex items-center justify-between gap-3 ${p.hadir_akhir ? 'bg-emerald-50/50' : p.lapor_diri_akhir ? 'bg-amber-50/60' : 'bg-white'}">
            <div class="flex items-center gap-3 min-w-0">
              ${getAvatarHtml(p, 'w-10 h-10')}
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="font-mono-code text-xs font-bold text-[#A16207]">${esc(p.peserta_id)}</span>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">${esc(getKategori(p.kategori_id).kod)}</span>
                </div>
                <div class="font-heading font-bold text-xs text-[#111318] truncate">${esc(p.nama_ketua)}</div>
                <div class="text-[11px] text-slate-500 truncate">${esc(p.tajuk)}</div>
              </div>
            </div>
            <div class="text-right shrink-0">
              ${p.hadir_akhir
                ? `<span class="inline-block px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✔ DISAHKAN URUSETIA · ${esc(p.masa_hadir_akhir)}</span>`
                : p.lapor_diri_akhir
                  ? `<span class="inline-block px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300 text-[10px] font-extrabold">📋 Lapor Diri (${esc(p.masa_lapor_diri || '')}) · Tunggu Urusetia</span>`
                  : `<span class="inline-block px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">⏳ Belum Tiba</span>`}
            </div>
          </div>
        `).join('') : `
          <div class="p-8 text-center text-xs text-slate-500">⏳ Masih belum ada keputusan finalis yang disahkan oleh Ketua Juri.</div>
        `}
      </div>
    </div>
  </div>
  </div>`;
}

function handleFinalistCheckinSubmit(e) {
  e.preventDefault();
  const pid = (document.getElementById('fin-peserta-id').value || '').trim().toUpperCase();
  const venueId = document.getElementById('fin-venue-id').value;
  const kodInput = (document.getElementById('fin-venue-kod').value || '').trim().toUpperCase();

  const p = getPeserta(pid);
  if (!p) {
    showToast(`ID Peserta "${pid}" tidak ditemui dalam rekod sistem.`, 'error');
    return;
  }
  if (!isKategoriFinalisConfirmed(p.kategori_id)) {
    showToast(`⏳ Keputusan finalis bagi kategori "${getKategori(p.kategori_id).nama}" masih belum mendapat pengesahan rasmi Ketua Juri.`, 'warn');
    return;
  }
  if (!isPesertaFinalist(p)) {
    showToast(`Maaf, ${p.nama_ketua} (${pid}) tidak tersenarai sebagai Finalis Pusingan Akhir yang disahkan.`, 'warn');
    return;
  }

  const v = getVenue(venueId);
  const expectedCode = (v?.kod_finalis_hari_ini || `FIN-${venueId}-27`).toUpperCase();
  if (kodInput !== expectedCode) {
    showToast(`Kod Kehadiran Venue tidak sah. Sila dapatkan kod hari kejadian daripada Urusetia ${v?.kod || ''} (demo: ${expectedCode}).`, 'error');
    return;
  }
  if (p.hadir_akhir) {
    showToast(`${p.nama_ketua} (${pid}) telah pun disahkan hadir oleh Urusetia Venue pada ${p.masa_hadir_akhir}.`, 'warn');
    return;
  }
  if (p.lapor_diri_akhir) {
    showToast(`${p.nama_ketua} (${pid}) sudah melapor diri pada ${p.masa_lapor_diri}. Sila tunggu pengesahan Urusetia Venue di kaunter.`, 'warn');
    return;
  }

  registerFinalistSelfArrival(p.peserta_id, venueId);
}

function registerFinalistSelfArrival(pesertaId, venueId) {
  const p = getPeserta(pesertaId);
  const v = getVenue(venueId);
  if (!p || !v) return;
  p.lapor_diri_akhir = true;
  p.venue_akhir_id = venueId;
  p.masa_lapor_diri = formatNowTime();
  p.tarikh_hadir_akhir = state.edisiAktif.tarikh_hari_akhir || `13 Ogos ${state.edisiAktif.tahun}`;
  recordAudit('KEHADIRAN_FINALIS', 'LAPOR_DIRI_FINALIS', `${p.nama_ketua} (${p.peserta_id}) menghantar lapor diri di ${v.kod} — menunggu pengesahan Urusetia Venue.`);
  renderCurrentPage();
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-6 flex items-center justify-between gap-3">
      <div class="flex items-center gap-3">
        ${KALUMPANG_SVG(34, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">📋 Lapor Diri Direkodkan · Menunggu Pengesahan Urusetia</div>
          <h3 class="font-heading font-extrabold text-lg">Lapor Diri Pusingan Akhir Dihantar</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <div class="p-6 space-y-4">
      <div class="flex items-center gap-4 p-4 rounded-xl bg-sky-50 border border-sky-300">
        ${getAvatarHtml(p, 'w-14 h-14')}
        <div class="space-y-1">
          <span class="font-mono-code text-xs font-extrabold px-2.5 py-0.5 rounded bg-[#111318] text-amber-300">${esc(p.peserta_id)} · MENUNGGU PENGESAHAN URUSETIA</span>
          <h4 class="font-heading font-bold text-base text-[#111318]">${esc(p.nama_ketua)}</h4>
          <p class="text-xs text-slate-700">${esc(p.tajuk)}</p>
          <div class="text-[11px] font-bold text-sky-900">📋 Lapor diri di ${esc(v.nama)} (${esc(v.lokasi)}) · ${esc(p.masa_lapor_diri)}</div>
        </div>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">
        Rekod lapor diri anda kini muncul di bahagian atas skrin <strong>Urusetia Venue</strong>. Sebaik <strong>Urusetia Venue mengesahkan kehadiran anda</strong> di kaunter, giliran pembentangan dan <strong>borang penjurian pada ruangan Juri Finalis akan terbuka secara automatik</strong>.
      </p>
      <div class="flex justify-end"><button onclick="closeModal()" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-bold">Faham &amp; Tutup</button></div>
    </div>
  `);
}

function confirmFinalistPresence(pesertaId, venueId, kaedah = 'KAUNTER_URUSETIA') {
  const p = getPeserta(pesertaId);
  const v = getVenue(venueId);
  if (!p || !v) return;
  if (!isKategoriFinalisConfirmed(p.kategori_id)) {
    showToast(`⏳ Tidak dapat sahkan kehadiran: Keputusan finalis kategori "${getKategori(p.kategori_id).nama}" belum disahkan Ketua Juri.`, 'warn');
    return;
  }
  if (!isPesertaFinalist(p)) {
    showToast(`${p.nama_ketua} (${p.peserta_id}) bukan finalis sah untuk Pusingan Akhir.`, 'warn');
    return;
  }

  const actor = getSsoUser();
  p.lapor_diri_akhir = true;
  if (!p.masa_lapor_diri) p.masa_lapor_diri = formatNowTime();
  p.hadir_akhir = true;
  p.venue_akhir_id = venueId;
  p.masa_hadir_akhir = formatNowTime();
  p.tarikh_hadir_akhir = state.edisiAktif.tarikh_hari_akhir || `13 Ogos ${state.edisiAktif.tahun}`;
  p.kaedah_hadir_akhir = kaedah;
  p.disahkan_hadir_oleh = `${actor.nama} (${hasRole('SUPER_ADMIN') ? 'Super Admin' : 'Urusetia Venue'})`;

  recordAudit('KEHADIRAN_FINALIS', 'SAH_HADIR_FINALIS', `${p.disahkan_hadir_oleh} mengesahkan kehadiran finalis ${p.nama_ketua} (${p.peserta_id}) di ${v.kod} — penjurian finalis dibuka.`);
  notifyEmailFinalistCheckedIn(p, v);
  renderCurrentPage();
  showToast(`✔ Kehadiran finalis ${p.nama_ketua} (${p.peserta_id}) disahkan oleh Urusetia ${v.kod}! Penjurian kini terbuka di ruangan Juri Finalis.`);
}

function revokeFinalistPresence(pesertaId) {
  if (!hasRole('URUSETIA_VENUE', 'SUPER_ADMIN')) return;
  const p = getPeserta(pesertaId);
  if (!p) return;
  if ((p.markah_akhir_juri || []).length > 0) {
    showToast(`Tidak boleh batal kehadiran ${p.peserta_id} kerana markah Pusingan Akhir sudah direkodkan.`, 'warn');
    return;
  }
  p.hadir_akhir = false;
  p.masa_hadir_akhir = '';
  p.disahkan_hadir_oleh = '';
  recordAudit('KEHADIRAN_FINALIS', 'BATAL_SAH_HADIR', `Pengesahan kehadiran finalis ${p.peserta_id} dibatalkan oleh Urusetia Venue.`);
  renderCurrentPage();
  showToast(`Pengesahan kehadiran ${p.peserta_id} dibatalkan — penjurian finalis dikunci semula.`, 'warn');
}

function regenerateVenueFinalistCode(venueId) {
  const v = getVenue(venueId);
  if (!v) return;
  const rand = Math.floor(100 + Math.random() * 899);
  v.kod_finalis_hari_ini = `FIN-${venueId}-${rand}`;
  recordAudit('URUSETIA_VENUE', 'JANA_KOD_FINALIS', `Kod kehadiran finalis ${v.kod} dikemaskini ke ${v.kod_finalis_hari_ini}.`);
  renderCurrentPage();
  showToast(`Kod Kehadiran Finalis baharu bagi ${v.kod}: ${v.kod_finalis_hari_ini}`);
}

function handleCounterFinalistCodeSubmit(e, venueId) {
  e.preventDefault();
  const inp = document.getElementById('urusetia-fin-id');
  const pid = (inp?.value || '').trim().toUpperCase();
  const p = getPeserta(pid);
  if (!p) { showToast(`ID Finalis "${pid}" tidak ditemui.`, 'error'); return; }
  if (!isKategoriFinalisConfirmed(p.kategori_id)) {
    showToast(`⏳ Keputusan finalis bagi kategori "${getKategori(p.kategori_id).nama}" masih belum disahkan oleh Ketua Juri.`, 'warn');
    return;
  }
  if (!isPesertaFinalist(p)) { showToast(`${p.nama_ketua} bukan peserta Finalis Pusingan Akhir yang disahkan.`, 'warn'); return; }
  if (p.hadir_akhir) { showToast(`${p.nama_ketua} sudah disahkan hadir pada ${p.masa_hadir_akhir}.`, 'warn'); return; }
  confirmFinalistPresence(pid, venueId, 'KAUNTER_URUSETIA');
}

function addAhliRow(containerId = 'ahli-container', katId = ui.daftarKategori) {
  const box = document.getElementById(containerId);
  if (!box) return;
  const kat = getKategori(katId);
  const maksTotal = getKategoriMaxMembers(kat);
  const maxExtra = Math.max(0, maksTotal - 1);
  const currentRows = box.querySelectorAll('.ahli-row').length;
  if (currentRows >= maxExtra) {
    showToast(`Had maksimum bagi kategori ${kat.nama} ialah ${maksTotal} orang (${maxExtra} ahli tambahan).`, 'warn');
    return;
  }
  const nextNum = currentRows + 1;
  if (containerId === 'ahli-container') ui.daftarAhliCount = nextNum;
  const row = document.createElement('div');
  row.className = 'ahli-row grid sm:grid-cols-12 gap-2 items-center p-2 rounded-xl bg-[#F8F7F4] border border-slate-200';
  row.innerHTML = `
    <div class="sm:col-span-2 flex items-center gap-1.5">
      <img src="${makePortraitSvg(`A${nextNum}`)}" alt="Foto Ahli #${nextNum}" class="ahli-photo-preview w-9 h-9 rounded-full object-cover object-top border border-amber-400 bg-[#111318] shrink-0" />
      <label class="cursor-pointer px-2 py-1.5 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-[10px] font-bold text-[#111318] whitespace-nowrap" title="Muat naik gambar ahli">
        📷 Foto
        <input type="file" accept="image/*" onchange="handleAhliRowPhotoUpload(this)" class="hidden" />
      </label>
      <input type="hidden" name="ahli_gambar" value="" />
    </div>
    <input type="text" name="ahli_nama" placeholder="Nama Penuh Ahli #${nextNum} (Pilihan)" class="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
    <input type="email" name="ahli_email" placeholder="E-mel SSO Ahli #${nextNum} (Paparan Sahaja)" class="sm:col-span-4 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
    <button type="button" onclick="removeAhliRow(this)" class="sm:col-span-1 px-2.5 py-2 rounded-lg bg-white hover:bg-red-100 border border-slate-200 text-slate-600 hover:text-red-700 text-xs font-bold">✕</button>`;
  box.appendChild(row);
}

function handleAhliRowPhotoUpload(input) {
  const file = input?.files?.[0];
  if (!file) return;
  const chk = validateSafeImageFile(file, 5);
  if (!chk.ok) {
    showToast(chk.msg, 'warn');
    input.value = '';
    return;
  }
  const row = input.closest('.ahli-row');
  if (!row) return;
  compressUploadedImageFile(file, 512, 0.85).then(dataUrl => {
    const hidden = row.querySelector('input[name="ahli_gambar"]');
    const img = row.querySelector('.ahli-photo-preview');
    if (hidden) hidden.value = dataUrl;
    if (img) img.src = dataUrl;
    if (row.closest('#ahli-container')) persistDaftarDraft();
    showToast(`Foto ahli "${file.name}" dimuat naik!`);
  }).catch(() => showToast('Gagal memproses gambar ahli.', 'error'));
}

function handleUploadMemberPhoto(e, pesertaId, memberIdx) {
  const file = e.target?.files?.[0];
  const p = getPeserta(pesertaId);
  if (!file || !p) return;
  const chk = validateSafeImageFile(file, 5);
  if (!chk.ok) {
    showToast(chk.msg, 'warn');
    if (e.target) e.target.value = '';
    return;
  }
  compressUploadedImageFile(file, 640, 0.85).then(dataUrl => {
    if (!Array.isArray(p.ahli_detail) || !p.ahli_detail.length) {
      p.ahli_detail = getTeamMembersNormalized(p);
    }
    if (p.ahli_detail[memberIdx]) {
      p.ahli_detail[memberIdx].gambar_url = dataUrl;
      recordAudit('URUSETIA_VENUE', 'KEMASKINI_GAMBAR_AHLI', `Gambar ahli pasukan ${p.ahli_detail[memberIdx].nama} (${p.peserta_id}) dikemaskini.`);
      renderCurrentPage();
      showToast(`Gambar ahli ${p.ahli_detail[memberIdx].nama} berjaya dikemaskini!`);
    }
  }).catch(() => showToast('Gagal memproses gambar ahli.', 'error'));
}

function removeAhliRow(btn) {
  const row = btn?.closest('.ahli-row');
  const box = row?.parentElement;
  if (row) row.remove();
  if (box && box.id === 'ahli-container') {
    ui.daftarAhliCount = box.querySelectorAll('.ahli-row').length;
  }
}

function syncParticipantSsoAccounts(pesertaObj) {
  const pid = pesertaObj.peserta_id;
  const emailKetua = (pesertaObj.email_ketua || '').trim().toLowerCase();
  let ketuaProfileId = '';
  let firstAhliProfileId = '';

  if (emailKetua) {
    let existing = state.ssoProfiles.find(u => (u.email || '').toLowerCase() === emailKetua && u.peserta_id === pid);
    if (!existing) {
      ketuaProfileId = `peserta_ketua_${pid}`;
      state.ssoProfiles.push({
        id: ketuaProfileId,
        nama: pesertaObj.nama_ketua,
        email: emailKetua,
        peranan: ['PESERTA_KETUA'],
        juri_gelaran: 'Ketua Pembentang',
        label: `Peserta (Ketua) · ${pesertaObj.nama_ketua} (${pid} · Edit 3×)`,
        organisasi: pesertaObj.organisasi,
        no_tel: pesertaObj.no_tel || '',
        peserta_id: pid,
        assignedVenues: [],
        assignedKategori: [],
        status_aktif: true
      });
    } else {
      ketuaProfileId = existing.id;
      existing.nama = pesertaObj.nama_ketua;
      existing.organisasi = pesertaObj.organisasi;
    }
  }

  // Daftar akaun SSO Paparan Sahaja untuk setiap ahli kumpulan
  (pesertaObj.ahli_detail || []).forEach((ahli, idx) => {
    const aEmail = (ahli.email || '').trim().toLowerCase();
    if (!aEmail || aEmail === emailKetua) return;
    let ex = state.ssoProfiles.find(u => (u.email || '').toLowerCase() === aEmail && u.peserta_id === pid);
    if (!ex) {
      const aid = `peserta_ahli_${pid}_${idx + 1}_${String(Date.now()).slice(-3)}`;
      state.ssoProfiles.push({
        id: aid,
        nama: ahli.nama || `Ahli #${idx + 1}`,
        email: aEmail,
        peranan: ['PESERTA_AHLI'],
        juri_gelaran: 'Ahli Kumpulan',
        label: `Peserta (Ahli) · ${ahli.nama || aEmail} (${pid} · Paparan Sahaja)`,
        organisasi: pesertaObj.organisasi,
        no_tel: '',
        peserta_id: pid,
        assignedVenues: [],
        assignedKategori: [],
        status_aktif: true
      });
      if (!firstAhliProfileId) firstAhliProfileId = aid;
    } else {
      ex.nama = ahli.nama || ex.nama;
      if (!firstAhliProfileId) firstAhliProfileId = ex.id;
    }
  });

  return { ketuaProfileId, firstAhliProfileId };
}

function updateDaftarAkuanUi(isChecked) {
  const badge = document.getElementById('reg-akuan-badge');
  const card = document.getElementById('reg-akuan-card');
  if (card) card.classList.remove('border-red-600', 'ring-2', 'ring-red-400');
  if (badge) {
    if (isChecked) {
      badge.className = 'p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-[11px] text-emerald-200 font-bold';
      badge.innerHTML = '✔ Pengesahan &amp; Pengakuan Syarat Kertas Konsep telah ditandakan.';
    } else {
      badge.className = 'p-3 rounded-xl bg-amber-500/15 border border-amber-400/50 text-[11px] text-amber-200 font-semibold';
      badge.innerHTML = '⚠ Sila tandakan kotak <strong>Pengesahan &amp; Pengakuan Rasmi (Bahagian 4)</strong> sebelum menghantar pendaftaran.';
    }
  }
}

function handleDaftarSubmit(e) {
  e.preventDefault();
  if (state.edisiAktif.status_pendaftaran === 'TUTUP') {
    showToast('🔒 Pendaftaran baharu telah ditutup oleh penganjur.', 'error');
    renderCurrentPage();
    return;
  }
  captureDaftarDraftFromDom();
  if (!validateDaftarStep(1)) { ui.daftarStep = 1; renderCurrentPage(); return; }
  if (!validateDaftarStep(2)) { ui.daftarStep = 2; renderCurrentPage(); return; }

  const akuanChk = document.getElementById('f-pengakuan-syarat');
  if (!akuanChk || !akuanChk.checked) {
    ui.daftarStep = 4;
    const card = document.getElementById('reg-akuan-card');
    if (card) {
      card.classList.add('border-red-600', 'ring-2', 'ring-red-400');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    showToast('Sila tandakan kotak Pengesahan & Pengakuan Rasmi (Langkah 4) terlebih dahulu sebelum menghantar pendaftaran!', 'error');
    return;
  }

  const kat = getKategori(ui.daftarKategori);
  const katMode = getKategoriModeBadge(kat);
  const d = ui.daftarDraft;
  const nama = (d.nama || '').trim();
  const emailKetua = (d.email || '').trim().toLowerCase();
  const tajukClean = (d.tajuk || '').trim();

  // Halang pendaftaran pendua (e-mel ketua dalam kategori sama ATAU tajuk sama)
  const dup = state.peserta.find(p =>
    p.status_semakan !== 'TARIK_DIRI' &&
    p.status_semakan !== 'DIBATALKAN' &&
    (
      ((p.email_ketua || '').trim().toLowerCase() === emailKetua && p.kategori_id === kat.kategori_id) ||
      ((p.tajuk || '').trim().toLowerCase() === tajukClean.toLowerCase())
    )
  );
  if (dup) {
    showToast(`⚠ Pendaftaran pendua dikesan (${dup.peserta_id} — ${dup.nama_ketua}). Sila gunakan Portal Peserta untuk menyunting penyertaan sedia ada.`, 'error');
    return;
  }

  const existingInKat = state.peserta.filter(p => p.kategori_id === kat.kategori_id).length;
  const newId = `${getEditionShortPrefix()}-${kat.kod}-${String(existingInKat + 1).padStart(3, '0')}`;
  const noTel = (d.tel || '').trim();
  const org = (d.org || '').trim();
  const kodOrg = (ui.daftarOrgKod || '').trim().toUpperCase();
  const daerah = (ui.daftarOrgDaerah || '').trim();
  const negeri = (ui.daftarOrgNegeri || '').trim();
  const jenisOrg = ui.daftarJenisOrg || 'Guru / Warga Sekolah';

  const ahliDetail = [];
  if (!katMode.isIndividu) {
    (d.ahli_rows || []).forEach(a => {
      const aNama = (a.nama || '').trim();
      const aEmail = (a.email || '').trim().toLowerCase();
      const aImg = (a.gambar_url || '').trim();
      if (aNama || aEmail) {
        ahliDetail.push({ nama: aNama || aEmail.split('@')[0], email: aEmail, gambar_url: aImg });
      }
    });
  }

  const matchedVenue = state.venues.find(v => v.kategori_id === kat.kategori_id) || state.venues[0];
  const initialStatus = state.edisiAktif.mod_kelulusan_daftar === 'AUTO_LULUS' ? 'DILULUSKAN' : 'MENUNGGU';
  const newPeserta = {
    peserta_id: newId,
    qr_token: generateSecureCode('QR', 8),
    kategori_id: kat.kategori_id,
    venue_awal_id: matchedVenue?.venue_id || 'V1',
    giliran_awal: existingInKat + 1,
    masa_slot: '11:30 – 11:50 AM',
    nama_ketua: nama,
    email_ketua: emailKetua,
    no_tel: noTel,
    gambar_url: ui.daftarPhotoDataUrl,
    ahli: ahliDetail.map(a => a.nama),
    ahli_detail: ahliDetail,
    jenis_org: jenisOrg,
    kod_org: kodOrg,
    organisasi: org,
    daerah,
    negeri,
    tajuk: tajukClean,
    butiran_led: (d.butiran_led || '').trim(),
    abstrak: (d.abstrak || '').trim(),
    persetujuan_repositari: d.akses_repo || 'AWAM',
    status_semakan: initialStatus,
    pengakuan_syarat: true,
    tarikh_pengakuan: formatNowTime(),
    layak_akhir: false,
    edit_count: 0,
    maks_edit: 3,
    sejarah_edit: [],
    markah_awal_juri: [],
    markah_akhir_juri: []
  };
  clearDaftarDraft(false);

  state.peserta.unshift(newPeserta);
  const ssoIds = syncParticipantSsoAccounts(newPeserta);
  recordAudit('PENDAFTARAN', 'DAFTAR_PESERTA_SSO', `${nama} (${newId}) mendaftar kategori ${kat.nama} · Status: ${initialStatus} · Pengakuan syarat disahkan · Auto-SSO diaktifkan (${1 + ahliDetail.filter(a => a.email).length} akaun).`);
  notifyEmailParticipantRegistered(newPeserta, 'BORANG_AWAM');

  // Reset draf foto selepas berjaya
  ui.daftarPhotoDataUrl = '';
  ui.daftarPhotoName = '';
  renderChrome();
  showToast(
    initialStatus === 'MENUNGGU'
      ? `✔ Pendaftaran ${newId} diterima & dihantar untuk semakan Ketua Urusetia! Akses Google SSO Portal Peserta telah diaktifkan.`
      : `✔ Pendaftaran ${newId} berjaya! Akses Google SSO Portal Peserta telah diaktifkan secara automatik.`
  );
  showRegistrationSlip(newId, ssoIds);
  renderCurrentPage();
}

function handleSemakStatus() {
  ui.semakResultId = (document.getElementById('semak-id-input')?.value || '').trim().toUpperCase();
  renderCurrentPage();
}

function showRegistrationSlip(pesertaId, ssoIds = null) {
  const p = getPeserta(pesertaId);
  if (!p) return;
  const kat = getKategori(p.kategori_id);
  const ketuaAcc = ssoIds?.ketuaProfileId
    ? state.ssoProfiles.find(u => u.id === ssoIds.ketuaProfileId)
    : state.ssoProfiles.find(u => u.peserta_id === p.peserta_id && u.peranan.includes('PESERTA_KETUA'));
  const ahliAcc = ssoIds?.firstAhliProfileId
    ? state.ssoProfiles.find(u => u.id === ssoIds.firstAhliProfileId)
    : state.ssoProfiles.find(u => u.peserta_id === p.peserta_id && u.peranan.includes('PESERTA_AHLI'));

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-6 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        ${KALUMPANG_SVG(36, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Slip Pengesahan Rasmi · ${esc(state.edisiAktif.nama_program)} (${esc(state.edisiAktif.tahun)})</div>
          <h3 class="font-heading font-extrabold text-lg">Pendaftaran Berjaya &amp; SSO Diaktifkan</h3>
          <div class="text-[11px] text-slate-300 mt-0.5">${esc(state.edisiAktif.anjuran)}</div>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
    </div>
    <div class="p-6 space-y-4">
      <div class="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
        <div class="flex items-center gap-3 shrink-0">
          ${getAvatarHtml(p, 'w-16 h-16')}
          ${isPesertaFinalist(p) ? `<div class="p-1.5 bg-white rounded-xl border border-slate-200 shadow-sm">${MOCK_QR_SVG(p.peserta_id)}</div>` : ''}
        </div>
        <div class="space-y-1 text-center sm:text-left min-w-0">
          <span class="font-mono-code text-base font-extrabold px-3 py-0.5 rounded-lg bg-[#111318] text-amber-300 inline-block">${esc(p.peserta_id)}</span>
          <h4 class="font-heading font-bold text-sm text-[#111318]">${esc(p.tajuk)}</h4>
          <p class="text-xs text-slate-600">${esc(p.nama_ketua)} · ${esc(p.organisasi)}${p.negeri ? ` (${esc(p.negeri)})` : ''}</p>
          <span class="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950">${esc(kat.nama)}</span>
          ${!isPesertaFinalist(p) ? `<div class="text-[11px] text-slate-500 pt-0.5">Slip QR &amp; Pas Finalis akan muncul automatik dalam Portal Peserta apabila anda layak ke Pusingan Akhir.</div>` : ''}
        </div>
      </div>

      ${ketuaAcc ? `
        <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-300 space-y-2.5 text-xs">
          <div class="font-extrabold text-emerald-950">🔐 Akses Google SSO Portal Peserta Telah Diaktifkan Automatik!</div>
          <p class="text-emerald-900">
            <strong>Ketua Pembentang (${esc(ketuaAcc.email)}):</strong> Boleh log masuk SSO untuk menyemak &amp; mengedit maklumat sehingga <strong>3 kali sahaja</strong>.<br/>
            ${ahliAcc ? `<strong>Ahli Kumpulan (${esc(ahliAcc.email)}):</strong> Boleh log masuk SSO untuk <strong>paparan maklumat sahaja</strong>.` : ''}
          </p>
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" onclick="closeModal(); switchSsoProfile('${ketuaAcc.id}');" class="px-3.5 py-2 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
              🔐 Masuk Portal Peserta (Ketua · Edit 3×) →
            </button>
            ${ahliAcc ? `
              <button type="button" onclick="closeModal(); switchSsoProfile('${ahliAcc.id}');" class="px-3.5 py-2 rounded-lg bg-white hover:bg-emerald-100 border border-emerald-400 text-emerald-950 text-xs font-bold">
                👁 Masuk sebagai Ahli (Paparan Sahaja)
              </button>
            ` : ''}
          </div>
        </div>
      ` : ''}

      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-bold">Selesai</button>
      </div>
    </div>
  `);
}

// ==========================================================================
// PORTAL KHAS PESERTA (GOOGLE SSO · KETUA BOLEH EDIT 3× · AHLI PAPARAN SAHAJA)
// ==========================================================================
function isKategoriFinalisConfirmed(katId) {
  const rec = state.pengesahanFinalisAwal?.[katId];
  return Boolean(rec && (rec.status === 'DISERAH_KEPADA_URUSETIA' || rec.status === 'DICETAK_FINALIS'));
}

function isUserFinalistJudge(user) {
  if (!user || user.status_aktif === false) return false;
  if (user.peranan?.includes('SUPER_ADMIN')) return true;
  if (Array.isArray(user.assignedPusingan)) {
    return user.assignedPusingan.includes('AKHIR');
  }
  if (user.peranan?.includes('KETUA_JURI')) return true;
  const inAkhirPanel = Object.entries(state.panelJuriVenue || {}).some(([k, list]) =>
    k.startsWith('AKHIR_') && Array.isArray(list) && list.some(m => m.user_id === user.id || (m.email && m.email.toLowerCase() === (user.email || '').toLowerCase()))
  );
  return inAkhirPanel;
}

function isUserAwalJudge(user) {
  if (!user || user.status_aktif === false) return false;
  if (user.peranan?.includes('SUPER_ADMIN') || user.peranan?.includes('KETUA_JURI')) return true;
  if (Array.isArray(user.assignedPusingan)) {
    return user.assignedPusingan.includes('AWAL');
  }
  return true;
}

function getJudgeFinalistCategoryStatus(user) {
  const assignedKatIds = Array.isArray(user?.assignedKategori) && user.assignedKategori.length
    ? user.assignedKategori
    : state.kategori.map(k => k.kategori_id);
  const relevantKats = state.kategori.filter(k =>
    assignedKatIds.includes(k.kategori_id) &&
    state.peserta.some(p => p.kategori_id === k.kategori_id && p.status_semakan !== 'DIBATALKAN' && p.status_semakan !== 'TARIK_DIRI')
  );
  const fallbackKats = relevantKats.length ? relevantKats : state.kategori.filter(k => assignedKatIds.includes(k.kategori_id));
  const confirmed = fallbackKats.filter(k => isKategoriFinalisConfirmed(k.kategori_id));
  const pending = fallbackKats.filter(k => !isKategoriFinalisConfirmed(k.kategori_id));
  return { all: fallbackKats, confirmed, pending };
}

function isPesertaFinalist(p) {
  return Boolean(
    p &&
    p.layak_akhir &&
    p.status_semakan !== 'DIBATALKAN' &&
    p.status_semakan !== 'TARIK_DIRI' &&
    isKategoriFinalisConfirmed(p.kategori_id)
  );
}

function getCurrentLoggedPeserta() {
  const user = getSsoUser();
  if (!user) return null;
  if (user.peserta_id) {
    const byId = getPeserta(user.peserta_id);
    if (byId) return byId;
  }
  const em = (user.email || '').toLowerCase();
  if (!em) return null;
  return state.peserta.find(p =>
    (p.email_ketua || '').toLowerCase() === em ||
    (p.ahli_detail || []).some(a => (a.email || '').toLowerCase() === em)
  ) || null;
}

function renderPesertaProgressTracker(p) {
  const isInactive = p.status_semakan === 'DIBATALKAN' || p.status_semakan === 'TARIK_DIRI';
  const semakanOk = p.status_semakan === 'DILULUSKAN';
  const awalScored = (p.markah_awal_juri || []).length;
  const katConfirmed = isKategoriFinalisConfirmed(p.kategori_id);
  const isFin = isPesertaFinalist(p);
  const akhirDone = (p.markah_akhir_juri || []).length > 0;

  const steps = [
    { label: '1. Didaftar', state: 'done', sub: p.peserta_id },
    {
      label: '2. Semakan Urusetia',
      state: isInactive ? 'fail' : semakanOk ? 'done' : 'active',
      sub: getStatusSemakanMeta(p.status_semakan).label
    },
    {
      label: '3. Penjurian Awal',
      state: isInactive ? 'muted' : awalScored >= (state.edisiAktif.min_juri || 2) ? 'done' : awalScored > 0 ? 'active' : (semakanOk ? 'active' : 'pending'),
      sub: awalScored ? `${awalScored} Juri menilai` : 'Menunggu sesi awal'
    },
    {
      label: '4. Keputusan Finalis',
      state: isInactive ? 'muted' : isFin ? 'done' : katConfirmed ? 'muted' : 'pending',
      sub: isFin ? '★ Layak Finalis!' : katConfirmed ? 'Tamat Pusingan Awal' : 'Tunggu Ketua Juri'
    },
    {
      label: '5. Pusingan Akhir',
      state: !isFin ? 'muted' : (p.hadir_akhir && akhirDone) ? 'done' : p.hadir_akhir ? 'active' : p.lapor_diri_akhir ? 'active' : 'pending',
      sub: !isFin ? '—' : p.hadir_akhir ? `✔ Disahkan Urusetia` : p.lapor_diri_akhir ? '📋 Lapor Diri' : 'Bawa Slip QR'
    }
  ];

  const badgeCls = st => st === 'done'
    ? 'bg-emerald-600 text-white'
    : st === 'active'
      ? 'bg-[#111318] text-amber-300 ring-2 ring-amber-400'
      : st === 'fail'
        ? 'bg-red-600 text-white'
        : 'bg-slate-200 text-slate-500';

  return `
    <div class="academic-card p-4 sm:p-5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold uppercase tracking-wider text-[#A16207]">Penjejak Status Penyertaan Anda (5 Langkah)</span>
        <span class="font-mono-code text-[11px] font-bold text-slate-600">Edisi ${esc(state.edisiAktif.tahun)}</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        ${steps.map((s, i) => `
          <div class="p-3 rounded-xl border ${s.state === 'active' ? 'border-[#111318] bg-amber-50/70' : s.state === 'done' ? 'border-emerald-200 bg-emerald-50/40' : s.state === 'fail' ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-[#F8F7F4]'} space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="w-6 h-6 rounded-full font-mono-code font-extrabold text-[11px] flex items-center justify-center shrink-0 ${badgeCls(s.state)}">
                ${s.state === 'done' ? '✔' : s.state === 'fail' ? '✖' : (i + 1)}
              </span>
              <span class="font-heading font-bold text-xs text-[#111318] leading-tight">${s.label}</span>
            </div>
            <div class="text-[11px] font-semibold ${s.state === 'done' ? 'text-emerald-800' : s.state === 'fail' ? 'text-red-700' : s.state === 'active' ? 'text-[#A16207]' : 'text-slate-500'} pl-8">${esc(s.sub)}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
}

function renderPortalPeserta() {
  if (!hasRole('PESERTA_KETUA', 'PESERTA_AHLI')) {
    return renderSsoGate(
      'Portal Peserta Kolokium',
      'Log masuk menggunakan e-mel rasmi / Gmail yang didaftarkan semasa pendaftaran penyertaan.',
      ['peserta_ketua', 'peserta_ahli']
    );
  }

  const user = getSsoUser();
  const isKetua = hasRole('PESERTA_KETUA');
  const p = getCurrentLoggedPeserta();
  if (!p) {
    return `<div class="academic-card p-8 text-center text-sm text-slate-600">Rekod pendaftaran bagi e-mel <strong>${esc(user.email)}</strong> tidak ditemui.</div>`;
  }

  const kat = getKategori(p.kategori_id);
  const katMode = getKategoriModeBadge(kat);
  const venueAwal = getVenue(p.venue_awal_id);
  const isFinalist = isPesertaFinalist(p);
  const effectiveTab = isFinalist ? ui.pesertaPortalTab : 'profil';
  const usedEdits = Number(p.edit_count || 0);
  const maxEdits = Number(p.maks_edit || 3);
  const remEdits = Math.max(0, maxEdits - usedEdits);
  const ahliList = p.ahli_detail?.length
    ? p.ahli_detail
    : (p.ahli || []).map(nm => ({ nama: nm, email: '' }));

  return `
  <div class="space-y-6 view-enter">
    <!-- HEADER PORTAL PESERTA -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">
            ${isKetua ? 'Portal Khas Peserta · Ketua Pembentang (Kuasa Suntingan 3×)' : 'Portal Khas Peserta · Ahli Kumpulan (Mod Paparan Sahaja)'}
          </span>
          <span class="text-[11px] font-mono-code px-2 py-0.5 rounded ${isKetua ? 'bg-[#111318] text-amber-300' : 'bg-sky-100 text-sky-900'} font-bold">
            ${esc(p.peserta_id)} · ${isKetua ? 'KETUA PEMBENTANG' : 'AHLI KUMPULAN (PAPARAN)'}
          </span>
          ${isFinalist ? `<span class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-[#111318]">★ LAYAK FINALIS</span>` : ''}
        </div>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-1">
          ${effectiveTab === 'slip' ? '★ Slip QR &amp; Pas Rasmi Finalis (Sedia Cetak / PDF)' : 'Maklumat Penyertaan Rasmi Saya'}
        </h2>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openRoleCertModal('${isFinalist ? 'FINALIS' : 'PESERTA'}', '${p.peserta_id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1.5">
          <span>🎓</span>
          <span>${isFinalist ? 'e-Sijil Finalis' : 'e-Sijil Penyertaan'}</span>
        </button>
        ${isFinalist ? `
          <div class="inline-flex rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
            <button onclick="ui.pesertaPortalTab='profil'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${effectiveTab === 'profil' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Maklumat Penyertaan</button>
            <button onclick="ui.pesertaPortalTab='slip'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${effectiveTab === 'slip' ? 'bg-[#111318] text-amber-300' : 'text-amber-900 bg-amber-50 hover:bg-amber-100'}">★ Slip QR &amp; Finalis</button>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- PENJEJAK KEMAJUAN 5-LANGKAH PENYERTAAN (PROGRESS TRACKER) -->
    ${renderPesertaProgressTracker(p)}

    <!-- BANNER KUASA SUNTINGAN (KETUA: 3 KALI EDIT | AHLI: PAPARAN SAHAJA) -->
    ${isKetua ? `
      <div class="academic-card p-5 border-2 ${remEdits > 0 ? 'border-amber-400 bg-amber-50/40' : 'border-slate-300 bg-slate-50'} flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-heading font-extrabold text-sm text-[#111318]">Kuota Suntingan Maklumat (Ketua Pembentang Sahaja)</span>
            <span class="px-2.5 py-0.5 rounded-full font-mono-code text-[11px] font-extrabold ${remEdits > 0 ? 'bg-[#111318] text-amber-300' : 'bg-red-100 text-red-700'}">
              ${usedEdits} / ${maxEdits} Digunakan · Baki ${remEdits} Kali
            </span>
          </div>
          <div class="flex items-center gap-2">
            ${[1, 2, 3].map(n => `
              <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold border ${n <= usedEdits ? 'bg-slate-200 border-slate-300 text-slate-500 line-through' : 'bg-white border-amber-400 text-amber-950'}">
                ${n <= usedEdits ? `✔ Edit #${n} Diguna` : `● Edit #${n} Tersedia`}
              </span>
            `).join('')}
          </div>
          ${(() => {
            const lockReason = getPesertaEditLockReason(p);
            return `
          <p class="text-xs text-slate-600">
            ${lockReason
              ? `<span class="font-bold text-red-700">${esc(lockReason)}</span>`
              : p.status_semakan === 'PERLU_KEMASKINI'
                ? 'Sila klik Edit Maklumat untuk membuat pembetulan yang diminta Urusetia. Status anda akan dihantar semula kepada Ketua Urusetia (MENUNGGU) secara automatik.'
                : 'Hanya Ketua Pembentang boleh menyunting maklumat pendaftaran (maksimum 3 kali sahaja sebelum penjurian bermula atau pendaftaran ditutup).'}
          </p>
        </div>
        <div class="shrink-0">
          ${!lockReason ? `
            <button type="button" onclick="confirmOpenPesertaEditWarning('${p.peserta_id}')" class="w-full md:w-auto px-5 py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow-md transition">
              ✎ ${p.status_semakan === 'PERLU_KEMASKINI' ? 'Hantar Pembetulan' : 'Edit Maklumat'} (Baki ${remEdits} / ${maxEdits})
            </button>
          ` : `
            <button type="button" disabled class="w-full md:w-auto px-5 py-3 rounded-xl bg-slate-200 text-slate-600 font-extrabold text-xs cursor-not-allowed">
              🔒 Suntingan Dikunci
            </button>
          `}
        </div>`;
          })()}
      </div>
    ` : `
      <div class="p-5 rounded-2xl bg-sky-50 border-2 border-sky-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center text-lg shrink-0">👁</div>
          <div class="space-y-1">
            <div class="font-heading font-extrabold text-sm text-sky-950">Mod Paparan Sahaja (Akses Ahli Kumpulan)</div>
            <p class="text-xs text-sky-900 leading-relaxed">
              Anda log masuk menggunakan e-mel ahli kumpulan (<span class="font-mono-code font-bold">${esc(user.email)}</span>). Anda boleh melihat semua maklumat pendaftaran, gambar rasmi, venue &amp; status semakan kumpulan anda.
              <strong>Untuk sebarang suntingan atau pembetulan maklumat, sila maklumkan kepada Ketua Kumpulan anda: ${esc(p.nama_ketua)}</strong>${p.email_ketua ? ` (<span class="font-mono-code">${esc(p.email_ketua)}</span>)` : ''}.
            </p>
            <div class="text-[11px] text-sky-800 font-semibold">Kuota edit semasa kumpulan (diuruskan Ketua): <strong>${usedEdits} / ${maxEdits} digunakan</strong> (baki ${remEdits} kali).</div>
          </div>
        </div>
        ${p.email_ketua ? `
          <a href="mailto:${esc(p.email_ketua)}?subject=${encodeURIComponent(`Permohonan Kemaskini Pendaftaran ${p.peserta_id}`)}" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs whitespace-nowrap text-center shrink-0">
            ✉️ Maklumkan Ketua Kumpulan
          </a>
        ` : ''}
      </div>
    `}

    ${p.status_semakan === 'PERLU_KEMASKINI' || p.status_semakan === 'DIBATALKAN' || p.status_semakan === 'TARIK_DIRI' ? (() => {
      const pMeta = getStatusSemakanMeta(p.status_semakan);
      const wrapCls = p.status_semakan === 'DIBATALKAN'
        ? 'bg-red-50 border-2 border-red-400 text-red-950'
        : p.status_semakan === 'PERLU_KEMASKINI'
          ? 'bg-sky-50 border-2 border-sky-400 text-sky-950'
          : 'bg-slate-100 border-2 border-slate-400 text-slate-900';
      return `
        <div class="p-4 rounded-2xl ${wrapCls} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1 text-xs">
            <div class="font-heading font-extrabold text-sm">${pMeta.icon} Status Penyertaan: ${esc(pMeta.label)}</div>
            <div class="leading-relaxed">
              <strong>${p.status_semakan === 'PERLU_KEMASKINI' ? 'Perkara yang perlu dikemaskini:' : p.status_semakan === 'DIBATALKAN' ? 'Sebab pembatalan:' : 'Catatan penarikan diri:'}</strong>
              ${esc(p.catatan_status || 'Sila rujuk Ketua Hakim / Ketua Urusetia.')}
            </div>
            ${p.status_dikemaskini_oleh ? `<div class="text-[11px] opacity-80">Dikemaskini oleh: ${esc(p.status_dikemaskini_oleh)} · ${esc(p.status_dikemaskini_masa || '')}</div>` : ''}
          </div>
          ${p.status_semakan === 'PERLU_KEMASKINI' && isKetua && remEdits > 0 ? `
            <button type="button" onclick="confirmOpenPesertaEditWarning('${p.peserta_id}')" class="px-4 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold whitespace-nowrap shrink-0">
              ✎ Kemaskini Sekarang
            </button>
          ` : ''}
        </div>`;
    })() : ''}

    ${!isFinalist && !isKategoriFinalisConfirmed(p.kategori_id) && p.status_semakan !== 'DIBATALKAN' && p.status_semakan !== 'TARIK_DIRI' ? `
      <div class="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex items-center gap-3">
        <span class="text-lg shrink-0">⏳</span>
        <div>
          <div class="font-heading font-extrabold text-sm text-[#111318]">Keputusan Finalis Pusingan Awal Belum Diumumkan</div>
          <div>Senarai finalis kategori <strong>${esc(kat.nama)}</strong> masih menunggu pengesahan rasmi daripada <strong>Ketua Juri</strong>. Sekiranya anda terpilih, tab <strong>★ Slip QR &amp; Finalis</strong> akan muncul secara automatik selepas pengesahan Ketua Juri.</div>
        </div>
      </div>
    ` : ''}

    ${effectiveTab === 'profil' ? `
      <div class="grid lg:grid-cols-12 gap-6">
        <!-- KIRI: PROFIL, GAMBAR RASMI & TAJUK -->
        <div class="lg:col-span-8 space-y-5">
          <div class="academic-card overflow-hidden">
            <div class="perak-tristripe"></div>
            <div class="kalumpang-pattern-dark text-white p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              ${getAvatarHtml(p, 'w-20 h-20')}
              <div class="min-w-0 flex-1 space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="font-mono-code text-xs font-extrabold px-2.5 py-0.5 rounded bg-amber-400 text-[#111318]">${esc(p.peserta_id)}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${getStatusSemakanMeta(p.status_semakan).darkBadge}">${getStatusSemakanMeta(p.status_semakan).icon} ${esc(getStatusSemakanMeta(p.status_semakan).label)}</span>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-amber-200">${esc(kat.nama)} · ${esc(katMode.short)}</span>
                </div>
                <h3 class="font-heading font-extrabold text-lg leading-snug">${esc(p.tajuk)}</h3>
                <div class="text-xs text-slate-300">${esc(p.nama_ketua)} · ${esc(p.organisasi)}${p.daerah ? `, ${esc(p.daerah)}` : ''}${p.negeri ? ` (${esc(p.negeri)})` : ''}</div>
              </div>
            </div>

            <div class="p-5 space-y-4 text-xs">
              <div class="grid sm:grid-cols-2 gap-3">
                <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
                  <div class="text-[10px] font-bold uppercase text-[#A16207]">Organisasi &amp; Lokasi (Satu Malaysia)</div>
                  <div class="font-bold text-[#111318] mt-1">${esc(p.organisasi)}</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${p.kod_org ? `Kod: ${esc(p.kod_org)} · ` : ''}${esc(p.daerah || '—')} · ${esc(p.negeri || 'PERAK')}</div>
                </div>
                <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
                  <div class="text-[10px] font-bold uppercase text-[#A16207]">Venue &amp; Slot Pembentangan</div>
                  <div class="font-bold text-[#111318] mt-1">${esc(venueAwal?.nama || p.venue_awal_id)} (${esc(venueAwal?.lokasi || '')})</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">Giliran #${p.giliran_awal || '-'} · ${esc(p.masa_slot || '-')} · Repositari: <strong>${esc(p.persetujuan_repositari)}</strong></div>
                </div>
              </div>

              <div>
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1">Sinopsis Paparan Live Dashboard LED</div>
                <div class="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200 text-slate-800">${esc(p.butiran_led)}</div>
              </div>

              <div>
                <div class="text-[11px] font-bold uppercase text-slate-500 mb-1">Abstrak Rasmi</div>
                <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200 text-slate-700 leading-relaxed">${esc(p.abstrak)}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- KANAN: AHLI KUMPULAN & SEJARAH SUNTINGAN -->
        <div class="lg:col-span-4 space-y-5">
          <div class="academic-card overflow-hidden">
            <div class="px-4 py-3 bg-[#111318] text-white font-heading font-bold text-xs flex items-center justify-between">
              <span>Senarai Pembentang &amp; Akses SSO</span>
              <span class="font-mono-code text-amber-300">${1 + ahliList.length} / ${katMode.maks} Org</span>
            </div>
            <div class="divide-y divide-slate-100 text-xs">
              <div class="p-3.5 bg-amber-50/50 flex items-center gap-3">
                ${getSingleMemberAvatarHtml(p.nama_ketua, p.gambar_url, 'w-11 h-11', 'border-2 border-amber-400 shadow-sm')}
                <div class="min-w-0 flex-1 space-y-0.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-bold text-[#111318] truncate">${esc(p.nama_ketua)}</span>
                    <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 text-[9px] font-extrabold shrink-0">KETUA · EDIT 3×</span>
                  </div>
                  <div class="font-mono-code text-[10px] text-slate-600 truncate">${esc(p.email_ketua || '—')}</div>
                  ${p.no_tel ? `<div class="text-[10px] text-slate-500">Tel: ${esc(p.no_tel)}</div>` : ''}
                </div>
              </div>
              ${ahliList.length ? ahliList.map((a, i) => `
                <div class="p-3.5 flex items-center gap-3">
                  ${getSingleMemberAvatarHtml(a.nama, a.gambar_url, 'w-10 h-10', 'border-2 border-slate-300 shadow-sm')}
                  <div class="min-w-0 flex-1 space-y-0.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-semibold text-slate-800 truncate">${esc(a.nama)}</span>
                      <span class="px-2 py-0.5 rounded bg-sky-100 text-sky-900 text-[9px] font-bold shrink-0">AHLI #${i + 1} · PAPARAN</span>
                    </div>
                    <div class="font-mono-code text-[10px] text-slate-500 truncate">${esc(a.email || 'Tiada e-mel SSO')}</div>
                  </div>
                </div>
              `).join('') : `
                <div class="p-4 text-[11px] text-slate-500 text-center">${katMode.isIndividu ? 'Penyertaan Individu (1 Orang)' : 'Tiada ahli kumpulan tambahan'}</div>
              `}
            </div>
          </div>

          <div class="academic-card overflow-hidden">
            <div class="px-4 py-3 bg-[#111318] text-white font-heading font-bold text-xs">Rekod Sejarah Suntingan (${usedEdits} / ${maxEdits})</div>
            <div class="divide-y divide-slate-100 text-xs">
              ${(p.sejarah_edit || []).length ? p.sejarah_edit.map(h => `
                <div class="p-3 space-y-0.5">
                  <div class="flex items-center justify-between">
                    <span class="font-mono-code font-bold text-[#A16207] text-[10px]">EDIT #${h.kali}</span>
                    <span class="font-mono-code text-[10px] text-slate-400">${esc(h.masa)}</span>
                  </div>
                  <div class="text-slate-700">${esc(h.ringkasan)}</div>
                </div>
              `).join('') : `
                <div class="p-4 text-[11px] text-slate-500 text-center">Belum ada suntingan dibuat sejak pendaftaran asal.</div>
              `}
            </div>
          </div>
        </div>
      </div>
    ` : isFinalist ? `
      <!-- TAB 2: SLIP QR & PAS FINALIS (KHUSUS FINALIS SAHAJA · DOWNLOAD PDF & CETAK A4) -->
      <div class="space-y-5 max-w-4xl">
        <div class="academic-card p-4 flex flex-wrap items-center justify-between gap-3 bg-amber-50/70 border-2 border-amber-400">
          <div class="text-xs text-amber-950">
            <div class="font-heading font-extrabold text-sm">★ Tahniah! Anda Tersedia sebagai Finalis Pusingan Akhir</div>
            <div>Muat turun PDF atau cetak Slip QR ini dan tunjukkan di kaunter <strong>Urusetia Venue</strong> pada hari kejadian untuk pendaftaran pantas.</div>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button id="btn-finalis-download-pdf" type="button" onclick="downloadFinalistSlipPdf('${p.peserta_id}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
              <i data-lucide="file-down" class="w-4 h-4"></i>
              <span>Download PDF (Slip QR)</span>
            </button>
            <button type="button" onclick="printFinalistSlip('${p.peserta_id}')" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
              <i data-lucide="printer" class="w-4 h-4"></i>
              <span>Cetak Slip QR (A4)</span>
            </button>
          </div>
        </div>

        <div id="finalist-slip-preview-box">
          ${buildFinalistQrPassHtml(p)}
        </div>
      </div>
    ` : ''}
  </div>`;
}

function buildFinalistQrPassHtml(p) {
  const ed = state.edisiAktif;
  const kat = getKategori(p.kategori_id);
  const venueAkhir = getVenue(p.venue_akhir_id || kat.venue_akhir_id || 'V6') || state.venues[0];
  const ahliNames = (p.ahli_detail?.length ? p.ahli_detail.map(a => a.nama) : (p.ahli || [])).filter(Boolean);

  return `
  <div class="bg-white text-[#111318] rounded-2xl border-2 border-[#111318] overflow-hidden shadow-lg">
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-6 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-3.5">
        <div class="p-2 rounded-xl bg-white/10 border border-amber-400/40 shrink-0">${KALUMPANG_SVG(36, '#FACC15')}</div>
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">${esc(ed.anjuran)}</div>
          <h3 class="font-heading text-xl font-extrabold leading-tight">SLIP QR &amp; PAS RASMI FINALIS</h3>
          <div class="text-xs text-slate-200 mt-0.5">${esc(ed.nama_program)} (${esc(ed.tahun)}) · ${esc(ed.dikuasakan_oleh)}</div>
        </div>
      </div>
      <div class="text-right space-y-1">
        <span class="inline-block px-3 py-1 rounded-full bg-amber-400 text-[#111318] text-[11px] font-extrabold tracking-wide">★ FINALIS PUSINGAN AKHIR</span>
        <div class="font-mono-code text-xs text-amber-200 font-bold">Hari Kejadian: ${esc(ed.tarikh_hari_akhir || '13 Ogos 2027')}</div>
      </div>
    </div>

    <div class="p-6 space-y-5">
      <div class="grid sm:grid-cols-12 gap-5 items-center">
        <!-- QR CODE + ID FINALIS + TOKEN QR UNIK -->
        <div class="sm:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-[#F8F7F4] border-2 border-dashed border-[#111318] text-center space-y-2">
          <div class="p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm">${MOCK_QR_SVG(`${p.peserta_id}|${p.qr_token || ''}`)}</div>
          <div class="font-mono-code text-lg font-extrabold px-3 py-1 rounded-lg bg-[#111318] text-amber-300">${esc(p.peserta_id)}</div>
          ${p.qr_token ? `<div class="font-mono-code text-[11px] font-extrabold px-2.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-950">Token: ${esc(p.qr_token)}</div>` : ''}
          <div class="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Imbas / Tunjuk di Kaunter Venue</div>
        </div>

        <!-- BUTIRAN FINALIS & GAMBAR RASMI -->
        <div class="sm:col-span-8 space-y-3">
          <div class="flex items-center gap-3.5">
            ${getAvatarHtml(p, 'w-16 h-16')}
            <div class="min-w-0">
              <div class="text-[10px] font-extrabold uppercase tracking-wider text-[#A16207]">Kategori ${esc(kat.nama)}</div>
              <div class="font-heading text-lg font-extrabold text-[#111318] leading-snug">${esc(p.nama_ketua)}</div>
              <div class="text-xs font-semibold text-slate-600">${esc(p.organisasi)}${p.negeri ? ` · ${esc(p.negeri)}` : ''}</div>
              ${ahliNames.length ? `<div class="text-[11px] text-slate-500 mt-0.5"><strong>Ahli Kumpulan:</strong> ${esc(ahliNames.join(', '))}</div>` : ''}
            </div>
          </div>

          <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-300 text-xs">
            <div class="text-[10px] font-bold uppercase text-[#A16207] mb-0.5">Tajuk Pembentangan Finalis</div>
            <div class="font-heading font-bold text-sm text-[#111318] leading-snug">${esc(p.tajuk)}</div>
          </div>

          <div class="grid sm:grid-cols-2 gap-2.5 text-xs">
            <div class="p-3 rounded-xl bg-[#F8F7F4] border border-slate-200">
              <div class="text-[10px] font-bold uppercase text-slate-500">Venue Pusingan Akhir</div>
              <div class="font-bold text-[#111318] mt-0.5">${esc(venueAkhir?.nama || 'Venue 6')}</div>
              <div class="text-[11px] text-slate-600">${esc(venueAkhir?.lokasi || 'Dewan Besar')}</div>
            </div>
            <div class="p-3 rounded-xl ${p.hadir_akhir ? 'bg-emerald-50 border-emerald-300' : 'bg-amber-50 border-amber-300'} border">
              <div class="text-[10px] font-bold uppercase text-slate-600">Status Lapor Diri Venue</div>
              ${p.hadir_akhir
                ? `<div class="font-extrabold text-emerald-800 mt-0.5">✔ DISAHKAN HADIR</div><div class="font-mono-code text-[11px] text-emerald-700">${esc(p.masa_hadir_akhir)} · ${esc(p.tarikh_hadir_akhir || ed.tarikh_hari_akhir)}</div>`
                : `<div class="font-extrabold text-amber-950 mt-0.5">⏳ Sedia Untuk Daftar Kaunter</div><div class="text-[11px] text-amber-900">Tunjukkan slip ini kepada Urusetia Venue</div>`}
            </div>
          </div>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <span>📌 <strong>Arahan Pendaftaran Venue:</strong> Bawa salinan cetak A4 atau fail PDF slip QR ini ke kaunter Urusetia ${esc(venueAkhir?.kod || 'VENUE 6')} sekurang-kurangnya 30 minit sebelum sesi bermula.</span>
        <span class="font-mono-code text-[10px] text-slate-400">Dijana: ${esc(formatNowTime())}</span>
      </div>
    </div>
  </div>`;
}

function openFinalistSlipModal(pesertaId) {
  const p = getPeserta(pesertaId);
  if (!isPesertaFinalist(p)) {
    showToast('Slip QR & Pas Finalis hanya tersedia untuk peserta yang layak ke Pusingan Akhir.', 'warn');
    return;
  }
  openModal(`
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5 flex items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Khusus Finalis Pusingan Akhir · Sedia Cetak / PDF</div>
          <h3 class="font-heading font-extrabold text-base">Slip QR Finalis — ${esc(p.peserta_id)}</h3>
        </div>
        <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
      </div>
    </div>
    <div class="flex-1 overflow-y-auto p-5 bg-slate-200/70">
      <div id="finalist-slip-modal-box">${buildFinalistQrPassHtml(p)}</div>
    </div>
    <div class="shrink-0 px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span class="text-[11px] text-slate-500">Bawa fail PDF atau salinan cetak A4 ini semasa daftar di kaunter venue.</span>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Tutup</button>
        <button id="btn-finalis-modal-pdf" type="button" onclick="downloadFinalistSlipPdf('${p.peserta_id}', 'finalist-slip-modal-box', 'btn-finalis-modal-pdf')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download PDF (Slip QR)</span>
        </button>
        <button type="button" onclick="printFinalistSlip('${p.peserta_id}')" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak Slip QR (A4)</span>
        </button>
      </div>
    </div>
  `, 'max-w-4xl', true);
}

// Enjin Eksport PDF Rasmi 1 Muka Surat A4 (Dioptimumkan: ~4x Lebih Pantas & Tajam pada A4)
async function exportSinglePageA4Pdf(sourceEl, filename, marginMm = 8) {
  const worker = window.html2pdf().set({
    margin: 0,
    filename,
    image: { type: 'jpeg', quality: 0.92 },
    html2canvas: { scale: 1.55, useCORS: true, backgroundColor: '#FFFFFF', logging: false, scrollY: 0 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  }).from(sourceEl);

  const canvas = await worker.toCanvas().get('canvas');
  const imgData = canvas.toDataURL('image/jpeg', 0.92);

  const pageW = 210;
  const pageH = 297;
  const maxW = pageW - marginMm * 2;
  const maxH = pageH - marginMm * 2;
  const ratio = Math.min(maxW / canvas.width, maxH / canvas.height);
  const renderW = canvas.width * ratio;
  const renderH = canvas.height * ratio;
  const x = (pageW - renderW) / 2;
  const y = marginMm;

  const JsPdfCtor = (window.jspdf && window.jspdf.jsPDF) || window.jsPDF;
  let pdf;
  if (typeof JsPdfCtor === 'function') {
    pdf = new JsPdfCtor({ unit: 'mm', format: 'a4', orientation: 'portrait' });
  } else {
    pdf = await worker.toPdf().get('pdf');
    while (pdf.getNumberOfPages() > 1) {
      pdf.deletePage(pdf.getNumberOfPages());
    }
    pdf.setPage(1);
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pageW, pageH, 'F');
  }

  pdf.addImage(imgData, 'JPEG', x, y, renderW, renderH, undefined, 'FAST');
  pdf.save(filename);
}

function downloadFinalistSlipPdf(pesertaId, containerId = 'finalist-slip-preview-box', btnId = 'btn-finalis-download-pdf') {
  const p = getPeserta(pesertaId);
  if (!isPesertaFinalist(p)) return;
  const filename = `Slip_QR_Finalis_${p.peserta_id}.pdf`;
  const sourceEl = document.getElementById(containerId);
  const btn = document.getElementById(btnId);

  if (typeof window.html2pdf === 'function' && sourceEl) {
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Menjana PDF (1 Page A4)...</span>';
    }
    exportSinglePageA4Pdf(sourceEl, filename, 10)
      .then(() => {
        showToast(`⬇ Slip QR Finalis "${filename}" (1 muka surat A4) berjaya dimuat turun!`);
      })
      .catch(() => {
        showToast('Gunakan butang "Cetak Slip QR (A4)" → Save as PDF untuk menyimpan slip.', 'warn');
      })
      .finally(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="file-down" class="w-4 h-4"></i><span>Download PDF (Slip QR)</span>';
          refreshIcons();
        }
      });
  } else {
    const printHost = document.getElementById('print-mc-sheet');
    if (printHost) printHost.innerHTML = buildFinalistQrPassHtml(p);
    showToast(`Pilih "Save as PDF" pada tetingkap cetakan untuk simpan "${filename}".`, 'warn');
    setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
  }
}

function printFinalistSlip(pesertaId) {
  const p = getPeserta(pesertaId);
  if (!isPesertaFinalist(p)) return;
  const printHost = document.getElementById('print-mc-sheet');
  if (printHost) {
    printHost.innerHTML = buildFinalistQrPassHtml(p);
  }
  showToast(`🖨 Slip QR Finalis ${p.peserta_id} dihantar ke pencetak A4!`);
  setTimeout(() => {
    try { window.print(); } catch (e) {}
  }, 120);
}

function confirmOpenPesertaEditWarning(pesertaId) {
  if (!hasRole('PESERTA_KETUA')) {
    showToast('Hanya Ketua Pembentang dibenarkan menyunting maklumat pendaftaran.', 'warn');
    return;
  }
  const p = getPeserta(pesertaId);
  if (!p) return;
  const used = Number(p.edit_count || 0);
  const max = Number(p.maks_edit || 3);
  const rem = Math.max(0, max - used);
  if (rem <= 0) {
    showToast('Had suntingan maksimum 3 kali telah dicapai. Hubungi Ketua Urusetia untuk pembetulan kecemasan.', 'error');
    return;
  }

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="bg-amber-950 text-white p-5 flex items-center justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <span class="w-9 h-9 rounded-xl bg-amber-400 text-[#111318] flex items-center justify-center font-extrabold text-lg">⚠</span>
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Amaran &amp; Pengesahan Kuota Suntingan</div>
          <h3 class="font-heading font-extrabold text-base">Suntingan Kali ke-${used + 1} daripada ${max}</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <div class="p-6 space-y-4 text-xs text-slate-700 leading-relaxed">
      <div class="p-4 rounded-xl bg-amber-50 border-2 border-amber-400 text-amber-950 space-y-1.5">
        <div class="font-extrabold text-sm">Sila Ambil Perhatian Sebelum Meneruskan:</div>
        <ul class="list-disc pl-5 space-y-1">
          <li>Setiap penyertaan hanya dibenarkan membuat suntingan sebanyak <strong>${max} kali sahaja</strong>.</li>
          <li>Anda kini akan menggunakan <strong>Suntingan ke-${used + 1} daripada ${max}</strong> (baki selepas simpan: <strong>${rem - 1} kali</strong>).</li>
          <li>Hanya <strong>Ketua Pembentang</strong> dibenarkan mengedit maklumat ini; setiap perubahan direkod dalam sejarah suntingan sistem.</li>
        </ul>
      </div>
      <div class="flex justify-end gap-2 pt-1">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
        <button type="button" onclick="openPesertaEditModal('${p.peserta_id}')" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
          Saya Faham, Teruskan Edit (Kali ke-${used + 1}/${max}) →
        </button>
      </div>
    </div>
  `);
}

function onEditPesertaOrgCategoryChange(jenis) {
  ui.pesertaEditJenisOrg = jenis;
  const area = document.getElementById('ep-org-dynamic');
  if (area) area.innerHTML = renderOrgAutocompleteBlock('ep', ui.pesertaEditJenisOrg, ui.pesertaEditNegeriFilter, '', '', '', '');
  refreshIcons();
}

function onEditPesertaNegeriFilterChange(negeri) {
  ui.pesertaEditNegeriFilter = negeri;
  onOrgSuggestInput('ep', document.getElementById('ep-org')?.value || '');
}

function handlePesertaEditPhotoUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const chk = validateSafeImageFile(file, 5);
  if (!chk.ok) {
    showToast(chk.msg, 'warn');
    if (e.target) e.target.value = '';
    return;
  }
  compressUploadedImageFile(file, 768, 0.86).then(dataUrl => {
    ui.pesertaEditPhotoUrl = dataUrl;
    const prev = document.getElementById('ep-photo-preview');
    if (prev) prev.src = dataUrl;
    showToast(`Gambar rasmi baharu "${file.name}" sedia disimpan.`);
  }).catch(() => showToast('Gagal memproses gambar rasmi.', 'error'));
}

function isCurrentUserOwnerOfPeserta(p) {
  if (!p) return false;
  const u = getSsoUser();
  if (!u || !u.email) return false;
  if (u.peserta_id && u.peserta_id !== p.peserta_id) return false;
  if (p.email_ketua && p.email_ketua.trim().toLowerCase() !== u.email.trim().toLowerCase()) return false;
  return Boolean(u.peserta_id === p.peserta_id || (p.email_ketua && p.email_ketua.trim().toLowerCase() === u.email.trim().toLowerCase()));
}

function getPesertaEditLockReason(p) {
  if (!p) return 'Rekod peserta tidak ditemui.';
  const used = Number(p.edit_count || 0);
  const max = Number(p.maks_edit || 3);
  if (p.status_semakan === 'DIBATALKAN' || p.status_semakan === 'TARIK_DIRI') {
    return `Suntingan dikunci kerana status penyertaan anda ialah ${getStatusSemakanMeta(p.status_semakan).label}.`;
  }
  if ((p.markah_awal_juri || []).length > 0 || (p.markah_akhir_juri || []).length > 0) {
    return 'Suntingan dikunci secara automatik kerana Panel Juri telah mula menilai penyertaan anda.';
  }
  if (state.edisiAktif.status_pendaftaran === 'TUTUP' && p.status_semakan !== 'PERLU_KEMASKINI') {
    return 'Suntingan dikunci kerana tempoh pendaftaran telah ditutup oleh penganjur.';
  }
  if (used >= max) {
    return `Had suntingan maksimum ${max}/${max} telah dicapai. Hubungi Ketua Urusetia untuk pembetulan kecemasan.`;
  }
  return '';
}

function openPesertaEditModal(pesertaId) {
  if (!hasRole('PESERTA_KETUA')) {
    showToast('Akses ditolak: Hanya Ketua Pembentang boleh menyunting maklumat.', 'error');
    return;
  }
  const p = getPeserta(pesertaId);
  if (!p) return;
  if (!isCurrentUserOwnerOfPeserta(p)) {
    showToast('🔒 Akses ditolak (Keselamatan IDOR): Anda hanya dibenarkan menyunting penyertaan milik anda sendiri.', 'error');
    return;
  }
  const lockReason = getPesertaEditLockReason(p);
  if (lockReason) {
    showToast(lockReason, 'warn');
    return;
  }
  const used = Number(p.edit_count || 0);
  const max = Number(p.maks_edit || 3);

  const kat = getKategori(p.kategori_id);
  const katMode = getKategoriModeBadge(kat);
  const maxExtra = Math.max(0, katMode.maks - 1);
  const ahliList = p.ahli_detail?.length ? p.ahli_detail : (p.ahli || []).map(nm => ({ nama: nm, email: '' }));
  ui.pesertaEditPhotoUrl = p.gambar_url || '';
  ui.pesertaEditJenisOrg = p.jenis_org || 'Guru / Warga Sekolah';
  ui.pesertaEditNegeriFilter = p.negeri || '';

  openModal(`
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-4 flex items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Suntingan Ketua Pembentang · Kuota Kali ke-${used + 1} daripada ${max}</div>
          <h3 class="font-heading font-extrabold text-base">Edit Penyertaan ${esc(p.peserta_id)} (${esc(kat.nama)})</h3>
        </div>
        <button type="button" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
      </div>
    </div>

    <form onsubmit="savePesertaEditModal(event, '${p.peserta_id}')" class="flex-1 overflow-y-auto p-5 space-y-4">
      <!-- Gambar Rasmi -->
      <div class="p-3.5 rounded-xl bg-amber-50/70 border border-amber-300 flex items-center gap-4">
        <img id="ep-photo-preview" src="${esc(ui.pesertaEditPhotoUrl)}" alt="Gambar Rasmi" class="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400 bg-[#111318] shrink-0" />
        <div class="space-y-1.5">
          <div class="font-bold text-xs text-[#111318]">Gambar Rasmi Ketua Pembentang (Wajib)</div>
          <label class="inline-block px-3 py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold cursor-pointer">
            📷 Tukar Gambar Rasmi
            <input type="file" accept="image/png,image/jpeg,image/webp" onchange="handlePesertaEditPhotoUpload(event)" class="sr-only" />
          </label>
        </div>
      </div>

      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Penuh Pembentangan *</label>
        <input id="ep-tajuk" required type="text" value="${esc(p.tajuk)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Sinopsis Ringkas Live Dashboard LED (Maks 180 aksara) *</label>
        <input id="ep-led" required maxlength="180" type="text" value="${esc(p.butiran_led)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Abstrak Penuh *</label>
        <textarea id="ep-abstrak" required rows="3" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs">${esc(p.abstrak)}</textarea>
      </div>

      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">No. Telefon / WhatsApp</label>
          <input id="ep-tel" type="tel" value="${esc(p.no_tel || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tahap Akses Repositari *</label>
          <select id="ep-repo" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${['AWAM', 'TERHAD_SSO', 'EMBARGO_INOVASI'].map(r => `<option value="${r}" ${p.persetujuan_repositari === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Organisasi Auto-Suggest Satu Malaysia -->
      <div id="ep-org-dynamic" class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-2.5">
        ${renderOrgAutocompleteBlock('ep', ui.pesertaEditJenisOrg, ui.pesertaEditNegeriFilter, p.organisasi, p.kod_org || '', p.daerah || '', p.negeri || '')}
      </div>

      <!-- Ahli Kumpulan (Ikut tetapan kategori) -->
      ${!katMode.isIndividu ? `
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold text-slate-700">Ahli Kumpulan Tambahan (Maks ${maxExtra} ahli)</span>
            <button type="button" onclick="addAhliRow('ep-ahli-container', '${p.kategori_id}')" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold">+ Tambah Ahli</button>
          </div>
          <div id="ep-ahli-container" class="space-y-2">
            ${ahliList.slice(0, maxExtra).map((a, idx) => `
              <div class="ahli-row grid sm:grid-cols-12 gap-2 items-center p-2 rounded-xl bg-[#F8F7F4] border border-slate-200">
                <div class="sm:col-span-2 flex items-center gap-1.5">
                  <img src="${esc(a.gambar_url || makePortraitSvg(getInitialsForName(a.nama)))}" alt="Foto ${esc(a.nama)}" class="ahli-photo-preview w-9 h-9 rounded-full object-cover object-top border border-amber-400 bg-[#111318] shrink-0" />
                  <label class="cursor-pointer px-2 py-1.5 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-[10px] font-bold text-[#111318] whitespace-nowrap" title="Tukar gambar ahli">
                    📷 Foto
                    <input type="file" accept="image/*" onchange="handleAhliRowPhotoUpload(this)" class="hidden" />
                  </label>
                  <input type="hidden" name="ahli_gambar" value="${esc(a.gambar_url || '')}" />
                </div>
                <input type="text" name="ahli_nama" value="${esc(a.nama)}" placeholder="Nama Ahli #${idx + 1}" class="sm:col-span-5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs" />
                <input type="email" name="ahli_email" value="${esc(a.email || '')}" placeholder="E-mel SSO Ahli #${idx + 1}" class="sm:col-span-4 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs" />
                <button type="button" onclick="removeAhliRow(this)" class="sm:col-span-1 px-2 py-2 rounded-lg bg-white hover:bg-red-100 border border-slate-200 text-slate-600 text-xs font-bold">✕</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200">
        <span class="text-[11px] font-bold text-amber-900">⚠ Menyimpan borang ini akan menggunakan kuota edit ke-${used + 1} / ${max}.</span>
        <div class="flex gap-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
          <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
            ✔ Simpan Suntingan (${used + 1} / ${max})
          </button>
        </div>
      </div>
    </form>
  `, 'max-w-3xl', true);
}

function savePesertaEditModal(e, pesertaId) {
  e.preventDefault();
  if (!hasRole('PESERTA_KETUA')) {
    showToast('Akses ditolak: Hanya Ketua Pembentang boleh menyunting maklumat.', 'error');
    return;
  }
  const p = getPeserta(pesertaId);
  if (!p) return;
  if (!isCurrentUserOwnerOfPeserta(p)) {
    showToast('🔒 Akses ditolak (Keselamatan IDOR): Anda tidak dibenarkan menyunting penyertaan kumpulan lain.', 'error');
    return;
  }
  const lockReason = getPesertaEditLockReason(p);
  if (lockReason) {
    showToast(lockReason, 'error');
    return;
  }
  const used = Number(p.edit_count || 0);
  const max = Number(p.maks_edit || 3);

  const kat = getKategori(p.kategori_id);
  const katMode = getKategoriModeBadge(kat);

  p.tajuk = document.getElementById('ep-tajuk').value.trim();
  p.butiran_led = document.getElementById('ep-led').value.trim();
  p.abstrak = document.getElementById('ep-abstrak').value.trim();
  p.no_tel = document.getElementById('ep-tel').value.trim();
  p.persetujuan_repositari = document.getElementById('ep-repo').value;
  p.organisasi = (document.getElementById('ep-org')?.value || p.organisasi).trim();
  p.kod_org = (document.getElementById('ep-org-kod')?.value || '').trim().toUpperCase();
  p.daerah = (document.getElementById('ep-org-daerah')?.value || '').trim();
  p.negeri = (document.getElementById('ep-org-negeri')?.value || '').trim();
  p.jenis_org = document.getElementById('ep-jenis-org')?.value || p.jenis_org;
  if (ui.pesertaEditPhotoUrl) p.gambar_url = ui.pesertaEditPhotoUrl;

  if (!katMode.isIndividu) {
    const newAhli = [];
    document.querySelectorAll('#ep-ahli-container .ahli-row').forEach(row => {
      const aNama = (row.querySelector('input[name="ahli_nama"]')?.value || '').trim();
      const aEmail = (row.querySelector('input[name="ahli_email"]')?.value || '').trim().toLowerCase();
      const aImg = (row.querySelector('input[name="ahli_gambar"]')?.value || '').trim();
      if (aNama || aEmail) newAhli.push({ nama: aNama || aEmail.split('@')[0], email: aEmail, gambar_url: aImg });
    });
    p.ahli_detail = newAhli.slice(0, Math.max(0, katMode.maks - 1));
    p.ahli = p.ahli_detail.map(a => a.nama);
  }

  const wasNeedFix = p.status_semakan === 'PERLU_KEMASKINI';
  if (wasNeedFix) {
    p.status_semakan = 'MENUNGGU';
    p.catatan_status = `Pembetulan dihantar semula oleh Ketua Pembentang (${formatNowTime()}) — menunggu pengesahan semula Ketua Urusetia.`;
  }

  p.edit_count = used + 1;
  p.maks_edit = max;
  if (!Array.isArray(p.sejarah_edit)) p.sejarah_edit = [];
  p.sejarah_edit.unshift({
    kali: p.edit_count,
    masa: formatNowTime(),
    ringkasan: wasNeedFix
      ? `Pembetulan rasmi dihantar semula oleh Ketua Pembentang (Status ditukar: PERLU_KEMASKINI → MENUNGGU).`
      : `Kemaskini maklumat penyertaan & organisasi (${p.organisasi}) oleh Ketua Pembentang.`
  });

  syncParticipantSsoAccounts(p);
  recordAudit('PORTAL_PESERTA', wasNeedFix ? 'PESERTA_HANTAR_PEMBETULAN' : 'PESERTA_EDIT', `${p.nama_ketua} (${p.peserta_id}) membuat suntingan kali ke-${p.edit_count}/${max}${wasNeedFix ? ' · Status kembali ke MENUNGGU untuk semakan Ketua Urusetia' : ''}.`);
  notifyEmailParticipantEdited(p, wasNeedFix);
  closeModal();
  renderChrome();
  renderCurrentPage();
  const baki = Math.max(0, max - p.edit_count);
  showToast(
    wasNeedFix
      ? `✔ Pembetulan (${p.edit_count}/${max}) berjaya dihantar! Status anda kini kembali ke MENUNGGU untuk disahkan semula oleh Ketua Urusetia.`
      : baki > 0
        ? `✔ Suntingan ke-${p.edit_count}/${max} berjaya disimpan! Baki kuota suntingan anda: ${baki} kali lagi.`
        : `✔ Suntingan terakhir (${max}/${max}) berjaya disimpan! Kuota suntingan anda kini telah tamat.`,
    baki > 0 ? 'ok' : 'warn'
  );
}

// ==========================================================================
// MODUL 2: PORTAL JURI & PORTAL KETUA JURI (FOKUS PERANAN — TIADA SERABUT)
// ==========================================================================
function renderPenjurian() {
  if (!hasRole('JURI', 'KETUA_JURI', 'SUPER_ADMIN')) {
    return renderSsoGate(
      'Portal Penjurian Kolokium',
      'Sila log masuk Google SSO sebagai Ketua Juri atau Juri untuk meneruskan pemarkahan.',
      ['ketua_juri', 'juri_2', 'juri_3']
    );
  }

  const user = getSsoUser();
  const isKetuaOrAdmin = hasRole('KETUA_JURI', 'SUPER_ADMIN');
  const activeTab = isKetuaOrAdmin ? ui.juriTab : 'nilai';
  const kjPending = getKetuaJuriPendingApprovalCount();

  return `
  <div class="space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">
            ${hasRole('KETUA_JURI') ? 'Portal Khas Ketua Juri · Tindakan Pengesahan, Pemantauan & Pemarkahan' : 'Portal Khas Juri · Fokus Pemarkahan Sahaja'}
          </span>
          <span class="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-bold">
            ${esc(user.juri_gelaran || 'Panel Juri')} · ${esc(user.email)}
          </span>
        </div>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-1">
          ${activeTab === 'tindakan'
            ? 'Dashboard Tindakan &amp; Pengesahan Keputusan Ketua Juri'
            : activeTab === 'progress'
              ? 'Pemantauan Kemajuan Semua Juri &amp; Keputusan 50/50'
              : 'Borang Pemarkahan Rubrik Dinamik'}
        </h2>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openRoleCertModal('JURI', '${user.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1.5">
          <span>🎓</span>
          <span>e-Sijil Penghargaan Juri</span>
        </button>
        ${isKetuaOrAdmin ? `
          <div class="inline-flex flex-wrap rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
            <button onclick="ui.juriTab='tindakan'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${activeTab === 'tindakan' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
              <span>Dashboard Tindakan</span>
              ${kjPending > 0 ? `<span class="balloon-badge">${kjPending}</span>` : ''}
            </button>
            <button onclick="ui.juriTab='progress'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${activeTab === 'progress' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Kemajuan Semua Juri &amp; 50/50</button>
            <button onclick="ui.juriTab='nilai'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${activeTab === 'nilai' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Pemarkahan Saya</button>
          </div>
        ` : ''}
      </div>
    </div>

    ${activeTab === 'tindakan' ? renderKetuaJuriActionDashboard() : activeTab === 'progress' ? renderKetuaJuriProgressPanel() : renderBorangPemarkahanJuri()}
  </div>`;
}

// ==========================================================================
// ENJIN RANTAIAN PENGESAHAN KETUA JURI -> SERAHAN KETUA URUSETIA -> CETAK MC
// ==========================================================================
function getKeputusanRecord(katId) {
  if (!state.keputusanRasmi) state.keputusanRasmi = {};
  if (!state.keputusanRasmi[katId]) {
    const k = getKategori(katId);
    state.keputusanRasmi[katId] = {
      status: 'MENUNGGU_JURI',
      no_rujukan: `KEP-${state.edisiAktif.edisi_id || 'KOL27'}-${k?.kod || katId}-01`,
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_mc_oleh: '',
      masa_cetak_mc: '',
      bil_cetak: 0
    };
  }
  return state.keputusanRasmi[katId];
}

function getCategoryRankedWinners(katId) {
  const finalis = state.peserta
    .filter(p => p.kategori_id === katId && p.layak_akhir)
    .map(p => ({
      ...p,
      avgAwal: calcAvg(p.markah_awal_juri),
      avgAkhir: calcAvg(p.markah_akhir_juri),
      finalScore: calcFinalScore(p),
      bilJuriAwal: p.markah_awal_juri.length,
      bilJuriAkhir: p.markah_akhir_juri.length
    }))
    .sort((a, b) => (b.finalScore ?? -1) - (a.finalScore ?? -1));

  let hasTie = false;
  for (let i = 0; i < Math.min(3, finalis.length - 1); i++) {
    if (finalis[i].finalScore !== null && finalis[i + 1].finalScore !== null &&
        finalis[i].finalScore.toFixed(2) === finalis[i + 1].finalScore.toFixed(2)) {
      hasTie = true;
    }
  }
  const scoredFinalis = finalis.filter(f => f.finalScore !== null).length;
  return { finalis, scoredFinalis, allScored: finalis.length > 0 && scoredFinalis === finalis.length, hasTie };
}

function checkAutoReadyForKetuaJuri(katId) {
  const rec = getKeputusanRecord(katId);
  if (rec.status !== 'MENUNGGU_JURI') return;
  const info = getCategoryRankedWinners(katId);
  if (info.allScored) {
    rec.status = 'PERLU_SAH_KETUA_JURI';
    recordAudit('PENJURIAN', 'SEDIA_SAH_KETUA_JURI', `Semua markah akhir kategori ${getKategori(katId).nama} selesai — notifikasi tindakan dihantar kepada Ketua Juri.`);
    notifyEmailKetuaJuriReady(katId, 'AKHIR');
  }
}

function checkAutoReadyAwalForKetuaJuri(katId) {
  const rec = getFinalisAwalRecord(katId);
  if (rec.status !== 'MENUNGGU_JURI') return;
  const info = getCategoryAwalRanked(katId);
  if (info.allScored) {
    rec.status = 'PERLU_SAH_KETUA_JURI';
    recordAudit('PENJURIAN', 'SEDIA_SAH_FINALIS_AWAL', `Semua markah Pusingan Awal kategori ${getKategori(katId).nama} selesai — notifikasi tindakan dihantar kepada Ketua Juri.`);
    notifyEmailKetuaJuriReady(katId, 'AWAL');
  }
}

function getFinalisAwalRecord(katId) {
  if (!state.pengesahanFinalisAwal) state.pengesahanFinalisAwal = {};
  if (!state.pengesahanFinalisAwal[katId]) {
    const k = getKategori(katId);
    state.pengesahanFinalisAwal[katId] = {
      status: 'MENUNGGU_JURI',
      no_rujukan: `FIN-${state.edisiAktif.edisi_id || 'KOL27'}-${k?.kod || katId}-01`,
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_oleh: '',
      masa_cetak: '',
      bil_cetak: 0
    };
  }
  return state.pengesahanFinalisAwal[katId];
}

function getCategoryAwalRanked(katId) {
  const kat = getKategori(katId);
  const eligible = state.peserta
    .filter(p => p.kategori_id === katId && p.status_semakan !== 'DIBATALKAN' && p.status_semakan !== 'TARIK_DIRI')
    .map(p => ({
      ...p,
      avgAwal: calcAvg(p.markah_awal_juri),
      bilJuriAwal: p.markah_awal_juri.length
    }))
    .sort((a, b) => (b.avgAwal ?? -1) - (a.avgAwal ?? -1));

  const kuota = kat?.kuota_finalis_top_k || 3;
  const topK = eligible.filter((p, idx) => idx < kuota && p.avgAwal !== null);
  const scoredCount = eligible.filter(p => p.avgAwal !== null).length;
  let hasCutoffTie = false;
  if (eligible.length > kuota && eligible[kuota - 1]?.avgAwal !== null && eligible[kuota]?.avgAwal !== null) {
    if (eligible[kuota - 1].avgAwal.toFixed(2) === eligible[kuota].avgAwal.toFixed(2)) {
      hasCutoffTie = true;
    }
  }
  return { eligible, topK, kuota, scoredCount, allScored: eligible.length > 0 && scoredCount === eligible.length, hasCutoffTie };
}

function getKetuaJuriPendingAwalCount() {
  return state.kategori.filter(k => getFinalisAwalRecord(k.kategori_id).status === 'PERLU_SAH_KETUA_JURI').length;
}

function getKetuaJuriPendingAkhirCount() {
  return state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'PERLU_SAH_KETUA_JURI').length;
}

function getKetuaJuriPendingApprovalCount() {
  return getKetuaJuriPendingAwalCount() + getKetuaJuriPendingAkhirCount();
}

function getKetuaUrusetiaPendingAwalCount() {
  return state.kategori.filter(k => getFinalisAwalRecord(k.kategori_id).status === 'DISERAH_KEPADA_URUSETIA').length;
}

function getKetuaUrusetiaPendingAkhirCount() {
  return state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'DISERAH_KEPADA_URUSETIA').length;
}

function getKetuaUrusetiaPendingMcCount() {
  return getKetuaUrusetiaPendingAwalCount() + getKetuaUrusetiaPendingAkhirCount();
}

function getRankMedalLabel(idx) {
  if (idx === 0) return { badge: '🥇 JOHAN', short: 'Johan', stageTitle: 'JOHAN', color: 'bg-amber-400 text-[#111318]' };
  if (idx === 1) return { badge: '🥈 NAIB JOHAN', short: 'Naib Johan', stageTitle: 'NAIB JOHAN', color: 'bg-slate-200 text-slate-900' };
  if (idx === 2) return { badge: '🥉 TEMPAT KETIGA', short: 'Tempat Ketiga', stageTitle: 'TEMPAT KETIGA', color: 'bg-orange-200 text-orange-950' };
  return { badge: `★ SAGUHATI #${idx + 1}`, short: `Saguhati #${idx + 1}`, stageTitle: `HADIAH SAGUHATI (${idx + 1})`, color: 'bg-slate-100 text-slate-700' };
}

function renderKetuaJuriActionDashboard(embeddedInAdmin = false) {
  const pendingAwalKats = state.kategori.filter(k => getFinalisAwalRecord(k.kategori_id).status === 'PERLU_SAH_KETUA_JURI');
  const handedAwalKats = state.kategori.filter(k => {
    const st = getFinalisAwalRecord(k.kategori_id).status;
    return st === 'DISERAH_KEPADA_URUSETIA' || st === 'DICETAK_FINALIS';
  });
  const pendingKats = state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'PERLU_SAH_KETUA_JURI');
  const handedKats = state.kategori.filter(k => {
    const st = getKeputusanRecord(k.kategori_id).status;
    return st === 'DISERAH_KEPADA_URUSETIA' || st === 'DICETAK_MC';
  });
  const waitingKats = state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'MENUNGGU_JURI');
  const totalPending = pendingAwalKats.length + pendingKats.length;

  return `
  <div class="space-y-6">
    <!-- 1. BANNER BALLOON NOTIFIKASI KETUA JURI (PUSINGAN AWAL FINALIS + PUSINGAN AKHIR 50/50) -->
    ${totalPending > 0 ? `
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#111318] via-neutral-900 to-amber-950 text-white border-2 border-amber-400 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-start gap-3">
          <div class="relative p-2.5 rounded-xl bg-red-600/25 border border-red-400/60 shrink-0">
            <i data-lucide="bell-ring" class="w-5 h-5 text-amber-300"></i>
            <span class="balloon-badge absolute -top-2 -right-2">${totalPending}</span>
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Notifikasi Tindakan Ketua Juri · Pusingan Awal &amp; Pusingan Akhir</div>
            <h3 class="font-heading font-extrabold text-base sm:text-lg">
              ${totalPending} Pengesahan Menunggu Tindakan Anda (${pendingAwalKats.length} Senarai Finalis Awal · ${pendingKats.length} Keputusan Akhir 50/50)
            </h3>
            <p class="text-xs text-slate-300 mt-0.5">
              Semak senarai <strong>Finalis Top-K (Pusingan Awal)</strong> dan <strong>Keputusan 50/50 (Pusingan Akhir)</strong> di bawah, cetak untuk tandatangan rasmi jika perlu, dan sahkan untuk serahan terus ke Ketua Urusetia.
            </p>
          </div>
        </div>
        <div class="text-right shrink-0">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 text-white font-mono-code text-xs font-extrabold">
            ● ${totalPending} PERLU DISAHKAN
          </span>
        </div>
      </div>
    ` : `
      <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 text-sm font-bold">
          <span class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center">✔</span>
          <div>
            <div>Semua Senarai Finalis (Pusingan Awal) &amp; Keputusan Akhir yang selesai telah disahkan oleh Ketua Juri!</div>
            <div class="text-xs font-normal text-emerald-800">Anda masih boleh mencetak/muat turun PDF 1 muka surat A4 bagi dokumen rasmi di bawah.</div>
          </div>
        </div>
      </div>
    `}

    <!-- 2. VISUAL RANTAIAN PENGESAHAN 3 LANGKAH -->
    <div class="grid sm:grid-cols-3 gap-3 text-xs">
      <div class="academic-card p-3.5 border-l-4 ${pendingAwalKats.length ? 'border-red-600 bg-amber-50/40' : 'border-emerald-500'}">
        <div class="flex items-center justify-between">
          <span class="font-mono-code text-[10px] font-bold ${pendingAwalKats.length ? 'text-red-700' : 'text-emerald-700'}">PUSINGAN AWAL · FINALIS TOP-K</span>
          ${pendingAwalKats.length ? `<span class="balloon-badge">${pendingAwalKats.length}</span>` : ''}
        </div>
        <div class="font-heading font-bold text-sm text-[#111318] mt-0.5">Pengesahan &amp; Cetakan Finalis</div>
        <div class="text-slate-500 mt-0.5">${pendingAwalKats.length} perlu disahkan · ${handedAwalKats.length} telah disahkan</div>
      </div>
      <div class="academic-card p-3.5 border-l-4 ${pendingKats.length ? 'border-red-600 bg-amber-50/40' : 'border-emerald-500'}">
        <div class="flex items-center justify-between">
          <span class="font-mono-code text-[10px] font-bold ${pendingKats.length ? 'text-red-700' : 'text-emerald-700'}">PUSINGAN AKHIR · KEPUTUSAN 50/50</span>
          ${pendingKats.length ? `<span class="balloon-badge">${pendingKats.length}</span>` : ''}
        </div>
        <div class="font-heading font-bold text-sm text-[#111318] mt-0.5">Pengesahan Keputusan Muktamad</div>
        <div class="text-slate-500 mt-0.5">${pendingKats.length} perlu disahkan · ${handedKats.length} telah diserahkan</div>
      </div>
      <div class="academic-card p-3.5 border-l-4 border-[#111318]">
        <div class="font-mono-code text-[10px] font-bold text-[#A16207]">KETUA URUSETIA · CETAKAN RASMI A4</div>
        <div class="font-heading font-bold text-sm text-[#111318] mt-0.5">Cetakan Finalis &amp; Skrip MC</div>
        <div class="text-slate-500 mt-0.5">${handedAwalKats.length} senarai finalis · ${handedKats.length} skrip MC diserahkan</div>
      </div>
    </div>

    <!-- 2B. SEKSYEN A: PENGESAHAN SENARAI FINALIS PUSINGAN AWAL (TOP-K) -->
    ${pendingAwalKats.length ? `
      <div class="space-y-5">
        <h3 class="font-heading font-extrabold text-lg text-[#111318] flex items-center gap-2">
          <span>★ Pusingan Awal: Senarai Finalis Menunggu Pengesahan Ketua Juri</span>
          <span class="balloon-badge">${pendingAwalKats.length}</span>
        </h3>
        ${pendingAwalKats.map(k => {
          const rec = getFinalisAwalRecord(k.kategori_id);
          const info = getCategoryAwalRanked(k.kategori_id);
          const venueAkhir = getVenue(k.venue_akhir_id || 'V6');
          return `
            <form onsubmit="handleApproveFinalisAwalKetuaJuri(event, '${k.kategori_id}')" class="academic-card overflow-hidden border-2 border-sky-500 shadow-lg">
              <div class="perak-tristripe"></div>
              <div class="kalumpang-pattern-dark text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold">★ PUSINGAN AWAL · PERLU SAH FINALIS</span>
                    <span class="font-mono-code text-[11px] text-amber-300 font-bold">${esc(rec.no_rujukan)}</span>
                  </div>
                  <h4 class="font-heading font-extrabold text-lg">${esc(k.nama)} — Pengesahan Senarai Top-${info.kuota} Finalis ke Pusingan Akhir</h4>
                  <div class="text-[11px] text-slate-300 mt-0.5">Venue Pusingan Akhir: <strong>${esc(venueAkhir?.nama || 'Venue 6')} (${esc(venueAkhir?.lokasi || 'Dewan Besar')})</strong></div>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" onclick="openFinalisAwalPrintModal('${k.kategori_id}')" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-amber-400/50 text-amber-200 text-[11px] font-extrabold">
                    🖨 Pratonton / Cetak A4
                  </button>
                  <span class="px-3 py-1.5 rounded-lg bg-amber-400 text-[#111318] font-mono-code text-xs font-extrabold">
                    Top-${info.topK.length} / ${info.eligible.length} Layak
                  </span>
                </div>
              </div>

              ${info.hasCutoffTie ? `
                <div class="px-5 py-3 bg-amber-50 border-b border-amber-300 text-xs font-bold text-amber-950">
                  ⚠ Perhatian Ketua Juri: Terdapat markah seri (tie) pada garisan pemotongan Top-${info.kuota}. Sila nyatakan catatan pengesahan tie-break di bawah.
                </div>
              ` : ''}

              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
                    <tr>
                      <th class="px-4 py-2.5">Rank</th>
                      <th class="px-4 py-2.5">Peserta, Sekolah &amp; Tajuk</th>
                      <th class="px-4 py-2.5 text-center whitespace-nowrap">Venue Awal</th>
                      <th class="px-4 py-2.5 text-right whitespace-nowrap">Purata Awal</th>
                      <th class="px-4 py-2.5 text-center whitespace-nowrap">Status Finalis</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${info.eligible.map((p, idx) => {
                      const isTop = idx < info.kuota && p.avgAwal !== null;
                      return `
                        <tr class="${isTop ? 'bg-amber-50/75' : 'bg-white text-slate-500'}">
                          <td class="px-4 py-2.5 font-mono-code font-extrabold">#${idx + 1}</td>
                          <td class="px-4 py-2.5">
                            <div class="font-bold ${isTop ? 'text-[#111318]' : 'text-slate-600'}">${esc(p.nama_ketua)} <span class="font-mono-code text-[10px] text-[#A16207]">(${esc(p.peserta_id)})</span></div>
                            <div class="text-[11px] text-slate-500">${esc(p.organisasi)}${p.ahli?.length ? ` · Ahli: ${esc(p.ahli.join(', '))}` : ''}</div>
                            <div class="text-[11px] text-slate-500 line-clamp-1">${esc(p.tajuk)}</div>
                          </td>
                          <td class="px-4 py-2.5 text-center font-mono-code text-[11px] font-bold">${esc(p.venue_awal_id)}</td>
                          <td class="px-4 py-2.5 text-right font-mono-code font-extrabold text-sm">${p.avgAwal !== null ? p.avgAwal.toFixed(2) : '—'} <span class="text-[10px] text-slate-400 font-normal">(${p.bilJuriAwal}j)</span></td>
                          <td class="px-4 py-2.5 text-center whitespace-nowrap">
                            ${isTop
                              ? `<span class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 font-extrabold text-[10px]">★ LAYAK FINALIS</span>`
                              : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-semibold">Tidak Layak</span>`}
                          </td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              <div class="p-5 bg-[#F8F7F4] border-t border-slate-200 space-y-3">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Catatan Pengesahan Senarai Finalis Pusingan Awal (Pilihan)</label>
                  <input id="kj-awal-note-${k.kategori_id}" type="text" placeholder="Contoh: Senarai Top-${info.kuota} finalis disemak purata markah Pusingan Awal dan disahkan layak ke Pusingan Akhir." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
                </div>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label class="flex items-center gap-2 text-xs font-bold text-[#111318] cursor-pointer">
                    <input id="kj-awal-chk-${k.kategori_id}" type="checkbox" required class="w-4 h-4 accent-[#111318]" />
                    <span>Saya mengesahkan senarai <strong>Top-${info.topK.length} Finalis ${esc(k.nama)}</strong> ini layak ke Pusingan Akhir untuk cetakan &amp; serahan kepada Ketua Urusetia.</span>
                  </label>
                  <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs whitespace-nowrap shadow-md">
                    ✔ Sahkan Finalis &amp; Serah ke Ketua Urusetia →
                  </button>
                </div>
              </div>
            </form>`;
        }).join('')}
      </div>
    ` : ''}

    <!-- 2C. REKOD SENARAI FINALIS PUSINGAN AWAL YANG SUDAH DISAHKAN (BOLEH CETAK A4 / PDF) -->
    ${handedAwalKats.length ? `
      <div class="space-y-3">
        <h3 class="font-heading font-bold text-base text-[#111318]">✔ Senarai Finalis Pusingan Awal Telah Disahkan (${handedAwalKats.length})</h3>
        <div class="grid md:grid-cols-2 gap-4">
          ${handedAwalKats.map(k => {
            const rec = getFinalisAwalRecord(k.kategori_id);
            const info = getCategoryAwalRanked(k.kategori_id);
            return `
              <div class="academic-card p-4 border-l-4 ${rec.status === 'DICETAK_FINALIS' ? 'border-emerald-600' : 'border-sky-500'} space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(rec.no_rujukan)} · PUSINGAN AWAL</span>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${rec.status === 'DICETAK_FINALIS' ? 'bg-emerald-100 text-emerald-900' : 'bg-sky-100 text-sky-900'}">
                    ${rec.status === 'DICETAK_FINALIS' ? `✔ Dicetak & Disahkan (${rec.bil_cetak}×)` : '📨 Diserah ke Ketua Urusetia'}
                  </span>
                </div>
                <div class="font-heading font-extrabold text-base text-[#111318]">${esc(k.nama)} (Top-${info.topK.length} Finalis)</div>
                <div class="text-[11px] text-slate-500">Disahkan oleh ${esc(rec.disahkan_oleh)} · ${esc(rec.masa_disahkan)}</div>
                <div class="pt-1">
                  <button type="button" onclick="openFinalisAwalPrintModal('${k.kategori_id}')" class="px-3.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold">
                    🖨 Pratonton / Download PDF Finalis (A4)
                  </button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <!-- 3. SENARAI KEPUTUSAN MENUNGGU PENGESAHAN KETUA JURI -->
    ${pendingKats.length ? `
      <div class="space-y-5">
        <h3 class="font-heading font-extrabold text-lg text-[#111318] flex items-center gap-2">
          <span>Keputusan Menunggu Pengesahan Ketua Juri</span>
          <span class="balloon-badge">${pendingKats.length}</span>
        </h3>
        ${pendingKats.map(k => {
          const rec = getKeputusanRecord(k.kategori_id);
          const info = getCategoryRankedWinners(k.kategori_id);
          return `
            <form onsubmit="handleApproveKeputusanKetuaJuri(event, '${k.kategori_id}')" class="academic-card overflow-hidden border-2 border-amber-400 shadow-lg">
              <div class="perak-tristripe"></div>
              <div class="kalumpang-pattern-dark text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold">⚠ PERLU PENGESAHAN KETUA JURI</span>
                    <span class="font-mono-code text-[11px] text-amber-300 font-bold">${esc(rec.no_rujukan)}</span>
                  </div>
                  <h4 class="font-heading font-extrabold text-lg">${esc(k.nama)} — Keputusan Rasmi (${state.edisiAktif.berat_awal_pct}% Awal + ${state.edisiAktif.berat_akhir_pct}% Akhir)</h4>
                </div>
                <span class="px-3 py-1 rounded-lg bg-white/10 text-amber-200 font-mono-code text-xs font-bold">
                  ${info.scoredFinalis} / ${info.finalis.length} Finalis Lengkap Markah
                </span>
              </div>

              ${info.hasTie ? `
                <div class="px-5 py-3 bg-amber-50 border-b border-amber-300 text-xs font-bold text-amber-950">
                  ⚠ Perhatian Ketua Juri: Terdapat markah seri (tie) dalam kalangan pemenang utama. Sila masukkan catatan pengesahan tie-break sebelum menyerahkan kepada Ketua Urusetia.
                </div>
              ` : ''}

              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
                    <tr>
                      <th class="px-4 py-3">Keputusan</th>
                      <th class="px-4 py-3">Peserta, Institusi &amp; Tajuk</th>
                      <th class="px-4 py-3 text-right whitespace-nowrap">Awal (${state.edisiAktif.berat_awal_pct}%)</th>
                      <th class="px-4 py-3 text-right whitespace-nowrap">Akhir (${state.edisiAktif.berat_akhir_pct}%)</th>
                      <th class="px-4 py-3 text-right whitespace-nowrap">Muktamad</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${info.finalis.map((p, idx) => {
                      const rk = getRankMedalLabel(idx);
                      return `
                        <tr class="${idx === 0 ? 'bg-amber-50/75' : 'bg-white'}">
                          <td class="px-4 py-3 whitespace-nowrap">
                            <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${rk.color}">${rk.badge}</span>
                          </td>
                          <td class="px-4 py-3">
                            <div class="font-bold text-[#111318]">${esc(p.nama_ketua)} <span class="font-mono-code text-[10px] text-[#A16207]">(${esc(p.peserta_id)})</span></div>
                            <div class="text-[11px] text-slate-600">${esc(p.organisasi)}${p.ahli?.length ? ` · Ahli: ${esc(p.ahli.join(', '))}` : ''}</div>
                            <div class="text-[11px] text-slate-500 mt-0.5 line-clamp-1">${esc(p.tajuk)}</div>
                          </td>
                          <td class="px-4 py-3 text-right font-mono-code whitespace-nowrap">${p.avgAwal !== null ? p.avgAwal.toFixed(2) : '—'} <span class="text-[10px] text-slate-400">(${p.bilJuriAwal}j)</span></td>
                          <td class="px-4 py-3 text-right font-mono-code whitespace-nowrap">${p.avgAkhir !== null ? p.avgAkhir.toFixed(2) : '—'} <span class="text-[10px] text-slate-400">(${p.bilJuriAkhir}j)</span></td>
                          <td class="px-4 py-3 text-right font-mono-code text-base font-extrabold text-[#111318] whitespace-nowrap">${p.finalScore !== null ? p.finalScore.toFixed(2) : '—'}</td>
                        </tr>`;
                    }).join('')}
                  </tbody>
                </table>
              </div>

              <div class="p-5 bg-[#F8F7F4] border-t border-slate-200 space-y-3">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Catatan Pengesahan Ketua Juri (Pilihan)</label>
                  <input id="kj-note-${k.kategori_id}" type="text" placeholder="Contoh: Semua markah panel juri disemak teliti dan disahkan muktamad untuk pengumuman rasmi." class="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
                </div>
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <label class="flex items-center gap-2 text-xs font-bold text-[#111318] cursor-pointer">
                    <input id="kj-chk-${k.kategori_id}" type="checkbox" required class="w-4 h-4 accent-[#111318]" />
                    <span>Saya mengesahkan keputusan <strong>${esc(k.nama)}</strong> ini adalah muktamad untuk diserahkan kepada Ketua Urusetia.</span>
                  </label>
                  <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs whitespace-nowrap shadow-md">
                    ✔ Sahkan &amp; Serah kepada Ketua Urusetia →
                  </button>
                </div>
              </div>
            </form>`;
        }).join('')}
      </div>
    ` : ''}

    <!-- 4. REKOD KEPUTUSAN YANG SUDAH DISAHKAN & DISERAHKAN -->
    ${handedKats.length ? `
      <div class="space-y-3">
        <h3 class="font-heading font-bold text-base text-[#111318]">Keputusan Telah Disahkan &amp; Diserahkan kepada Ketua Urusetia (${handedKats.length})</h3>
        <div class="grid md:grid-cols-2 gap-4">
          ${handedKats.map(k => {
            const rec = getKeputusanRecord(k.kategori_id);
            const info = getCategoryRankedWinners(k.kategori_id);
            const johan = info.finalis[0];
            return `
              <div class="academic-card p-4 border-l-4 ${rec.status === 'DICETAK_MC' ? 'border-emerald-600' : 'border-amber-400'} space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(rec.no_rujukan)}</span>
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${rec.status === 'DICETAK_MC' ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-950'}">
                    ${rec.status === 'DICETAK_MC' ? '✔ Telah Dicetak & Diserah ke MC' : '📨 Diterima Ketua Urusetia (Belum Cetak MC)'}
                  </span>
                </div>
                <div class="font-heading font-extrabold text-base text-[#111318]">${esc(k.nama)}</div>
                ${johan ? `<div class="text-xs text-slate-700">🥇 <strong>Johan:</strong> ${esc(johan.nama_ketua)} (${johan.finalScore?.toFixed(2)}/100)</div>` : ''}
                <div class="text-[11px] text-slate-500">Disahkan oleh ${esc(rec.disahkan_oleh)} · ${esc(rec.masa_disahkan)}</div>
                ${embeddedInAdmin ? `
                  <div class="pt-1">
                    <button type="button" onclick="openMcPrintPreviewModal('${k.kategori_id}')" class="px-3 py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold">🖨 Lihat / Cetak Skrip MC</button>
                  </div>
                ` : ''}
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}

    <!-- 5. KATEGORI MASIH DALAM PENJURIAN -->
    ${waitingKats.length ? `
      <div class="academic-card p-4 space-y-2.5">
        <div class="text-xs font-bold text-slate-600">Kategori Masih Dalam Proses Penjurian (${waitingKats.length})</div>
        <div class="grid sm:grid-cols-2 gap-3">
          ${waitingKats.map(k => {
            const info = getCategoryRankedWinners(k.kategori_id);
            return `
              <div class="p-3 rounded-xl bg-[#F8F7F4] border border-slate-200 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div class="font-bold text-[#111318]">${esc(k.nama)}</div>
                  <div class="text-[11px] text-slate-500">Finalis dinilai: ${info.scoredFinalis} / ${info.finalis.length}</div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold">⏳ Belum Selesai</span>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}
  </div>`;
}

function handleApproveFinalisAwalKetuaJuri(e, katId) {
  e.preventDefault();
  if (!hasRole('KETUA_JURI', 'SUPER_ADMIN')) return;
  const user = getSsoUser();
  const kat = getKategori(katId);
  const rec = getFinalisAwalRecord(katId);
  const info = getCategoryAwalRanked(katId);
  const noteEl = document.getElementById(`kj-awal-note-${katId}`);
  const catatan = noteEl ? noteEl.value.trim() : '';

  // Kemaskini flag layak_akhir mengikut Top-K rasmi yang disahkan
  const topIds = new Set(info.topK.map(p => p.peserta_id));
  state.peserta.filter(p => p.kategori_id === katId).forEach(p => {
    p.layak_akhir = topIds.has(p.peserta_id);
    if (p.layak_akhir && !p.venue_akhir_id) p.venue_akhir_id = kat.venue_akhir_id || 'V6';
  });

  rec.status = 'DISERAH_KEPADA_URUSETIA';
  rec.disahkan_oleh = `${user.nama} (${user.juri_gelaran || 'Ketua Juri'})`;
  rec.masa_disahkan = `12 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  rec.catatan_ketua_juri = catatan || `Senarai Top-${info.topK.length} Finalis Pusingan Awal bagi ${kat.nama} disemak dan disahkan oleh Ketua Juri.`;

  recordAudit('PENJURIAN', 'SAH_FINALIS_AWAL_KETUA_JURI', `${rec.disahkan_oleh} mengesahkan senarai Top-${info.topK.length} Finalis Pusingan Awal ${kat.nama} (${rec.no_rujukan}) & menyerahkan kepada Ketua Urusetia.`);
  notifyEmailFinalistsConfirmed(katId, info.topK, rec);
  renderChrome();
  renderCurrentPage();
  showToast(`✔ Senarai Top-${info.topK.length} Finalis ${kat.nama} (${rec.no_rujukan}) disahkan & diserahkan kepada Ketua Urusetia untuk cetakan rasmi A4!`);
}

function buildOfficialFinalisAwalSheetHtml(katId) {
  const ed = state.edisiAktif;
  const kat = getKategori(katId);
  const rec = getFinalisAwalRecord(katId);
  const info = getCategoryAwalRanked(katId);
  const venueAkhir = getVenue(kat.venue_akhir_id || 'V6') || state.venues[0];
  const user = getSsoUser();
  const kjUser = state.ssoProfiles.find(u => u.peranan.includes('KETUA_JURI'));
  const kuUser = state.ssoProfiles.find(u => u.peranan.includes('KETUA_URUSETIA'));
  const kjName = (rec.disahkan_oleh || kjUser?.nama || 'Ketua Juri').replace(/\s*\(Ketua Juri\)\s*$/i, '');
  const kuName = (rec.diserahkan_oleh || kuUser?.nama || user.nama || 'Ketua Urusetia').replace(/\s*\((Ketua Urusetia|Super Admin)\)\s*$/i, '');
  const isApproved = rec.status === 'DISERAH_KEPADA_URUSETIA' || rec.status === 'DICETAK_FINALIS';

  return `
  <div class="bg-white text-[#111318] border border-slate-300 rounded-xl overflow-hidden">
    <div class="perak-tristripe"></div>
    <div class="px-5 py-3.5 border-b-2 border-[#111318] flex items-start justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="p-1.5 rounded-xl bg-[#111318] shrink-0">${KALUMPANG_SVG(30, '#FACC15')}</div>
        <div>
          <div class="text-[9px] font-extrabold uppercase tracking-widest text-[#A16207]">${esc(ed.anjuran)}</div>
          <h2 class="font-heading text-base sm:text-lg font-extrabold text-[#111318] leading-tight">SENARAI RASMI FINALIS LAYAK KE PUSINGAN AKHIR</h2>
          <div class="text-xs font-bold text-slate-700">${esc(ed.nama_program)} (${ed.tahun}) · Kategori: ${esc(kat.nama)} (Top-${info.topK.length})</div>
          <div class="text-[10px] text-slate-500">${esc(ed.dikuasakan_oleh)}</div>
        </div>
      </div>
      <div class="text-right shrink-0 space-y-0.5">
        <span class="inline-block px-2 py-0.5 rounded ${isApproved ? 'bg-emerald-700' : 'bg-amber-600'} text-white text-[9px] font-extrabold tracking-wider">
          ${isApproved ? 'DISAHKAN KETUA JURI' : 'DRAF SEMAKAN KETUA JURI'}
        </span>
        <div class="font-mono-code text-[11px] font-bold text-[#111318]">Ruj: ${esc(rec.no_rujukan)}</div>
        <div class="text-[9px] text-slate-500">Venue Akhir: ${esc(venueAkhir?.kod || 'VENUE 6')} (${esc(venueAkhir?.lokasi || 'Dewan Besar')})</div>
      </div>
    </div>

    <div class="px-5 py-3.5 space-y-3">
      <div class="px-3.5 py-2 rounded-lg bg-amber-50/80 border border-amber-300 text-[11px] text-amber-950 flex flex-wrap items-center justify-between gap-2">
        <span><strong>★ Pusingan Akhir:</strong> ${esc(venueAkhir?.nama || 'Venue 6')} (${esc(venueAkhir?.lokasi || 'Dewan Besar')}) · Tarikh: <strong>${esc(ed.tarikh_hari_akhir || '13 Ogos 2027')}</strong></span>
        <span class="font-mono-code font-bold">Jumlah Finalis: ${info.topK.length} Penyertaan</span>
      </div>

      <div class="border border-slate-300 rounded-xl overflow-hidden">
        <table class="w-full text-left text-[11px]">
          <thead class="bg-[#111318] text-amber-300 uppercase text-[10px]">
            <tr>
              <th class="px-3 py-2 text-center w-10">Bil</th>
              <th class="px-3 py-2 whitespace-nowrap">ID Finalis</th>
              <th class="px-3 py-2">Ketua Pembentang &amp; Ahli</th>
              <th class="px-3 py-2">Sekolah / Organisasi</th>
              <th class="px-3 py-2">Tajuk Pembentangan</th>
              ${ui.finalisPrintShowScores ? `<th class="px-3 py-2 text-right whitespace-nowrap">Purata Awal</th>` : ''}
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            ${info.topK.map((p, idx) => `
              <tr class="${idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F7F4]'}">
                <td class="px-3 py-2.5 text-center font-mono-code font-extrabold text-[#111318]">${idx + 1}</td>
                <td class="px-3 py-2.5 font-mono-code font-extrabold text-[#A16207] whitespace-nowrap">${esc(p.peserta_id)}</td>
                <td class="px-3 py-2.5">
                  <div class="font-bold text-[#111318]">${esc(p.nama_ketua)}</div>
                  ${p.ahli?.length ? `<div class="text-[10px] text-slate-500">Ahli: ${esc(p.ahli.join(', '))}</div>` : ''}
                </td>
                <td class="px-3 py-2.5 font-semibold text-slate-700">${esc(p.organisasi)}</td>
                <td class="px-3 py-2.5 text-slate-700 leading-snug">${esc(p.tajuk)}</td>
                ${ui.finalisPrintShowScores ? `<td class="px-3 py-2.5 text-right font-mono-code font-extrabold text-[#111318] whitespace-nowrap">${p.avgAwal !== null ? p.avgAwal.toFixed(2) : '—'}</td>` : ''}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      ${rec.catatan_ketua_juri ? `
        <div class="px-3.5 py-2 rounded-lg bg-[#F8F7F4] border border-slate-200 text-[11px] text-slate-700">
          <strong>Catatan Pengesahan Ketua Juri:</strong> ${esc(rec.catatan_ketua_juri)}
        </div>
      ` : ''}
    </div>

    <!-- BLOK TANDATANGAN PENGESAHAN KETUA JURI & KETUA URUSETIA -->
    <div class="px-5 py-4 bg-[#F8F7F4] border-t-2 border-[#111318] grid grid-cols-2 gap-8 text-[11px]">
      <div class="flex flex-col justify-between space-y-1.5">
        <div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-600">1. Disahkan Oleh (Ketua Juri)</div>
        <div class="pt-9 border-b border-dashed border-slate-600"></div>
        <div class="space-y-0.5 pt-0.5">
          <div class="text-[9px] text-slate-500">Tandatangan &amp; Cop Rasmi Ketua Juri</div>
          <div class="font-heading font-extrabold text-xs text-[#111318]">${esc(kjName)}</div>
          <div class="text-[10px] font-semibold text-slate-700">Ketua Juri · Panel Penjurian ${esc(ed.nama_program)}</div>
          <div class="font-mono-code text-[9px] ${isApproved ? 'text-emerald-700' : 'text-amber-700'} font-semibold">
            ${isApproved ? `✔ Sah Sistem: ${esc(rec.masa_disahkan)}` : '⏳ Menunggu Pengesahan Digital Sistem'}
          </div>
        </div>
      </div>
      <div class="flex flex-col justify-between space-y-1.5 border-l border-slate-300 pl-6">
        <div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-600">2. Disemak &amp; Diterima Oleh (Ketua Urusetia)</div>
        <div class="pt-9 border-b border-dashed border-slate-600"></div>
        <div class="space-y-0.5 pt-0.5">
          <div class="text-[9px] text-slate-500">Tandatangan &amp; Cop Rasmi Ketua Urusetia</div>
          <div class="font-heading font-extrabold text-xs text-[#111318]">${esc(kuName)}</div>
          <div class="text-[10px] font-semibold text-slate-700">Ketua Urusetia Kolokium</div>
          <div class="font-mono-code text-[9px] text-slate-500">Tarikh / Masa Cetak: ${esc(rec.masa_cetak || formatNowTime())}</div>
        </div>
      </div>
    </div>

  </div>`;
}

function openFinalisAwalPrintModal(katId) {
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const kat = getKategori(katId);
  const sheetHtml = buildOfficialFinalisAwalSheetHtml(katId);

  openModal(`
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Cetakan Rasmi 1 Muka Surat A4 · Senarai Finalis Pusingan Awal</div>
          <h3 class="font-heading font-extrabold text-base">Pratonton Senarai Finalis — ${esc(kat.nama)}</h3>
        </div>
        <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
      </div>
      <div class="px-5 py-2.5 bg-[#F8F7F4] border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span class="text-slate-600 font-semibold">Lengkap dengan ruang tandatangan <strong>Ketua Juri</strong> &amp; <strong>Ketua Urusetia</strong>.</span>
        <label class="flex items-center gap-1.5 font-bold text-slate-700 cursor-pointer">
          <input type="checkbox" ${ui.finalisPrintShowScores ? 'checked' : ''} onchange="ui.finalisPrintShowScores=this.checked; openFinalisAwalPrintModal('${katId}');" class="accent-[#111318]" />
          <span>Papar Purata Markah Awal</span>
        </label>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-5 bg-slate-200/70">
      <div id="finalis-awal-preview-box">${sheetHtml}</div>
    </div>

    <div class="shrink-0 px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span class="text-[11px] text-slate-500">Pilih <strong>Download PDF (A4)</strong> atau <strong>Cetak A4</strong> untuk pengesahan tandatangan Ketua Juri.</span>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Tutup</button>
        <button id="btn-finalis-awal-pdf" type="button" onclick="downloadFinalisAwalPdf('${katId}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download PDF (A4)</span>
        </button>
        <button type="button" onclick="printFinalisAwalSheet('${katId}')" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak A4</span>
        </button>
      </div>
    </div>
  `, 'max-w-4xl', true);
}

function markFinalisAwalPrinted(katId, silent = false, actionCode = 'CETAK_FINALIS_AWAL', actionVerb = 'mencetak') {
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const user = getSsoUser();
  const kat = getKategori(katId);
  const rec = getFinalisAwalRecord(katId);
  if (rec.status === 'DISERAH_KEPADA_URUSETIA' || rec.status === 'DICETAK_FINALIS') {
    rec.status = 'DICETAK_FINALIS';
  }
  rec.diserahkan_oleh = `${user.nama} (${user.juri_gelaran || (hasRole('SUPER_ADMIN') ? 'Super Admin' : 'Ketua Urusetia')})`;
  rec.masa_cetak = `12 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  rec.bil_cetak = (rec.bil_cetak || 0) + 1;
  recordAudit('PENJURIAN', actionCode, `${rec.diserahkan_oleh} ${actionVerb} Senarai Rasmi Finalis Pusingan Awal bagi ${kat.nama} (${rec.no_rujukan}, salinan #${rec.bil_cetak}).`);
  renderChrome();
  renderCurrentPage();
  if (!silent) {
    showToast(`✔ Senarai Rasmi Finalis ${kat.nama} direkodkan sebagai telah dicetak & sedia untuk pengesahan tandatangan!`);
  }
}

function downloadFinalisAwalPdf(katId) {
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const kat = getKategori(katId);
  const rec = getFinalisAwalRecord(katId);
  const safeRef = (rec.no_rujukan || kat.kod || 'FIN').replace(/[^A-Za-z0-9_-]+/g, '_');
  const filename = `Senarai_Rasmi_Finalis_${safeRef}.pdf`;

  markFinalisAwalPrinted(katId, true, 'MUAT_TURUN_PDF_FINALIS', 'memuat turun PDF A4');

  const sourceEl = document.getElementById('finalis-awal-preview-box');
  const btn = document.getElementById('btn-finalis-awal-pdf');

  if (typeof window.html2pdf === 'function' && sourceEl) {
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Menjana PDF (1 Page A4)...</span>';
    }
    sourceEl.innerHTML = buildOfficialFinalisAwalSheetHtml(katId);
    exportSinglePageA4Pdf(sourceEl, filename, 8)
      .then(() => {
        showToast(`⬇ Fail PDF Senarai Finalis "${filename}" (1 muka surat A4) berjaya dimuat turun!`);
      })
      .catch(() => {
        showToast('Gunakan butang "Cetak A4" → Save as PDF untuk simpan senarai finalis.', 'warn');
      })
      .finally(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="file-down" class="w-4 h-4"></i><span>Download PDF (A4)</span>';
          refreshIcons();
        }
      });
  } else {
    const printHost = document.getElementById('print-mc-sheet');
    if (printHost) printHost.innerHTML = buildOfficialFinalisAwalSheetHtml(katId);
    showToast(`Pilih "Save as PDF" pada tetingkap cetakan untuk simpan "${filename}".`, 'warn');
    setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
  }
}

function printFinalisAwalSheet(katId) {
  if (!hasRole('KETUA_JURI', 'KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  markFinalisAwalPrinted(katId, true, 'CETAK_FINALIS_AWAL', 'mencetak A4');
  const printHost = document.getElementById('print-mc-sheet');
  if (printHost) {
    printHost.innerHTML = buildOfficialFinalisAwalSheetHtml(katId);
  }
  showToast(`🖨 Senarai Rasmi Finalis ${getKategori(katId).nama} dihantar ke pencetak A4!`);
  setTimeout(() => {
    try { window.print(); } catch (e) {}
  }, 120);
}

function handleApproveKeputusanKetuaJuri(e, katId) {
  e.preventDefault();
  if (!hasRole('KETUA_JURI', 'SUPER_ADMIN')) return;
  const user = getSsoUser();
  const kat = getKategori(katId);
  const rec = getKeputusanRecord(katId);
  const noteEl = document.getElementById(`kj-note-${katId}`);
  const catatan = noteEl ? noteEl.value.trim() : '';

  rec.status = 'DISERAH_KEPADA_URUSETIA';
  rec.disahkan_oleh = `${user.nama} (${user.juri_gelaran || 'Ketua Juri'})`;
  rec.masa_disahkan = `13 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  rec.catatan_ketua_juri = catatan || `Keputusan muktamad kategori ${kat.nama} disemak dan disahkan oleh Ketua Juri.`;

  recordAudit('PENJURIAN', 'SAH_SERAH_KETUA_URUSETIA', `${rec.disahkan_oleh} mengesahkan keputusan rasmi ${kat.nama} (${rec.no_rujukan}) dan menyerahkan kepada Ketua Urusetia.`);
  notifyEmailMcHandoffConfirmed(katId, rec);
  renderChrome();
  renderCurrentPage();
  showToast(`✔ Keputusan rasmi ${kat.nama} (${rec.no_rujukan}) disahkan & diserahkan! Balloon Notifikasi telah dihantar kepada Ketua Urusetia.`);
}

function renderKetuaUrusetiaActionDashboard() {
  const readyAwal = state.kategori.filter(k => getFinalisAwalRecord(k.kategori_id).status === 'DISERAH_KEPADA_URUSETIA');
  const printedAwal = state.kategori.filter(k => getFinalisAwalRecord(k.kategori_id).status === 'DICETAK_FINALIS');
  const readyForMc = state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'DISERAH_KEPADA_URUSETIA');
  const printedMc = state.kategori.filter(k => getKeputusanRecord(k.kategori_id).status === 'DICETAK_MC');
  const waitingKj = state.kategori.filter(k => {
    const st = getKeputusanRecord(k.kategori_id).status;
    return st === 'PERLU_SAH_KETUA_JURI' || st === 'MENUNGGU_JURI';
  });
  const totalReady = readyAwal.length + readyForMc.length;

  return `
  <div class="space-y-6">
    <!-- 1. BANNER BALLOON TINDAKAN KETUA URUSETIA (FINALIS PUSINGAN AWAL + KEPUTUSAN AKHIR MC) -->
    ${totalReady > 0 ? `
      <div class="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#111318] via-neutral-900 to-emerald-950 text-white border-2 border-amber-400 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-start gap-3">
          <div class="relative p-2.5 rounded-xl bg-red-600/25 border border-red-400/60 shrink-0">
            <i data-lucide="printer" class="w-5 h-5 text-amber-300"></i>
            <span class="balloon-badge absolute -top-2 -right-2">${totalReady}</span>
          </div>
          <div>
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Notifikasi Tindakan Ketua Urusetia · Serahan Rasmi Ketua Juri</div>
            <h3 class="font-heading font-extrabold text-base sm:text-lg">
              ${totalReady} Dokumen Rasmi Diterima (${readyAwal.length} Senarai Finalis Awal · ${readyForMc.length} Skrip MC Pusingan Akhir)
            </h3>
            <p class="text-xs text-slate-300 mt-0.5">
              Cetak atau muat turun PDF 1 muka surat A4 bagi <strong>Senarai Finalis Pusingan Awal</strong> (untuk pengesahan tandatangan &amp; edaran) serta <strong>Skrip Rasmi MC Pusingan Akhir</strong>.
            </p>
          </div>
        </div>
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600 text-white font-mono-code text-xs font-extrabold shrink-0">
          ● ${totalReady} SEDIA CETAK A4
        </span>
      </div>
    ` : `
      <div class="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-center gap-3 text-sm font-bold">
        <span class="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">✔</span>
        <div>
          <div>Semua Senarai Finalis (Pusingan Awal) &amp; Skrip MC (Pusingan Akhir) yang diterima telah dicetak!</div>
          <div class="text-xs font-normal text-emerald-800">Anda masih boleh memuat turun PDF atau mencetak semula salinan pada bila-bila masa di bawah.</div>
        </div>
      </div>
    `}

    <!-- 1B. SEKSYEN A: CETAKAN RASMI SENARAI FINALIS PUSINGAN AWAL (DISAHKAN KETUA JURI) -->
    ${readyAwal.length || printedAwal.length ? `
      <div class="space-y-4">
        <h3 class="font-heading font-extrabold text-lg text-[#111318] flex items-center gap-2">
          <span>★ Pusingan Awal: Cetakan Rasmi Senarai Finalis (Disahkan Ketua Juri)</span>
          ${readyAwal.length ? `<span class="balloon-badge">${readyAwal.length}</span>` : ''}
        </h3>
        ${[...readyAwal, ...printedAwal].map(k => {
          const rec = getFinalisAwalRecord(k.kategori_id);
          const info = getCategoryAwalRanked(k.kategori_id);
          const done = rec.status === 'DICETAK_FINALIS';
          return `
            <div class="academic-card overflow-hidden border-2 ${done ? 'border-emerald-300' : 'border-sky-500 shadow-lg'}">
              <div class="perak-tristripe"></div>
              <div class="px-5 py-4 ${done ? 'bg-emerald-950' : 'kalumpang-pattern-dark'} text-white flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div class="flex flex-wrap items-center gap-2 mb-1">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${done ? 'bg-emerald-400 text-emerald-950' : 'bg-red-600 text-white'}">
                      ${done ? `✔ DICETAK (${rec.bil_cetak}×) · FINALIS AWAL` : '🔔 BAHARU · SEDIA CETAK SENARAI FINALIS'}
                    </span>
                    <span class="font-mono-code text-[11px] text-amber-300 font-bold">${esc(rec.no_rujukan)}</span>
                  </div>
                  <h4 class="font-heading font-extrabold text-lg">${esc(k.nama)} — Top-${info.topK.length} Finalis ke Pusingan Akhir</h4>
                  <div class="text-[11px] text-slate-300 mt-0.5">✔ Disahkan oleh: <strong>${esc(rec.disahkan_oleh)}</strong> · ${esc(rec.masa_disahkan)}</div>
                </div>
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" onclick="openFinalisAwalPrintModal('${k.kategori_id}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs shadow-md flex items-center gap-1.5">
                    <i data-lucide="printer" class="w-4 h-4"></i>
                    <span>${done ? 'Download PDF / Cetak Semula' : 'Pratonton, Download PDF &amp; Cetak Finalis (A4)'}</span>
                  </button>
                  ${!done ? `
                    <button type="button" onclick="markFinalisAwalPrinted('${k.kategori_id}')" class="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs">
                      ✔ Tanda Telah Dicetak
                    </button>
                  ` : ''}
                </div>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
                    <tr>
                      <th class="px-4 py-2">Bil</th>
                      <th class="px-4 py-2">ID Finalis</th>
                      <th class="px-4 py-2">Ketua &amp; Ahli</th>
                      <th class="px-4 py-2">Sekolah / Organisasi</th>
                      <th class="px-4 py-2">Tajuk</th>
                      <th class="px-4 py-2 text-right">Purata Awal</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${info.topK.map((p, idx) => `
                      <tr class="bg-white">
                        <td class="px-4 py-2 font-mono-code font-bold">${idx + 1}</td>
                        <td class="px-4 py-2 font-mono-code font-bold text-[#A16207] whitespace-nowrap">${esc(p.peserta_id)}</td>
                        <td class="px-4 py-2"><div class="font-bold text-[#111318]">${esc(p.nama_ketua)}</div>${p.ahli?.length ? `<div class="text-[10px] text-slate-500">Ahli: ${esc(p.ahli.join(', '))}</div>` : ''}</td>
                        <td class="px-4 py-2 text-slate-700">${esc(p.organisasi)}</td>
                        <td class="px-4 py-2 text-slate-600 max-w-xs line-clamp-1">${esc(p.tajuk)}</td>
                        <td class="px-4 py-2 text-right font-mono-code font-extrabold">${p.avgAwal !== null ? p.avgAwal.toFixed(2) : '—'}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>`;
        }).join('')}
      </div>
    ` : ''}

    <!-- 2. SEKSYEN B: KEPUTUSAN PUSINGAN AKHIR BAHARU DITERIMA (BELUM DICETAK UNTUK MC) -->
    ${readyForMc.length ? `
      <div class="space-y-4">
        <h3 class="font-heading font-extrabold text-lg text-[#111318] flex items-center gap-2">
          <span>🏆 Pusingan Akhir: Keputusan Disahkan Ketua Juri (Sedia Cetak MC)</span>
          <span class="balloon-badge">${readyForMc.length}</span>
        </h3>
        ${readyForMc.map(k => renderKuVerifiedDecisionCard(k, false)).join('')}
      </div>
    ` : ''}

    <!-- 3. KEPUTUSAN TELAH DICETAK & DISERAHKAN KEPADA MC -->
    ${printedMc.length ? `
      <div class="space-y-4">
        <h3 class="font-heading font-bold text-base text-[#111318]">✔ Telah Dicetak &amp; Diserahkan kepada Pengacara Majlis / MC (${printedMc.length})</h3>
        ${printedMc.map(k => renderKuVerifiedDecisionCard(k, true)).join('')}
      </div>
    ` : ''}

    <!-- 4. KATEGORI BELUM DISAHKAN KETUA JURI (DIKUNCI DARIPADA CETAKAN MC) -->
    ${waitingKj.length ? `
      <div class="academic-card p-5 space-y-3">
        <div>
          <h4 class="font-heading font-bold text-sm text-[#111318]">Kategori Menunggu Pengesahan Ketua Juri (${waitingKj.length})</h4>
          <p class="text-xs text-slate-500">Cetakan Skrip Rasmi MC hanya dibuka selepas Ketua Juri membuat pengesahan rasmi dalam sistem.</p>
        </div>
        <div class="grid sm:grid-cols-2 gap-3">
          ${waitingKj.map(k => {
            const rec = getKeputusanRecord(k.kategori_id);
            return `
              <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-slate-200 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div class="font-bold text-[#111318]">${esc(k.nama)}</div>
                  <div class="text-[11px] text-slate-500 font-mono-code">${esc(rec.no_rujukan)}</div>
                </div>
                <span class="px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${rec.status === 'PERLU_SAH_KETUA_JURI' ? 'bg-amber-100 text-amber-950 border border-amber-300' : 'bg-slate-200 text-slate-600'}">
                  ${rec.status === 'PERLU_SAH_KETUA_JURI' ? '⏳ Menunggu Sah Ketua Juri' : '⏳ Penjurian Berjalan'}
                </span>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}
  </div>`;
}

function renderKuVerifiedDecisionCard(k, alreadyPrinted) {
  const rec = getKeputusanRecord(k.kategori_id);
  const info = getCategoryRankedWinners(k.kategori_id);
  return `
    <div class="academic-card overflow-hidden border-2 ${alreadyPrinted ? 'border-emerald-300' : 'border-amber-400 shadow-lg'}">
      <div class="perak-tristripe"></div>
      <div class="px-5 py-4 ${alreadyPrinted ? 'bg-emerald-950' : 'kalumpang-pattern-dark'} text-white flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${alreadyPrinted ? 'bg-emerald-400 text-emerald-950' : 'bg-red-600 text-white'}">
              ${alreadyPrinted ? `✔ DICETAK & DISERAH MC (${rec.bil_cetak}×)` : '🔔 BAHARU · SEDIA CETAK UNTUK MC'}
            </span>
            <span class="font-mono-code text-[11px] text-amber-300 font-bold">${esc(rec.no_rujukan)}</span>
          </div>
          <h4 class="font-heading font-extrabold text-lg">${esc(k.nama)}</h4>
          <div class="text-[11px] text-slate-300 mt-0.5">
            ✔ Disahkan oleh: <strong>${esc(rec.disahkan_oleh)}</strong> · ${esc(rec.masa_disahkan)}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="openMcPrintPreviewModal('${k.kategori_id}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs shadow-md flex items-center gap-1.5">
            <i data-lucide="printer" class="w-4 h-4"></i>
            <span>${alreadyPrinted ? 'Cetak Semula Skrip MC (A4)' : 'Pratonton &amp; Cetak Skrip MC (A4)'}</span>
          </button>
          ${!alreadyPrinted ? `
            <button type="button" onclick="markHandedToMc('${k.kategori_id}')" class="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-xs">
              ✔ Tanda Diserah ke MC
            </button>
          ` : ''}
        </div>
      </div>

      ${rec.catatan_ketua_juri ? `
        <div class="px-5 py-2.5 bg-amber-50/70 border-b border-amber-200 text-xs text-amber-950">
          <strong>Catatan Ketua Juri:</strong> ${esc(rec.catatan_ketua_juri)}
        </div>
      ` : ''}

      <div class="overflow-x-auto">
        <div class="md:hidden px-4 py-1.5 bg-amber-50/70 text-[11px] font-semibold text-amber-900 border-b border-amber-200">← Leret jadual ke kanan untuk melihat semua kolum →</div>
        <table class="w-full text-left text-xs">
          <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
            <tr>
              <th class="px-4 py-2.5">Kedudukan</th>
              <th class="px-4 py-2.5">Pemenang &amp; Ahli Kumpulan</th>
              <th class="px-4 py-2.5">Sekolah / Institusi</th>
              <th class="px-4 py-2.5">Tajuk</th>
              <th class="px-4 py-2.5 text-right">Skor</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${info.finalis.map((p, idx) => {
              const rk = getRankMedalLabel(idx);
              return `
                <tr class="${idx === 0 ? 'bg-amber-50/60' : 'bg-white'}">
                  <td class="px-4 py-2.5 whitespace-nowrap"><span class="px-2 py-0.5 rounded font-extrabold text-[11px] ${rk.color}">${rk.badge}</span></td>
                  <td class="px-4 py-2.5">
                    <div class="font-bold text-[#111318]">${esc(p.nama_ketua)}</div>
                    ${p.ahli?.length ? `<div class="text-[10px] text-slate-500">Ahli: ${esc(p.ahli.join(', '))}</div>` : ''}
                  </td>
                  <td class="px-4 py-2.5 text-slate-700">${esc(p.organisasi)}</td>
                  <td class="px-4 py-2.5 text-slate-600 max-w-xs line-clamp-2">${esc(p.tajuk)}</td>
                  <td class="px-4 py-2.5 text-right font-mono-code font-extrabold text-[#111318]">${p.finalScore !== null ? p.finalScore.toFixed(2) : '—'}</td>
                </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      ${alreadyPrinted ? `
        <div class="px-5 py-2.5 bg-emerald-50 border-t border-emerald-200 text-[11px] text-emerald-900 flex flex-wrap justify-between gap-2">
          <span>✔ Rekod Serahan MC oleh: <strong>${esc(rec.diserahkan_mc_oleh)}</strong></span>
          <span class="font-mono-code">Masa Cetak/Serah Terakhir: ${esc(rec.masa_cetak_mc)} (${rec.bil_cetak} salinan)</span>
        </div>
      ` : ''}
    </div>`;
}

function buildOfficialMcSheetHtml(katId) {
  const ed = state.edisiAktif;
  const kat = getKategori(katId);
  const rec = getKeputusanRecord(katId);
  const info = getCategoryRankedWinners(katId);
  const user = getSsoUser();

  const top3 = info.finalis.slice(0, 3).map((p, idx) => ({ p, idx }));
  const saguhati = info.finalis.slice(3).map((p, i) => ({ p, idx: i + 3 }));
  const orderedMain = ui.mcPrintOrder === 'MC_SUSPEN' ? [...top3].reverse() : top3;

  const renderSaguhatiSection = (titleText) => `
    <div class="px-3.5 py-2.5 rounded-xl bg-[#F8F7F4] border border-slate-300 space-y-2">
      <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">${titleText}</div>
      <div class="grid sm:grid-cols-2 gap-2">
        ${saguhati.map(({ p }) => `
          <div class="px-3 py-2 rounded-lg bg-white border border-slate-200 flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="font-heading font-extrabold text-xs text-[#111318] leading-snug">${esc(p.nama_ketua)}${p.ahli?.length ? ` &amp; ${esc(p.ahli.join(', '))}` : ''}</div>
              <div class="text-[11px] font-bold text-[#A16207]">${esc(p.organisasi)}</div>
              <div class="text-[11px] text-slate-600 italic leading-snug">"${esc(p.tajuk)}"</div>
            </div>
            ${ui.mcShowScores ? `<span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 shrink-0">${p.finalScore?.toFixed(2)}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>`;

  return `
  <div class="bg-white text-[#111318] border border-slate-300 rounded-xl overflow-hidden">
    <div class="perak-tristripe"></div>
    <div class="px-5 py-3.5 border-b-2 border-[#111318] flex items-start justify-between gap-3">
      <div class="flex items-start gap-3">
        <div class="p-1.5 rounded-xl bg-[#111318] shrink-0">${KALUMPANG_SVG(30, '#FACC15')}</div>
        <div>
          <div class="text-[9px] font-extrabold uppercase tracking-widest text-[#A16207]">${esc(ed.anjuran)}</div>
          <h2 class="font-heading text-base sm:text-lg font-extrabold text-[#111318] leading-tight">SKRIP RASMI KEPUTUSAN UNTUK PENGACARA MAJLIS (MC)</h2>
          <div class="text-xs font-bold text-slate-700">${esc(ed.nama_program)} (${ed.tahun}) · Kategori: ${esc(kat.nama)}</div>
          <div class="text-[10px] text-slate-500">${esc(ed.dikuasakan_oleh)}</div>
        </div>
      </div>
      <div class="text-right shrink-0 space-y-0.5">
        <span class="inline-block px-2 py-0.5 rounded bg-red-700 text-white text-[9px] font-extrabold tracking-wider">SULIT SEHINGGA DIUMUMKAN</span>
        <div class="font-mono-code text-[11px] font-bold text-[#111318]">Ruj: ${esc(rec.no_rujukan)}</div>
        <div class="text-[9px] text-slate-500">${ui.mcPrintOrder === 'MC_SUSPEN' ? 'Susunan Pentas: Ketiga → Johan' : 'Susunan Ranking: Johan → Ketiga'}</div>
      </div>
    </div>

    <div class="px-5 py-3.5 space-y-2.5">
      ${saguhati.length && ui.mcPrintOrder === 'MC_SUSPEN' ? renderSaguhatiSection('1. PENGUMUMAN HADIAH SAGUHATI (DIUMUMKAN DAHULU)') : ''}

      <div class="space-y-2.5">
        ${orderedMain.map(({ p, idx }) => {
          const rk = getRankMedalLabel(idx);
          const isJohan = idx === 0;
          return `
            <div class="px-4 py-3 rounded-xl border-2 ${isJohan ? 'border-[#111318] bg-amber-50/75' : 'border-slate-300 bg-white'}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold tracking-wide ${isJohan ? 'bg-[#111318] text-amber-300' : 'bg-slate-200 text-[#111318]'}">
                  ${rk.badge} — KATEGORI ${esc(kat.nama.toUpperCase())}
                </span>
                <div class="flex items-center gap-2">
                  <span class="font-mono-code text-[10px] text-slate-500">${esc(p.peserta_id)}</span>
                  ${ui.mcShowScores ? `<span class="font-mono-code text-[11px] font-extrabold px-2 py-0.5 rounded bg-amber-200 text-[#111318]">${p.finalScore?.toFixed(2)} / 100</span>` : ''}
                </div>
              </div>
              <div class="font-heading text-base font-extrabold text-[#111318] leading-snug">
                ${esc(p.nama_ketua)}${p.ahli?.length ? ` <span class="text-xs font-semibold text-slate-600">(Ahli: ${esc(p.ahli.join(', '))})</span>` : ''}
              </div>
              <div class="text-xs font-bold text-[#A16207]">${esc(p.organisasi)}</div>
              <div class="text-xs text-slate-800 mt-1 pt-1 border-t border-slate-200 leading-snug">
                <strong>Tajuk:</strong> "${esc(p.tajuk)}"
              </div>
            </div>`;
        }).join('')}
      </div>

      ${saguhati.length && ui.mcPrintOrder === 'RANKING' ? renderSaguhatiSection('HADIAH SAGUHATI') : ''}
    </div>

    <!-- BLOK TANDATANGAN RASMI KETUA JURI, KETUA URUSETIA & AKUAN TERIMA MC -->
    ${(() => {
      const kjUser = state.ssoProfiles.find(u => u.peranan.includes('KETUA_JURI'));
      const kuUser = state.ssoProfiles.find(u => u.peranan.includes('KETUA_URUSETIA'));
      const kjName = (rec.disahkan_oleh || kjUser?.nama || 'Ketua Juri').replace(/\s*\(Ketua Juri\)\s*$/i, '');
      const kuName = (rec.diserahkan_mc_oleh || kuUser?.nama || user.nama || 'Ketua Urusetia').replace(/\s*\((Ketua Urusetia|Super Admin)\)\s*$/i, '');
      return `
      <div class="px-5 py-3.5 bg-[#F8F7F4] border-t-2 border-[#111318] grid grid-cols-3 gap-5 text-[11px]">
        <div class="flex flex-col justify-between space-y-1.5">
          <div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-600">1. Disahkan Oleh (Ketua Juri)</div>
          <div class="pt-8 border-b border-dashed border-slate-600"></div>
          <div class="space-y-0.5 pt-0.5">
            <div class="text-[9px] text-slate-500">Tandatangan Ketua Juri</div>
            <div class="font-heading font-extrabold text-xs text-[#111318]">${esc(kjName)}</div>
            <div class="text-[10px] font-semibold text-slate-700">Ketua Juri · Panel Penjurian</div>
            <div class="font-mono-code text-[9px] text-emerald-700 font-semibold">✔ Sah Sistem: ${esc(rec.masa_disahkan || '—')}</div>
          </div>
        </div>
        <div class="flex flex-col justify-between space-y-1.5 border-l border-slate-300 pl-4">
          <div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-600">2. Disemak &amp; Diserahkan Oleh</div>
          <div class="pt-8 border-b border-dashed border-slate-600"></div>
          <div class="space-y-0.5 pt-0.5">
            <div class="text-[9px] text-slate-500">Tandatangan Ketua Urusetia</div>
            <div class="font-heading font-extrabold text-xs text-[#111318]">${esc(kuName)}</div>
            <div class="text-[10px] font-semibold text-slate-700">Ketua Urusetia Kolokium</div>
            <div class="font-mono-code text-[9px] text-slate-500">Tarikh / Masa: ${esc(rec.masa_cetak_mc || formatNowTime())}</div>
          </div>
        </div>
        <div class="flex flex-col justify-between space-y-1.5 border-l border-slate-300 pl-4">
          <div class="text-[9px] font-extrabold uppercase tracking-wider text-slate-600">3. Akuan Terima Pengacara Majlis (MC)</div>
          <div class="pt-8 border-b border-dashed border-slate-600"></div>
          <div class="space-y-0.5 pt-0.5">
            <div class="text-[9px] text-slate-500">Tandatangan Pengacara Majlis (MC)</div>
            <div class="text-[10px] text-slate-700">Nama MC: ____________________</div>
            <div class="text-[10px] text-slate-700">Masa Terima: ________________</div>
          </div>
        </div>
      </div>`;
    })()}
  </div>`;
}

function openMcPrintPreviewModal(katId) {
  if (!hasRole('KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  ui.mcPreviewKatId = katId;
  const kat = getKategori(katId);
  const sheetHtml = buildOfficialMcSheetHtml(katId);

  openModal(`
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Cetakan Rasmi A4 · Serahan kepada Pengacara Majlis (MC)</div>
          <h3 class="font-heading font-extrabold text-base">Pratonton Skrip MC — ${esc(kat.nama)}</h3>
        </div>
        <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
      </div>
      <!-- Pilihan Format Skrip MC -->
      <div class="px-5 py-2.5 bg-[#F8F7F4] border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="font-bold text-slate-600">Susunan Pengumuman:</span>
          <button type="button" onclick="ui.mcPrintOrder='MC_SUSPEN'; openMcPrintPreviewModal('${katId}');" class="px-2.5 py-1 rounded-lg font-bold border ${ui.mcPrintOrder === 'MC_SUSPEN' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-600 border-slate-300'}">Ketiga → Naib Johan → Johan (Pentas)</button>
          <button type="button" onclick="ui.mcPrintOrder='RANKING'; openMcPrintPreviewModal('${katId}');" class="px-2.5 py-1 rounded-lg font-bold border ${ui.mcPrintOrder === 'RANKING' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-600 border-slate-300'}">Johan → Ketiga (Ranking)</button>
        </div>
        <label class="flex items-center gap-1.5 font-bold text-slate-700 cursor-pointer">
          <input type="checkbox" ${ui.mcShowScores ? 'checked' : ''} onchange="ui.mcShowScores=this.checked; openMcPrintPreviewModal('${katId}');" class="accent-[#111318]" />
          <span>Papar Markah pada Skrip MC</span>
        </label>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto p-5 bg-slate-200/70">
      <div id="mc-sheet-preview-box">${sheetHtml}</div>
    </div>

    <div class="shrink-0 px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span class="text-[11px] text-slate-500">Pilih <strong>Download PDF (A4)</strong> untuk muat turun fail PDF atau <strong>Cetak A4</strong> untuk terus cetak.</span>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Tutup</button>
        <button id="btn-mc-download-pdf" type="button" onclick="downloadOfficialMcPdf('${katId}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download PDF (A4)</span>
        </button>
        <button type="button" onclick="printOfficialMcSheet('${katId}')" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak A4</span>
        </button>
      </div>
    </div>
  `, 'max-w-4xl', true);
}

function markHandedToMc(katId, silent = false, actionCode = 'CETAK_SERAH_MC', actionVerb = 'mencetak/menyerahkan') {
  if (!hasRole('KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const user = getSsoUser();
  const kat = getKategori(katId);
  const rec = getKeputusanRecord(katId);
  rec.status = 'DICETAK_MC';
  rec.diserahkan_mc_oleh = `${user.nama} (${hasRole('SUPER_ADMIN') ? 'Super Admin' : 'Ketua Urusetia'})`;
  rec.masa_cetak_mc = `13 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  rec.bil_cetak = (rec.bil_cetak || 0) + 1;
  recordAudit('KETUA_URUSETIA', actionCode, `${rec.diserahkan_mc_oleh} ${actionVerb} Skrip Rasmi MC bagi ${kat.nama} (${rec.no_rujukan}, salinan #${rec.bil_cetak}).`);
  renderChrome();
  renderCurrentPage();
  if (!silent) {
    showToast(`✔ Keputusan rasmi ${kat.nama} direkodkan sebagai telah dicetak & diserahkan kepada MC!`);
  }
}

function downloadOfficialMcPdf(katId) {
  if (!hasRole('KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  const kat = getKategori(katId);
  const rec = getKeputusanRecord(katId);
  const safeRef = (rec.no_rujukan || kat.kod || 'MC').replace(/[^A-Za-z0-9_-]+/g, '_');
  const filename = `Skrip_Rasmi_MC_${safeRef}.pdf`;

  markHandedToMc(katId, true, 'MUAT_TURUN_PDF_MC', 'memuat turun PDF A4');

  const sourceEl = document.getElementById('mc-sheet-preview-box');
  const btn = document.getElementById('btn-mc-download-pdf');

  if (typeof window.html2pdf === 'function' && sourceEl) {
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span>⏳ Menjana PDF (1 Page A4)...</span>';
    }
    // Kemaskini kandungan pratinjau supaya tarikh/masa terkini terpampang dalam PDF
    sourceEl.innerHTML = buildOfficialMcSheetHtml(katId);
    exportSinglePageA4Pdf(sourceEl, filename, 8)
      .then(() => {
        showToast(`⬇ Fail PDF Rasmi MC "${filename}" (1 muka surat A4) berjaya dimuat turun!`);
      })
      .catch(() => {
        showToast(`PDF siap — jika muat turun automatik disekat, gunakan butang "Cetak A4" → Save as PDF.`, 'warn');
      })
      .finally(() => {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="file-down" class="w-4 h-4"></i><span>Download PDF (A4)</span>';
          refreshIcons();
        }
      });
  } else {
    // Fallback jika mod luar talian / CDN tidak tersedia
    const printHost = document.getElementById('print-mc-sheet');
    if (printHost) printHost.innerHTML = buildOfficialMcSheetHtml(katId);
    showToast(`Pilih "Save as PDF" pada dialog cetakan untuk simpan "${filename}".`, 'warn');
    setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
  }
}

function printOfficialMcSheet(katId) {
  if (!hasRole('KETUA_URUSETIA', 'SUPER_ADMIN')) return;
  markHandedToMc(katId, true, 'CETAK_SERAH_MC', 'mencetak A4');
  const printHost = document.getElementById('print-mc-sheet');
  if (printHost) {
    printHost.innerHTML = buildOfficialMcSheetHtml(katId);
  }
  showToast(`🖨 Skrip Rasmi MC bagi ${getKategori(katId).nama} direkodkan & dihantar ke pencetak A4!`);
  setTimeout(() => {
    try { window.print(); } catch (e) {}
  }, 120);
}

// ==========================================================================
// ENJIN OFFLINE-FIRST & AUTO-SYNC PEMARKAHAN JURI (KALIS PUTUS INTERNET)
// ==========================================================================
const JURI_OFFLINE_STORAGE_KEY = 'kolokium_perak_juri_offline_v1';

function isJuriOffline() {
  return Boolean(ui.juriSimulatedOffline || ui.juriBrowserOffline);
}

function loadJuriOfflineStore() {
  try {
    const raw = localStorage.getItem(JURI_OFFLINE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed.juriScores) ui.juriScores = parsed.juriScores;
      if (parsed.juriNotes) ui.juriNotes = parsed.juriNotes;
      if (parsed.juriLocked) ui.juriLocked = parsed.juriLocked;
      if (Array.isArray(parsed.juriPendingSync)) ui.juriPendingSync = parsed.juriPendingSync;
      if (parsed.juriLastSavedAt) ui.juriLastSavedAt = parsed.juriLastSavedAt;
      if (parsed.juriLastSyncedAt) ui.juriLastSyncedAt = parsed.juriLastSyncedAt;
    } else {
      const legacy = localStorage.getItem('kolokium_perak_juri_drafts');
      if (legacy) ui.juriScores = JSON.parse(legacy);
    }
  } catch (e) {}
}

function persistJuriOfflineStore() {
  try {
    localStorage.setItem(JURI_OFFLINE_STORAGE_KEY, JSON.stringify({
      juriScores: ui.juriScores,
      juriNotes: ui.juriNotes,
      juriLocked: ui.juriLocked,
      juriPendingSync: ui.juriPendingSync,
      juriLastSavedAt: ui.juriLastSavedAt,
      juriLastSyncedAt: ui.juriLastSyncedAt
    }));
  } catch (e) {}
}

function getJuriPendingRecord(juriId, pesertaId, pusingan) {
  return ui.juriPendingSync.find(q => q.juri_id === juriId && q.peserta_id === pesertaId && q.pusingan === pusingan) || null;
}

function getJuriActivePesertaList(user) {
  const canAkhir = isUserFinalistJudge(user);
  const canAwal = isUserAwalJudge(user);
  if (!canAkhir) ui.juriPusingan = 'AWAL';
  else if (!canAwal) ui.juriPusingan = 'AKHIR';

  if (ui.juriPusingan === 'AKHIR') {
    if (!canAkhir) return [];
    return state.peserta
      .filter(p =>
        isPesertaFinalist(p) &&
        (!user.assignedVenues?.length || user.assignedVenues.includes(p.venue_akhir_id || getKategori(p.kategori_id)?.venue_akhir_id || 'V6')) &&
        (!user.assignedKategori?.length || user.assignedKategori.includes(p.kategori_id))
      )
      .sort((a, b) => {
        const vA = getVenue(a.venue_akhir_id || 'V6');
        const vB = getVenue(b.venue_akhir_id || 'V6');
        const scoreA = (vA && vA.peserta_semasa_id === a.peserta_id ? 4 : 0) + (a.hadir_akhir ? 2 : 0) + (a.lapor_diri_akhir ? 1 : 0);
        const scoreB = (vB && vB.peserta_semasa_id === b.peserta_id ? 4 : 0) + (b.hadir_akhir ? 2 : 0) + (b.lapor_diri_akhir ? 1 : 0);
        return scoreB - scoreA;
      });
  }

  return state.peserta.filter(p =>
    p.status_semakan !== 'DIBATALKAN' &&
    p.status_semakan !== 'TARIK_DIRI' &&
    (!user.assignedVenues?.length || user.assignedVenues.includes(p.venue_awal_id)) &&
    (!user.assignedKategori?.length || user.assignedKategori.includes(p.kategori_id))
  );
}

function getJuriVenueProgressStats(user, activePesertaList) {
  const total = activePesertaList.length;
  let syncedCount = 0;
  let pendingCount = 0;
  let draftCount = 0;

  activePesertaList.forEach(p => {
    const arr = ui.juriPusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri;
    const syncedRec = arr.find(m => m.juri_id === user.id);
    const pendingRec = getJuriPendingRecord(user.id, p.peserta_id, ui.juriPusingan);
    const scoreKey = `${user.id}_${p.peserta_id}_${ui.juriPusingan}`;
    const draftFilled = Object.keys(ui.juriScores[scoreKey] || {}).length;

    if (syncedRec) syncedCount++;
    else if (pendingRec) pendingCount++;
    else if (draftFilled > 0) draftCount++;
  });

  const doneCount = syncedCount + pendingCount;
  const syncedPct = total ? Math.round((syncedCount / total) * 100) : 0;
  const pendingPct = total ? Math.round((pendingCount / total) * 100) : 0;
  const totalPct = total ? Math.min(100, Math.round((doneCount / total) * 100)) : 0;
  return { total, syncedCount, pendingCount, draftCount, doneCount, syncedPct, pendingPct, totalPct };
}

function renderJuriConnectivityBanner(compact = false) {
  const offline = isJuriOffline();
  const pendingTotal = ui.juriPendingSync.length;

  if (ui.juriSyncing) {
    return `
      <div class="${compact ? 'px-4 py-2.5' : 'p-3.5 rounded-xl'} bg-sky-50 border border-sky-300 text-sky-950 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div class="flex items-center gap-2 font-bold">
            <span class="inline-block w-2.5 h-2.5 rounded-full bg-sky-500 animate-ping"></span>
            <span>Sambungan pulih! Menyegerakkan ${pendingTotal || 1} rekod pemarkahan luar talian ke pelayan...</span>
          </div>
          <span class="font-mono-code font-extrabold text-sky-800">${ui.juriSyncProgress}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-sky-200 overflow-hidden">
          <div class="h-full bg-sky-600 sync-bar-striped rounded-full transition-all duration-300" style="width:${ui.juriSyncProgress}%"></div>
        </div>
      </div>`;
  }

  if (offline) {
    return `
      <div class="${compact ? 'px-4 py-2.5' : 'p-3.5 rounded-xl'} bg-amber-50 border-2 border-amber-400 text-amber-950 flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex items-center gap-2.5 text-xs min-w-0">
          <span class="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse shrink-0"></span>
          <div class="min-w-0">
            <div class="font-extrabold">⚠ Mod Luar Talian (Tiada Internet) · Auto-Simpan Peranti Aktif</div>
            <div class="text-[11px] text-amber-900">
              Teruskan pemarkahan seperti biasa — ${pendingTotal ? `<strong>${pendingTotal} markah terkunci</strong> + ` : ''}semua draf disimpan selamat dalam peranti &amp; akan <strong>auto-sync sebaik internet pulih</strong>.
            </div>
          </div>
        </div>
        <button type="button" onclick="toggleJuriSimulatedOffline()" class="px-3 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold whitespace-nowrap shadow-sm">
          ↻ Sambung Semula &amp; Auto-Sync
        </button>
      </div>`;
  }

  return `
    <div class="${compact ? 'px-4 py-2' : 'p-3 rounded-xl'} bg-emerald-50 border border-emerald-300 text-emerald-950 flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-xs">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"></span>
        <span>
          <strong>Dalam Talian · Auto-Simpan &amp; Auto-Sync Aktif</strong>
          <span id="juri-autosave-label" class="text-[11px] text-emerald-800 ml-1.5">
            ${ui.juriLastSyncedAt ? `· Disegerakkan ${esc(ui.juriLastSyncedAt)}` : ui.juriLastSavedAt ? `· Auto-disimpan ${esc(ui.juriLastSavedAt)}` : '· Kalis putus internet (storan lokal sedia)'}
          </span>
        </span>
      </div>
      <div class="flex items-center gap-1.5">
        ${pendingTotal ? `<button type="button" onclick="triggerJuriAutoSync(false)" class="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[11px] font-extrabold">↻ Sync Sekarang (${pendingTotal})</button>` : ''}
        <button type="button" onclick="toggleJuriSimulatedOffline()" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-emerald-300 text-emerald-900 text-[11px] font-bold whitespace-nowrap" title="Uji ketahanan luar talian jika Wi-Fi dewan terputus">
          ⚡ Uji Putus Internet
        </button>
      </div>
    </div>`;
}

function toggleJuriSimulatedOffline() {
  if (ui.juriBrowserOffline && !ui.juriSimulatedOffline) {
    showToast('Peranti anda sememangnya sedang di luar talian. Sambung semula Wi-Fi/data untuk auto-sync.', 'warn');
    return;
  }
  ui.juriSimulatedOffline = !ui.juriSimulatedOffline;
  if (ui.juriSimulatedOffline) {
    refreshJuriConnectionViews();
    showToast('⚠ Simulasi Putus Internet aktif! Teruskan pemarkahan — markah disimpan selamat dalam peranti.', 'warn');
  } else {
    refreshJuriConnectionViews();
    if (!ui.juriBrowserOffline) {
      triggerJuriAutoSync(true);
    }
  }
}

function triggerJuriAutoSync(autoTriggered = true) {
  if (ui.juriSyncing || isJuriOffline()) return;
  const queuedCount = ui.juriPendingSync.length;
  ui.juriSyncing = true;
  ui.juriSyncProgress = 22;
  refreshJuriConnectionViews();

  setTimeout(() => {
    if (isJuriOffline()) {
      ui.juriSyncing = false;
      ui.juriSyncProgress = 0;
      refreshJuriConnectionViews();
      return;
    }
    ui.juriSyncProgress = 68;
    refreshJuriConnectionViews();
  }, 320);

  setTimeout(() => {
    if (isJuriOffline()) {
      ui.juriSyncing = false;
      ui.juriSyncProgress = 0;
      refreshJuriConnectionViews();
      return;
    }
    const items = [...ui.juriPendingSync];
    items.forEach(item => {
      const p = getPeserta(item.peserta_id);
      if (!p) return;
      const targetArr = item.pusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri;
      const idx = targetArr.findIndex(m => m.juri_id === item.juri_id);
      const entry = { juri_id: item.juri_id, juri: item.juri_label, skor: item.skor, catatan: item.catatan || '' };
      if (idx >= 0) targetArr[idx] = entry; else targetArr.push(entry);
      ui.juriLocked[item.scoreKey] = true;
      recordAudit('PENJURIAN', 'AUTO_SYNC_MARKAH', `${item.juri_label} auto-sync markah luar talian ${item.skor.toFixed(2)} bagi ${item.peserta_id} (${item.pusingan}).`);
    });
    ui.juriPendingSync = [];
    ui.juriLastSyncedAt = formatNowTime();
    ui.juriSyncProgress = 100;
    persistJuriOfflineStore();
    refreshJuriConnectionViews();

    setTimeout(() => {
      ui.juriSyncing = false;
      ui.juriSyncProgress = 0;
      refreshJuriConnectionViews();
      showToast(
        queuedCount > 0
          ? `✓ Sambungan pulih! ${queuedCount} rekod pemarkahan luar talian berjaya auto-sync ke pelayan & papan Ketua Juri.`
          : (autoTriggered ? '✓ Sambungan internet pulih! Semua draf & markah lokal disahkan segerak.' : '✓ Semua rekod telah disegerakkan.')
      );
    }, 360);
  }, 720);
}

function refreshJuriConnectionViews() {
  if (ui.currentPage === 'penjurian' || ui.currentPage === 'admin') {
    renderCurrentPage();
  }
  if (ui.juriModalOpen && ui.juriSelectedPesertaId) {
    renderJuriScoreModalContent();
  }
}

function renderBorangPemarkahanJuri() {
  const user = getSsoUser();
  const canAkhir = isUserFinalistJudge(user);
  const canAwal = isUserAwalJudge(user);
  const activePesertaList = getJuriActivePesertaList(user);
  const finKatStatus = getJudgeFinalistCategoryStatus(user);
  const isAkhirMode = ui.juriPusingan === 'AKHIR';

  if (!activePesertaList.some(p => p.peserta_id === ui.juriSelectedPesertaId) && activePesertaList.length) {
    ui.juriSelectedPesertaId = activePesertaList[0].peserta_id;
  }

  const prog = getJuriVenueProgressStats(user, activePesertaList);
  const hadirAkhirCount = isAkhirMode ? activePesertaList.filter(p => p.hadir_akhir).length : 0;
  const belumHadirCount = isAkhirMode ? Math.max(0, activePesertaList.length - hadirAkhirCount) : 0;
  const noConfirmedFinalistKat = isAkhirMode && finKatStatus.confirmed.length === 0;

  return `
    <!-- 1. BAR STATUS SAMBUNGAN INTERNET & AUTO-SYNC -->
    ${renderJuriConnectivityBanner(false)}

    <!-- 2. BAR KAWALAN PUSINGAN & PROGRESS BAR KEMAJUAN PEMARKAHAN -->
    <div class="academic-card p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold text-slate-600">Ruangan Pusingan:</span>
          ${canAwal ? `
            <button onclick="ui.juriPusingan='AWAL'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${ui.juriPusingan === 'AWAL' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
              Pusingan Awal (${state.edisiAktif.berat_awal_pct}%)
            </button>
          ` : ''}
          ${canAkhir ? `
            <button onclick="ui.juriPusingan='AKHIR'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${ui.juriPusingan === 'AKHIR' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
              ★ Ruangan Juri Finalis (${state.edisiAktif.berat_akhir_pct}% · Blind)
            </button>
          ` : `
            <span class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-semibold border border-slate-200">
              Panel Pusingan Awal Sahaja (Penjurian Finalis khas untuk Juri Finalis)
            </span>
          `}
          ${user.assignedVenues?.length ? `<span class="text-[11px] font-mono-code px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold">Venue Anda: ${esc(user.assignedVenues.join(', '))}</span>` : ''}
        </div>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          ${isAkhirMode && !noConfirmedFinalistKat ? `
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-bold">✔ Disahkan Hadir Urusetia: ${hadirAkhirCount} / ${activePesertaList.length}</span>
            ${belumHadirCount ? `<span class="px-3 py-1 rounded-full bg-amber-100 text-amber-950 font-bold">🔒 Tunggu Urusetia: ${belumHadirCount}</span>` : ''}
          ` : ''}
          <span class="px-3 py-1 rounded-full bg-[#111318] text-amber-300 font-mono-code font-bold">${prog.doneCount} / ${prog.total} Dinilai (${prog.totalPct}%)</span>
        </div>
      </div>

      ${!noConfirmedFinalistKat ? `
        <!-- PROGRESS BAR KESELURUHAN JURI -->
        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="font-bold text-[#111318]">
              Kemajuan Pemarkahan Anda (${isAkhirMode ? 'Ruangan Juri Finalis · Pusingan Akhir' : 'Pusingan Awal'})
            </span>
            <div class="flex flex-wrap items-center gap-3 text-[11px] font-semibold">
              <span class="inline-flex items-center gap-1 text-emerald-700"><span class="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Disegerakkan: ${prog.syncedCount}</span>
              ${prog.pendingCount ? `<span class="inline-flex items-center gap-1 text-amber-700"><span class="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Menunggu Sync: ${prog.pendingCount}</span>` : ''}
              ${prog.draftCount ? `<span class="inline-flex items-center gap-1 text-sky-700"><span class="w-2.5 h-2.5 rounded-full bg-sky-400"></span> Draf: ${prog.draftCount}</span>` : ''}
              <span class="text-slate-500">Baki: ${Math.max(0, prog.total - prog.doneCount)}</span>
            </div>
          </div>
          <div class="w-full h-3.5 rounded-full bg-slate-200 overflow-hidden flex shadow-inner">
            <div class="h-full bg-emerald-500 transition-all duration-300" style="width:${prog.syncedPct}%"></div>
            ${prog.pendingPct ? `<div class="h-full bg-amber-400 sync-bar-striped transition-all duration-300" style="width:${prog.pendingPct}%"></div>` : ''}
          </div>
          <p class="text-[11px] text-slate-500">
            ${isAkhirMode
              ? 'Penjurian finalis hanya terbuka bagi kategori yang <strong>disahkan oleh Ketua Juri</strong> dan finalis yang <strong>disahkan hadir oleh Urusetia Venue</strong>. Klik <strong>▶ Nilai Finalis</strong> untuk membuka Popup pemarkahan.'
              : 'Klik butang <strong>▶ Nilai</strong> pada mana-mana kad di bawah — borang rubrik &amp; progress bar akan terbuka terus sebagai <strong>Popup</strong> (tiada lagi scroll ke bawah!).'}
          </p>
        </div>
      ` : ''}
    </div>

    ${isAkhirMode ? `
      <!-- STATUS PENGESAHAN KEPUTUSAN FINALIS MENGIKUT KATEGORI (GATE 1: KETUA JURI) -->
      ${noConfirmedFinalistKat ? `
        <div class="academic-card overflow-hidden border-2 border-amber-400">
          <div class="perak-tristripe"></div>
          <div class="p-8 sm:p-10 text-center space-y-4 bg-gradient-to-b from-amber-50/80 to-white">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-[#111318] text-amber-300 flex items-center justify-center text-3xl shadow-lg">⏳</div>
            <div class="space-y-1.5 max-w-xl mx-auto">
              <div class="text-[11px] font-extrabold uppercase tracking-widest text-[#A16207]">Ruangan Khas Juri Finalis · Menunggu Keputusan Rasmi</div>
              <h3 class="font-heading font-extrabold text-xl sm:text-2xl text-[#111318]">Masih Belum Mendapat Keputusan Finalis</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Senarai finalis dan borang pemarkahan Pusingan Akhir belum dapat dipaparkan kerana keputusan finalis Pusingan Awal masih <strong>belum disahkan oleh Ketua Juri</strong>. Sebaik sahaja Ketua Juri mengesahkan senarai finalis bagi sesuatu kategori dan Urusetia Venue mengesahkan kehadiran finalis, kad pemarkahan akan muncul secara automatik di sini.
              </p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 pt-2">
              ${finKatStatus.all.map(k => `
                <span class="px-3 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold">
                  ⏳ ${esc(k.nama)} — Masih Belum Mendapat Keputusan Finalis
                </span>
              `).join('')}
            </div>
            ${hasRole('KETUA_JURI', 'SUPER_ADMIN') ? `
              <div class="pt-2">
                <button type="button" onclick="${hasRole('KETUA_JURI') ? "navigate('penjurian_tindakan')" : "ui.adminModerasiSubTab='tindakan'; navigate('admin_moderasi')"}" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold shadow-md">
                  Buka Dashboard Tindakan Ketua Juri untuk Sahkan Finalis →
                </button>
              </div>
            ` : ''}
          </div>
        </div>
      ` : finKatStatus.pending.length ? `
        <div class="academic-card p-4 border-2 border-amber-400 bg-amber-50/75 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-xs font-extrabold text-[#111318]">
              <span class="text-base">⏳</span>
              <span>Status Pengesahan Keputusan Finalis Mengikut Kategori (Oleh Ketua Juri)</span>
            </div>
            ${hasRole('KETUA_JURI', 'SUPER_ADMIN') ? `
              <button type="button" onclick="${hasRole('KETUA_JURI') ? "navigate('penjurian_tindakan')" : "ui.adminModerasiSubTab='tindakan'; navigate('admin_moderasi')"}" class="px-3 py-1 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold">
                Sahkan Kategori Tertangguh →
              </button>
            ` : ''}
          </div>
          <div class="flex flex-wrap gap-2">
            ${finKatStatus.confirmed.map(k => `
              <span class="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-extrabold">
                ✔ ${esc(k.nama)} — Keputusan Finalis Disahkan Ketua Juri
              </span>
            `).join('')}
            ${finKatStatus.pending.map(k => `
              <span class="px-3 py-1 rounded-full bg-white border-2 border-amber-400 text-amber-950 text-xs font-extrabold">
                ⏳ ${esc(k.nama)} — Masih Belum Mendapat Keputusan Finalis (Menunggu Pengesahan Ketua Juri)
              </span>
            `).join('')}
          </div>
          <p class="text-[11px] text-amber-950">
            Finalis bagi kategori <strong>${finKatStatus.pending.map(k => esc(k.nama)).join(', ')}</strong> tidak dipaparkan di bawah sehingga disahkan oleh Ketua Juri.
          </p>
        </div>
      ` : `
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-950 flex flex-wrap items-center justify-between gap-2">
          <span>✔ <strong>Keputusan Finalis Disahkan Ketua Juri:</strong> ${finKatStatus.confirmed.map(k => esc(k.nama)).join(', ')}.</span>
          <span class="text-[11px] font-semibold text-emerald-800">Penjurian setiap finalis dibuka sebaik kehadiran disahkan oleh Urusetia Venue.</span>
        </div>
      `}
    ` : ''}

    <!-- 3. PENAPIS PANTAS, CARIAN & GRID KAD PESERTA / FINALIS (PAKEJ C) -->
    ${noConfirmedFinalistKat ? '' : activePesertaList.length ? (() => {
      const belumDinilaiCnt = activePesertaList.filter(p => {
        const sr = (ui.juriPusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri).find(m => m.juri_id === user.id);
        const pr = getJuriPendingRecord(user.id, p.peserta_id, ui.juriPusingan);
        return !sr && !pr;
      }).length;
      const sudahDinilaiCnt = activePesertaList.length - belumDinilaiCnt;
      if (!isAkhirMode && ui.juriFilterStatus === 'HADIR') ui.juriFilterStatus = 'ALL';
      return `
      <div class="academic-card p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-[#F8F7F4]">
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="ui.juriFilterStatus='ALL'; renderCurrentPage();" class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${ui.juriFilterStatus === 'ALL' ? 'bg-[#111318] text-amber-300 border-[#111318] shadow-sm' : 'bg-white text-slate-700 border-slate-300 hover:border-amber-400'}">
            Semua (${activePesertaList.length})
          </button>
          <button type="button" onclick="ui.juriFilterStatus='BELUM'; renderCurrentPage();" class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${ui.juriFilterStatus === 'BELUM' ? 'bg-amber-400 text-[#111318] border-[#111318] shadow-sm' : 'bg-white text-slate-700 border-slate-300 hover:border-amber-400'}">
            ⏳ Belum Dinilai (${belumDinilaiCnt})
          </button>
          ${isAkhirMode ? `
            <button type="button" onclick="ui.juriFilterStatus='HADIR'; renderCurrentPage();" class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${ui.juriFilterStatus === 'HADIR' ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm' : 'bg-white text-emerald-900 border-emerald-300 hover:border-emerald-500'}">
              ✔ Disahkan Hadir Sahaja (${hadirAkhirCount})
            </button>
          ` : ''}
          <button type="button" onclick="ui.juriFilterStatus='SELESAI'; renderCurrentPage();" class="px-3 py-1.5 rounded-full text-xs font-bold border transition ${ui.juriFilterStatus === 'SELESAI' ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}">
            ✔ Sudah Dinilai (${sudahDinilaiCnt})
          </button>
        </div>
        <div class="relative w-full lg:w-72">
          <input id="juri-search-input" type="text" value="${esc(ui.juriSearchQuery || '')}"
            oninput="ui.juriSearchQuery=this.value; updateJuriCardsGridOnly();"
            placeholder="Cari ID, nama peserta, sekolah atau tajuk..."
            class="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-300 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
          <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
          ${ui.juriSearchQuery ? `<button type="button" onclick="ui.juriSearchQuery=''; renderCurrentPage();" title="Kosongkan carian" class="absolute right-2.5 top-2 text-slate-400 hover:text-[#111318] text-xs font-bold">✕</button>` : ''}
        </div>
      </div>

      <div id="juri-peserta-grid-wrap">
        ${renderJuriPesertaCardsHtml(user, activePesertaList, isAkhirMode)}
      </div>`;
    })() : `
      <div class="academic-card p-10 text-center text-sm text-slate-500">Tiada peserta yang ditugaskan kepada venue anda untuk pusingan ini.</div>
    `}
  `;
}

function renderJuriPesertaCardsHtml(user, activePesertaList, isAkhirMode) {
  const q = (ui.juriSearchQuery || '').trim().toLowerCase();
  const filtered = activePesertaList.filter(p => {
    const syncedRec = (ui.juriPusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri).find(m => m.juri_id === user.id);
    const pendingRec = getJuriPendingRecord(user.id, p.peserta_id, ui.juriPusingan);
    const isDone = Boolean(syncedRec || pendingRec);
    if (ui.juriFilterStatus === 'BELUM' && isDone) return false;
    if (ui.juriFilterStatus === 'SELESAI' && !isDone) return false;
    if (ui.juriFilterStatus === 'HADIR' && isAkhirMode && !p.hadir_akhir) return false;
    if (q) {
      const hay = `${p.peserta_id} ${p.nama_ketua} ${p.organisasi} ${p.tajuk} ${getKategori(p.kategori_id).nama} ${p.venue_awal_id}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    return `
      <div class="academic-card p-8 text-center space-y-3 bg-white">
        <div class="text-2xl">🔍</div>
        <div class="font-heading font-bold text-sm text-[#111318]">Tiada peserta sepadan dengan penapis atau carian semasa.</div>
        <p class="text-xs text-slate-500">Cuba tukar penapis status atau kosongkan kata kunci carian anda.</p>
        <button type="button" onclick="ui.juriFilterStatus='ALL'; ui.juriSearchQuery=''; renderCurrentPage();" class="px-4 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">
          ↺ Reset Penapis &amp; Papar Semua (${activePesertaList.length})
        </button>
      </div>`;
  }

  return `
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${filtered.map(p => {
          const syncedRec = (ui.juriPusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri).find(m => m.juri_id === user.id);
          const pendingRec = getJuriPendingRecord(user.id, p.peserta_id, ui.juriPusingan);
          const venueForRound = getVenue(isAkhirMode ? (p.venue_akhir_id || 'V6') : p.venue_awal_id);
          const isOnStage = venueForRound && venueForRound.peserta_semasa_id === p.peserta_id;
          const lockedByAttendance = isAkhirMode && !p.hadir_akhir && !syncedRec && !pendingRec;

          const rubrikList = (state.rubrik[p.kategori_id] || state.rubrik.CAT_KT)[ui.juriPusingan] || state.rubrik.CAT_KT.AWAL;
          const scoreKey = `${user.id}_${p.peserta_id}_${ui.juriPusingan}`;
          const draftMap = ui.juriScores[scoreKey] || {};
          const draftFilled = rubrikList.filter(r => draftMap[r.id] !== undefined).length;
          const draftPct = Math.round((draftFilled / rubrikList.length) * 100);

          const cardBorder = syncedRec
            ? 'border-emerald-300 bg-white'
            : pendingRec
              ? 'border-amber-400 bg-amber-50/40'
              : lockedByAttendance
                ? 'border-dashed border-slate-300 bg-slate-50/90 opacity-90'
                : isOnStage
                  ? 'border-[#111318] bg-amber-50/35 shadow-md'
                  : 'border-[#E5E2DA] bg-white hover:border-amber-400';

          return `
            <div onclick="openJuriScoreModal('${p.peserta_id}')" class="academic-card ${lockedByAttendance ? 'cursor-not-allowed' : 'academic-card-hover cursor-pointer'} border-2 ${cardBorder} p-4 flex flex-col justify-between gap-3 transition">
              <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    ${getAvatarHtml(p, 'w-11 h-11')}
                    <div class="min-w-0">
                      <div class="font-mono-code text-[11px] font-bold text-[#A16207]">${esc(p.peserta_id)} · ${esc(venueForRound?.kod || p.venue_awal_id)} · ${esc(getKategori(p.kategori_id).kod)}</div>
                      <div class="text-xs font-bold text-slate-800 truncate">${esc(p.nama_ketua)}</div>
                      <div class="text-[11px] text-slate-500 truncate">${esc(p.organisasi)}</div>
                    </div>
                  </div>
                  ${syncedRec
                    ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono-code text-[11px] font-extrabold whitespace-nowrap">✔ ${syncedRec.skor.toFixed(1)}</span>`
                    : pendingRec
                      ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 font-mono-code text-[11px] font-extrabold whitespace-nowrap">⏳ ${pendingRec.skor.toFixed(1)}</span>`
                      : lockedByAttendance
                        ? `<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-extrabold whitespace-nowrap">🔒 Terkunci</span>`
                        : `<span class="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold whitespace-nowrap">Sedia Dinilai</span>`}
                </div>

                ${isAkhirMode ? `
                  <div class="flex flex-wrap gap-1">
                    ${isOnStage ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> SEDANG BENTANG</span>` : ''}
                    ${p.hadir_akhir
                      ? `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✔ DISAHKAN HADIR URUSETIA (${esc(p.masa_hadir_akhir)})</span>`
                      : p.lapor_diri_akhir
                        ? `<span class="px-2 py-0.5 rounded bg-sky-100 text-sky-900 border border-sky-300 text-[10px] font-bold">📋 Lapor Diri (${esc(p.masa_lapor_diri || '')}) · Tunggu Pengesahan Urusetia</span>`
                        : `<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-bold">🔒 Belum Disahkan Hadir oleh Urusetia Venue</span>`}
                  </div>
                ` : ''}

                <h3 class="font-heading font-bold text-sm text-[#111318] leading-snug line-clamp-2">${esc(p.tajuk)}</h3>

                ${lockedByAttendance ? `
                  <div class="p-2.5 rounded-lg bg-white border border-slate-200 text-[11px] text-slate-600 leading-snug">
                    🔒 Pemarkahan Pusingan Akhir hanya akan dibuka selepas <strong>Urusetia Venue</strong> mengesahkan kehadiran finalis ini di kaunter.
                  </div>
                ` : `
                  <!-- Mini Progress Bar Kriteria pada Kad -->
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-[10px] font-semibold">
                      <span class="${syncedRec ? 'text-emerald-700' : pendingRec ? 'text-amber-800' : draftFilled ? 'text-sky-700' : 'text-slate-400'}">
                        ${syncedRec
                          ? '✔ Selesai &amp; Disegerakkan ke Pelayan'
                          : pendingRec
                            ? '⏳ Dikunci Lokal · Menunggu Internet (Auto-Sync)'
                            : draftFilled
                              ? `📝 Draf Lokal: ${draftFilled}/${rubrikList.length} kriteria (${draftPct}%)`
                              : `0/${rubrikList.length} kriteria diisi`}
                      </span>
                      <span class="font-mono-code text-slate-500">${syncedRec || pendingRec ? '100%' : `${draftPct}%`}</span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                      <div class="h-full rounded-full transition-all ${syncedRec ? 'bg-emerald-500' : pendingRec ? 'bg-amber-400 sync-bar-striped' : 'bg-sky-500'}" style="width:${syncedRec || pendingRec ? 100 : draftPct}%"></div>
                    </div>
                  </div>
                `}
              </div>

              <button type="button" onclick="event.stopPropagation(); openJuriScoreModal('${p.peserta_id}');"
                class="w-full py-2.5 px-4 rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 ${
                  syncedRec
                    ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300'
                    : pendingRec
                      ? 'bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-400'
                      : lockedByAttendance
                        ? 'bg-slate-200 text-slate-600 border border-slate-300'
                        : 'bg-[#111318] hover:bg-neutral-800 text-amber-300 shadow-sm'
                }">
                ${syncedRec
                  ? '✔ Lihat Markah Dikunci'
                  : pendingRec
                    ? '⏳ Lihat Markah (Menunggu Sync)'
                    : lockedByAttendance
                      ? '🔒 Menunggu Pengesahan Kehadiran Urusetia'
                      : draftFilled > 0
                        ? `✎ Sambung Nilai (${draftFilled}/${rubrikList.length})`
                        : isAkhirMode
                          ? '▶ Nilai Finalis (Popup)'
                          : '▶ Nilai Sekarang (Popup)'}
              </button>
            </div>`;
        }).join('')}
      </div>`;
}

function updateJuriCardsGridOnly() {
  const wrap = document.getElementById('juri-peserta-grid-wrap');
  if (!wrap) return;
  const user = getSsoUser();
  const activePesertaList = getJuriActivePesertaList(user);
  wrap.innerHTML = renderJuriPesertaCardsHtml(user, activePesertaList, ui.juriPusingan === 'AKHIR');
  refreshIcons();
}

function openJuriScoreModal(pesertaId) {
  const user = getSsoUser();
  const p = getPeserta(pesertaId);
  if (!p) return;

  if (ui.juriPusingan === 'AKHIR') {
    if (!isUserFinalistJudge(user)) {
      showToast('Akses ditolak: Penjurian finalis hanya dibenarkan pada ruangan Juri Finalis sahaja.', 'error');
      return;
    }
    if (!isKategoriFinalisConfirmed(p.kategori_id)) {
      showToast(`⏳ Masih belum mendapat keputusan finalis bagi kategori "${getKategori(p.kategori_id).nama}" (menunggu pengesahan Ketua Juri).`, 'warn');
      return;
    }
    if (!isPesertaFinalist(p)) {
      showToast(`${p.peserta_id} tidak tersenarai sebagai finalis sah.`, 'warn');
      return;
    }
    const alreadyScored = (p.markah_akhir_juri || []).some(m => m.juri_id === user.id) || Boolean(getJuriPendingRecord(user.id, p.peserta_id, 'AKHIR'));
    if (!p.hadir_akhir && !alreadyScored) {
      showToast(`🔒 Penjurian finalis ${p.peserta_id} (${p.nama_ketua}) dikunci — hanya dibuka selepas kehadiran disahkan oleh Urusetia Venue!`, 'warn');
      return;
    }
  }

  ui.juriSelectedPesertaId = pesertaId;
  ui.juriModalOpen = true;
  ui.juriConfirmLock = false;
  ui.juriIntegrityChecked = false;
  ui.juriModalShowAbstract = false;
  renderJuriScoreModalContent();
}

function renderJuriScoreModalContent() {
  const user = getSsoUser();
  const isAdmin = hasRole('SUPER_ADMIN');
  const activePesertaList = getJuriActivePesertaList(user);
  const selectedP = getPeserta(ui.juriSelectedPesertaId) || activePesertaList[0];
  if (!selectedP) return;

  const rubrikList = (state.rubrik[selectedP.kategori_id] || state.rubrik.CAT_KT)[ui.juriPusingan] || state.rubrik.CAT_KT.AWAL;
  const scoreKey = `${user.id}_${selectedP.peserta_id}_${ui.juriPusingan}`;
  const currentMap = ui.juriScores[scoreKey] || {};
  const currentNote = ui.juriNotes[scoreKey] || '';

  const syncedRec = (ui.juriPusingan === 'AWAL' ? selectedP.markah_awal_juri : selectedP.markah_akhir_juri).find(m => m.juri_id === user.id);
  const pendingRec = getJuriPendingRecord(user.id, selectedP.peserta_id, ui.juriPusingan);
  const isLocked = Boolean(ui.juriLocked[scoreKey] || syncedRec || pendingRec);

  let total100 = 0;
  let filledCount = 0;
  rubrikList.forEach(r => {
    const val = currentMap[r.id];
    if (val !== undefined) {
      filledCount++;
      total100 += (val / r.maks) * r.berat;
    }
  });
  if (filledCount === 0) {
    if (syncedRec) total100 = syncedRec.skor;
    else if (pendingRec) total100 = pendingRec.skor;
  }

  const critPct = isLocked ? 100 : Math.round((filledCount / rubrikList.length) * 100);
  const prog = getJuriVenueProgressStats(user, activePesertaList);
  const venueObj = getVenue(ui.juriPusingan === 'AKHIR' ? (selectedP.venue_akhir_id || 'V6') : selectedP.venue_awal_id);
  const offline = isJuriOffline();

  const modalHtml = `
    <!-- HEADER POPUP TETAP (TIADA SCROLL HILANG) -->
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            ${getAvatarHtml(selectedP, 'w-11 h-11')}
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-400 text-[#111318]">${esc(selectedP.peserta_id)}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-white/10 text-amber-200">${ui.juriPusingan === 'AKHIR' ? '★ PUSINGAN AKHIR (BLIND)' : 'PUSINGAN AWAL'}</span>
                <span class="text-[11px] text-slate-300">${esc(venueObj?.kod || '')} · ${esc(getKategori(selectedP.kategori_id).nama)}</span>
                ${ui.juriPusingan === 'AKHIR' && selectedP.hadir_akhir ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/25 text-emerald-200 border border-emerald-400/40">✔ HADIR (${esc(selectedP.masa_hadir_akhir)})</span>` : ''}
              </div>
              <h3 class="font-heading font-extrabold text-sm sm:text-base leading-snug line-clamp-1">${esc(selectedP.tajuk)}</h3>
              <div class="text-[11px] text-slate-300 flex flex-wrap items-center gap-2">
                <span>${esc(selectedP.nama_ketua)} · ${esc(selectedP.organisasi)}</span>
                <button type="button" onclick="ui.juriModalShowAbstract=!ui.juriModalShowAbstract; renderJuriScoreModalContent();" class="underline text-amber-300 hover:text-amber-200 font-semibold">
                  ${ui.juriModalShowAbstract ? 'Sembunyi Abstrak' : 'Lihat Abstrak'}
                </button>
              </div>
            </div>
          </div>
          <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white shrink-0" title="Tutup Popup">✕</button>
        </div>

        ${ui.juriModalShowAbstract ? `
          <div class="mt-2.5 p-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-slate-100 leading-relaxed">
            <strong class="text-amber-300">Abstrak:</strong> ${esc(selectedP.abstrak)}
          </div>
        ` : ''}

        <!-- DUA PROGRESS BAR LANGSUNG DALAM POPUP -->
        <div class="grid sm:grid-cols-2 gap-3 mt-3 pt-2.5 border-t border-white/10">
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-amber-200 font-bold">Progress Kriteria Peserta Ini</span>
              <span class="font-mono-code font-extrabold text-white">${isLocked ? `${rubrikList.length}/${rubrikList.length} (100%)` : `${filledCount}/${rubrikList.length} (${critPct}%)`}</span>
            </div>
            <div class="w-full h-2 rounded-full bg-white/15 overflow-hidden">
              <div class="h-full rounded-full transition-all duration-200 ${critPct === 100 ? 'bg-emerald-400' : 'bg-amber-400'}" style="width:${critPct}%"></div>
            </div>
          </div>
          <div class="space-y-1">
            <div class="flex items-center justify-between text-[11px]">
              <span class="text-slate-200 font-semibold">Progress Keseluruhan Venue</span>
              <span class="font-mono-code font-extrabold text-emerald-300">${prog.doneCount}/${prog.total} (${prog.totalPct}%)</span>
            </div>
            <div class="w-full h-2 rounded-full bg-white/15 overflow-hidden flex">
              <div class="h-full bg-emerald-400 transition-all duration-300" style="width:${prog.syncedPct}%"></div>
              ${prog.pendingPct ? `<div class="h-full bg-amber-400 sync-bar-striped transition-all duration-300" style="width:${prog.pendingPct}%"></div>` : ''}
            </div>
          </div>
        </div>
      </div>

      <!-- BAR STATUS SAMBUNGAN & AUTO-SYNC DALAM POPUP -->
      ${renderJuriConnectivityBanner(true)}
    </div>

    <!-- BADAN RUBRIK PADAT (GRID 2 LAJUR — MUAT 1 SKRIN TANPA SCROLL JAUH) -->
    <div class="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#F8F7F4] space-y-3">
      ${pendingRec ? `
        <div class="p-3 rounded-xl bg-amber-100 border border-amber-400 text-amber-950 text-xs font-bold flex flex-wrap items-center justify-between gap-2">
          <span>⏳ Markah (${pendingRec.skor.toFixed(2)} / 100) telah dikunci &amp; disimpan selamat dalam peranti anda (${esc(pendingRec.createdAt)}). Ia akan auto-sync ke pelayan sebaik internet pulih.</span>
          ${!offline ? `<button type="button" onclick="triggerJuriAutoSync(false)" class="px-3 py-1 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold">↻ Sync Sekarang</button>` : ''}
        </div>
      ` : syncedRec ? `
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex flex-wrap items-center justify-between gap-2">
          <span>✔ Markah anda (${total100.toFixed(2)} / 100) telah dikunci &amp; disegerakkan ke papan kemajuan Ketua Juri.</span>
          ${isAdmin ? `<button type="button" onclick="unlockJudgeScore('${scoreKey}', '${selectedP.peserta_id}', '${ui.juriPusingan}')" class="px-3 py-1 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold">Admin: Buka Kunci</button>` : ''}
        </div>
      ` : ''}

      <div class="grid md:grid-cols-2 gap-3">
        ${rubrikList.map((r, idx) => {
          const chosen = currentMap[r.id];
          return `
            <div class="bg-white rounded-xl border ${chosen !== undefined ? 'border-[#111318]/50 shadow-sm' : 'border-[#E5E2DA]'} p-3.5 flex flex-col justify-between gap-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <span class="text-[10px] font-mono-code font-extrabold text-[#A16207]">KRITERIA ${idx + 1} · PEMBERAT ${r.berat}%</span>
                  <h4 class="font-heading font-bold text-xs sm:text-sm text-[#111318] leading-snug">${esc(r.nama)}</h4>
                  <p class="text-[11px] text-slate-500 leading-snug mt-0.5">${esc(r.skala)}</p>
                </div>
                <span class="font-mono-code text-xs font-extrabold px-2 py-0.5 rounded-lg shrink-0 ${chosen !== undefined ? 'bg-[#111318] text-amber-300' : 'bg-slate-100 text-slate-500'}">
                  ${chosen !== undefined ? `${chosen}/${r.maks}` : (isLocked ? 'Kunci' : '—')}
                </span>
              </div>
              <div class="grid grid-cols-5 gap-1.5">
                ${Array.from({ length: r.maks }, (_, n) => n + 1).map(num => `
                  <button type="button" ${isLocked ? 'disabled' : ''} onclick="setRubrikScore('${scoreKey}', '${r.id}', ${num})"
                    class="rubric-score-btn-sm ${chosen === num ? 'selected' : ''} ${isLocked ? 'opacity-50 cursor-not-allowed' : ''}">
                    ${num}
                  </button>
                `).join('')}
              </div>
            </div>`;
        }).join('')}
      </div>

      <!-- ULASAN RINGKAS JURI (AUTO-SIMPAN LOKAL) -->
      <div class="bg-white rounded-xl border border-[#E5E2DA] p-3">
        <div class="flex items-center justify-between mb-1">
          <label for="juri-note-input" class="text-[11px] font-bold text-slate-700">Catatan / Ulasan Ringkas Juri (Pilihan · Auto-Disimpan Lokal)</label>
          <span class="text-[10px] text-slate-400 font-mono-code">Tersimpan automatik dalam peranti</span>
        </div>
        <input id="juri-note-input" type="text" ${isLocked ? 'disabled' : ''} value="${esc(currentNote)}"
          oninput="setJuriNote('${scoreKey}', this.value)"
          placeholder="Contoh: Demonstrasi sangat mantap, bukti impak murid jelas..."
          class="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs ${isLocked ? 'bg-slate-100 text-slate-500' : 'bg-white focus:outline-none focus:border-[#111318]'}" />
      </div>
    </div>

    <!-- FOOTER POPUP TETAP (SKOR + PERAKUAN INTEGRITI JURI + HANTAR & KUNCI) -->
    <div class="shrink-0 bg-white border-t-2 border-[#111318] px-4 sm:px-5 py-3">
      ${ui.juriConfirmLock && !isLocked ? `
        <div class="bg-amber-50 border-2 border-amber-400 rounded-xl p-3.5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs text-amber-950 font-extrabold">
              Perakuan Integriti &amp; Pengesahan Kunci Markah (${total100.toFixed(2)} / 100 · ${esc(selectedP.peserta_id)})
            </div>
            <span class="font-mono-code text-[11px] font-bold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${total100.toFixed(2)} / 100</span>
          </div>
          <label class="flex items-start gap-2.5 p-2.5 rounded-lg bg-white border border-amber-300 cursor-pointer text-xs text-slate-800 leading-relaxed">
            <input id="juri-integrity-chk" type="checkbox" ${ui.juriIntegrityChecked ? 'checked' : ''} onchange="ui.juriIntegrityChecked=this.checked; renderJuriScoreModalContent();" class="w-4 h-4 mt-0.5 accent-[#111318] shrink-0" />
            <span>
              <strong>Saya mengaku</strong> bahawa penjurian dan markah yang dibuat ini adalah telus, adil, objektif, bebas daripada sebarang konflik kepentingan serta mematuhi rubrik rasmi Kolokium. Saya memahami markah yang telah disahkan dan dikunci adalah muktamad.
              ${offline ? '<span class="block text-[11px] text-amber-800 font-semibold mt-0.5">(Mod Luar Talian: markah akan disimpan selamat dalam peranti &amp; auto-sync apabila internet pulih.)</span>' : ''}
            </span>
          </label>
          <div class="flex items-center justify-end gap-2">
            <button type="button" onclick="ui.juriConfirmLock=false; ui.juriIntegrityChecked=false; renderJuriScoreModalContent();" class="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700">Semak Semula</button>
            <button type="button" ${ui.juriIntegrityChecked ? '' : 'disabled'} onclick="finalizeJudgeScore('${selectedP.peserta_id}', '${ui.juriPusingan}', ${total100.toFixed(2)})"
              class="px-4 py-2 rounded-lg text-xs font-extrabold transition ${ui.juriIntegrityChecked ? 'bg-[#111318] hover:bg-neutral-800 text-amber-300 shadow-md' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
              ${offline ? '💾 Ya, Sahkan &amp; Simpan Lokal (Luar Talian)' : '🔒 Ya, Sahkan &amp; Kunci Markah'}
            </button>
          </div>
        </div>
      ` : `
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div>
              <div class="text-[10px] font-bold uppercase text-slate-500">Jumlah Skor</div>
              <div class="font-mono-code text-2xl font-extrabold text-[#111318] leading-none">${total100.toFixed(2)}<span class="text-xs text-slate-400 font-normal"> / 100</span></div>
            </div>
            <div class="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div class="text-[11px] text-slate-500 hidden sm:block">
              <div class="font-bold text-[#111318]">${esc(selectedP.peserta_id)}</div>
              <div>Pilih peserta lain daripada senarai finalis</div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            ${!isLocked ? `
              <button type="button" onclick="closeModal(); showToast('Draf pemarkahan disimpan selamat dalam peranti anda.');" class="px-3.5 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700">
                Simpan Draf &amp; Tutup
              </button>
              <button type="button" onclick="requestLockJudgeScore(${filledCount}, ${rubrikList.length})"
                class="px-5 py-2.5 rounded-xl font-extrabold text-xs transition flex items-center gap-1.5 shadow-md ${filledCount === rubrikList.length ? 'bg-[#111318] hover:bg-neutral-800 text-amber-300' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}">
                <i data-lucide="lock" class="w-3.5 h-3.5"></i>
                <span>${offline ? 'Sahkan &amp; Kunci (Luar Talian)' : 'Sahkan &amp; Kunci Markah'}</span>
              </button>
            ` : `
              <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
                ✔ Tutup &amp; Kembali ke Senarai Finalis
              </button>
            `}
          </div>
        </div>
      `}
    </div>
  `;

  openModal(modalHtml, 'max-w-4xl', true);
}

function setJuriNote(scoreKey, value) {
  ui.juriNotes[scoreKey] = value;
  ui.juriLastSavedAt = formatNowTime();
  persistJuriOfflineStore();
  const lbl = document.getElementById('juri-autosave-label');
  if (lbl) lbl.textContent = `· Auto-disimpan ${ui.juriLastSavedAt}`;
}

function requestLockJudgeScore(filled, totalCrit) {
  if (filled < totalCrit) {
    showToast(`Sila lengkapkan semua ${totalCrit} kriteria rubrik sebelum mengunci markah (${filled}/${totalCrit} diisi).`, 'warn');
    return;
  }
  ui.juriConfirmLock = true;
  ui.juriIntegrityChecked = false;
  renderJuriScoreModalContent();
}

// ==========================================================================
// PAPAN KEMAJUAN SEMUA JURI (KHAS KETUA JURI & SUPER ADMIN) + 50/50
// ==========================================================================
function renderKetuaJuriProgressPanel() {
  const judges = getAppointedJudges();
  const kat = getKategori(ui.adminFilterKategori);
  const katPeserta = state.peserta
    .filter(p => p.kategori_id === ui.adminFilterKategori)
    .map(p => ({
      ...p,
      avgAwal: calcAvg(p.markah_awal_juri),
      avgAkhir: calcAvg(p.markah_akhir_juri),
      finalScore: calcFinalScore(p)
    }))
    .sort((a, b) => (b.avgAwal ?? -1) - (a.avgAwal ?? -1));

  const finalisSorted = katPeserta
    .filter(p => p.layak_akhir)
    .sort((a, b) => (b.finalScore ?? -1) - (a.finalScore ?? -1));

  return `
  <div class="space-y-6">
    <!-- 1. KAD PROGRESS SETIAP JURI (KETUA JURI, JURI 2, JURI 3, JURI 4...) -->
    <section class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Pemantauan Masa Nyata · Semua Panel Juri</span>
          <h3 class="font-heading font-extrabold text-lg text-[#111318]">Kemajuan Pemarkahan Mengikut Juri (${judges.length} Orang Juri Dilantik)</h3>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${state.kategori.map(k => `
            <button onclick="ui.adminFilterKategori='${k.kategori_id}'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${ui.adminFilterKategori === k.kategori_id ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
              ${esc(k.nama)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${judges.map(j => {
          const totalTarget = katPeserta.length;
          const doneCount = katPeserta.filter(p => p.markah_awal_juri.some(m => m.juri_id === j.id)).length;
          const pct = totalTarget ? Math.round((doneCount / totalTarget) * 100) : 0;
          const isKetua = j.peranan.includes('KETUA_JURI');
          return `
            <div class="academic-card p-4 space-y-2.5 ${isKetua ? 'border-amber-400 border-2' : ''}">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${isKetua ? 'bg-[#111318] text-amber-300' : 'bg-amber-100 text-amber-950'}">
                  ${esc(j.juri_gelaran || 'Juri')}
                </span>
                <span class="font-mono-code text-xs font-extrabold ${pct === 100 ? 'text-emerald-700' : 'text-amber-700'}">${pct}%</span>
              </div>
              <div>
                <div class="font-heading font-bold text-sm text-[#111318] truncate">${esc(j.nama)}</div>
                <div class="text-[11px] text-slate-500 font-mono-code truncate">${esc(j.email)}</div>
              </div>
              <div class="w-full h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <div class="h-full rounded-full transition-all ${pct === 100 ? 'bg-emerald-500' : 'bg-amber-400'}" style="width:${pct}%"></div>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-600">
                <span><strong>${doneCount} / ${totalTarget}</strong> peserta (${esc(kat.kod)})</span>
                <span>${pct === 100 ? '✔ Lengkap' : `Baki ${totalTarget - doneCount}`}</span>
              </div>
            </div>`;
        }).join('')}
      </div>
    </section>

    <!-- 2. MATRIKS PESERTA × SEMUA JURI (KETUA JURI NAMPAK SIAPA BELUM HANTAR) -->
    <section class="academic-card overflow-hidden">
      <div class="px-5 py-3.5 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 class="font-heading font-bold text-sm">Matriks Semakan Markah Semua Juri — ${esc(kat.nama)} (Pusingan Awal)</h4>
          <p class="text-[11px] text-slate-300">Ketua Juri boleh menyemak juri mana yang telah selesai, kemaskini status semakan, serta mengesahkan &amp; mencetak senarai Finalis Top-${kat.kuota_finalis_top_k}.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="openFinalisAwalPrintModal('${kat.kategori_id}')" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-amber-400/50 text-amber-200 font-extrabold text-xs">
            🖨 Cetak / PDF Senarai Finalis (A4)
          </button>
          <button onclick="promoteTopKToFinal('${kat.kategori_id}')" class="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs">
            Sahkan Top-${kat.kuota_finalis_top_k} ke Akhir →
          </button>
        </div>
      </div>
      <div class="overflow-x-auto">
        <div class="md:hidden px-4 py-1.5 bg-amber-50/70 text-[11px] font-semibold text-amber-900 border-b border-amber-200">← Leret jadual ke kanan untuk melihat semua juri →</div>
        <table class="w-full text-left text-xs">
          <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
            <tr>
              <th class="px-4 py-3">Rank</th>
              <th class="px-4 py-3">Peserta, Status &amp; Venue</th>
              ${judges.map(j => `<th class="px-3 py-3 text-center whitespace-nowrap">${esc(j.juri_gelaran || j.nama)}</th>`).join('')}
              <th class="px-4 py-3 text-right whitespace-nowrap">Purata Awal</th>
              <th class="px-4 py-3 text-center">Finalis / Tindakan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${katPeserta.map((p, i) => {
              const stMeta = getStatusSemakanMeta(p.status_semakan);
              const isInactive = p.status_semakan === 'DIBATALKAN' || p.status_semakan === 'TARIK_DIRI';
              return `
              <tr class="${isInactive ? 'bg-red-50/40 opacity-85' : p.layak_akhir ? 'bg-amber-50/50' : 'bg-white'}">
                <td class="px-4 py-3 font-mono-code font-extrabold">${isInactive ? '—' : `#${i + 1}`}</td>
                <td class="px-4 py-3">
                  <div class="flex flex-wrap items-center gap-1.5">
                    <span class="font-mono-code text-[11px] font-bold text-[#A16207]">${esc(p.peserta_id)} · ${esc(p.venue_awal_id)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold ${stMeta.badge}">${stMeta.icon} ${esc(stMeta.label)}</span>
                  </div>
                  <div class="font-bold ${isInactive ? 'line-through text-slate-500' : 'text-[#111318]'}">${esc(p.nama_ketua)}</div>
                  <div class="text-slate-500 line-clamp-1 max-w-xs">${esc(p.tajuk)}</div>
                  ${p.catatan_status ? `<div class="text-[10px] mt-1 font-semibold ${p.status_semakan === 'DIBATALKAN' ? 'text-red-700' : p.status_semakan === 'PERLU_KEMASKINI' ? 'text-sky-800' : 'text-slate-600'} line-clamp-2">Catatan: ${esc(p.catatan_status)}</div>` : ''}
                </td>
                ${judges.map(j => {
                  const rec = p.markah_awal_juri.find(m => m.juri_id === j.id);
                  return `
                    <td class="px-3 py-3 text-center whitespace-nowrap font-mono-code">
                      ${rec
                        ? `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">${rec.skor.toFixed(1)}</span>`
                        : `<span class="px-2 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-semibold">⏳ Belum</span>`}
                    </td>`;
                }).join('')}
                <td class="px-4 py-3 text-right font-mono-code font-extrabold text-sm">${p.avgAwal !== null ? p.avgAwal.toFixed(2) : '—'}</td>
                <td class="px-4 py-3 text-center whitespace-nowrap space-y-1">
                  <div>
                    ${p.layak_akhir && !isInactive ? `<span class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 font-bold text-[10px]">★ FINALIS</span>` : `<span class="text-slate-400 text-[10px]">${isInactive ? stMeta.label : '—'}</span>`}
                  </div>
                  ${hasRole('KETUA_JURI', 'SUPER_ADMIN') ? `
                    <button type="button" onclick="openStatusSemakanModal('${p.peserta_id}')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-[#111318] text-[10px] font-extrabold transition">
                      ⚖ Status Semakan
                    </button>
                  ` : ''}
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <!-- 3. KEPUTUSAN MUKTAMAD PUSINGAN AKHIR (50% AWAL + 50% AKHIR) -->
    <section class="academic-card overflow-hidden border-2 border-amber-400/70">
      <div class="px-5 py-3.5 kalumpang-pattern-dark text-white flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          ${KALUMPANG_SVG(20, '#FACC15')}
          <h4 class="font-heading font-bold text-sm">Keputusan Pusingan Akhir — ${esc(kat.nama)} (${state.edisiAktif.berat_awal_pct}% Awal + ${state.edisiAktif.berat_akhir_pct}% Akhir)</h4>
        </div>
        <div class="flex items-center gap-3 text-xs">
          <span>Awal: <strong id="lbl-berat-awal" class="text-amber-300 font-mono-code">${state.edisiAktif.berat_awal_pct}%</strong></span>
          <input type="range" min="20" max="80" step="10" value="${state.edisiAktif.berat_awal_pct}"
            oninput="document.getElementById('lbl-berat-awal').textContent=this.value+'%'; document.getElementById('lbl-berat-akhir').textContent=(100-Number(this.value))+'%';"
            onchange="state.edisiAktif.berat_awal_pct=Number(this.value); state.edisiAktif.berat_akhir_pct=100-Number(this.value); renderCurrentPage();"
            class="w-24 accent-amber-400 cursor-pointer" />
          <span>Akhir: <strong id="lbl-berat-akhir" class="text-emerald-300 font-mono-code">${state.edisiAktif.berat_akhir_pct}%</strong></span>
        </div>
      </div>
      <div class="overflow-x-auto">
        <div class="md:hidden px-4 py-1.5 bg-amber-50/70 text-[11px] font-semibold text-amber-900 border-b border-amber-200">← Leret jadual ke kanan untuk melihat skor 50/50 →</div>
        <table class="w-full text-left text-xs">
          <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
            <tr>
              <th class="px-4 py-3">Kedudukan</th>
              <th class="px-4 py-3">Finalis &amp; Tajuk</th>
              <th class="px-4 py-3 text-right whitespace-nowrap">Awal (${state.edisiAktif.berat_awal_pct}%)</th>
              <th class="px-4 py-3 text-right whitespace-nowrap">Akhir (${state.edisiAktif.berat_akhir_pct}%)</th>
              <th class="px-4 py-3 text-right whitespace-nowrap">Muktamad</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${finalisSorted.map((p, i) => `
              <tr class="${i === 0 ? 'bg-amber-50' : 'bg-white'}">
                <td class="px-4 py-3 font-heading font-extrabold text-sm whitespace-nowrap">${i === 0 ? '🥇 Johan' : i === 1 ? '🥈 Naib Johan' : i === 2 ? '🥉 Ketiga' : `#${i + 1}`}</td>
                <td class="px-4 py-3">
                  <div class="font-bold text-[#111318]">${esc(p.nama_ketua)} <span class="font-mono-code text-[11px] text-[#A16207]">(${esc(p.peserta_id)})</span></div>
                  <div class="text-slate-500 line-clamp-1">${esc(p.tajuk)}</div>
                </td>
                <td class="px-4 py-3 text-right font-mono-code whitespace-nowrap">${p.avgAwal !== null ? `${p.avgAwal.toFixed(2)} <span class="text-slate-400">(${(p.avgAwal * state.edisiAktif.berat_awal_pct / 100).toFixed(2)})</span>` : '—'}</td>
                <td class="px-4 py-3 text-right font-mono-code whitespace-nowrap">${p.avgAkhir !== null ? `${p.avgAkhir.toFixed(2)} <span class="text-slate-400">(${(p.avgAkhir * state.edisiAktif.berat_akhir_pct / 100).toFixed(2)})</span>` : '<span class="text-amber-600">Menunggu</span>'}</td>
                <td class="px-4 py-3 text-right font-mono-code text-base font-extrabold text-[#111318]">${p.finalScore !== null ? p.finalScore.toFixed(2) : '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  </div>`;
}

function setRubrikScore(scoreKey, rubrikId, num) {
  if (!ui.juriScores[scoreKey]) ui.juriScores[scoreKey] = {};
  ui.juriScores[scoreKey][rubrikId] = num;
  ui.juriLastSavedAt = formatNowTime();
  ui.juriConfirmLock = false;
  ui.juriIntegrityChecked = false;
  persistJuriOfflineStore();
  renderCurrentPage();
  if (ui.juriModalOpen) renderJuriScoreModalContent();
}

function finalizeJudgeScore(pesertaId, pusingan, total100) {
  if (!ui.juriIntegrityChecked) {
    showToast('Sila tandakan kotak pengakuan integriti juri sebelum mengunci markah.', 'warn');
    return;
  }
  const p = getPeserta(pesertaId);
  const user = getSsoUser();
  if (!p) return;
  if (pusingan === 'AKHIR') {
    if (!isUserFinalistJudge(user)) {
      showToast('Hanya Juri Finalis dibenarkan mengunci markah Pusingan Akhir.', 'error');
      return;
    }
    if (!isPesertaFinalist(p)) {
      showToast(`Keputusan finalis kategori "${getKategori(p.kategori_id).nama}" belum disahkan oleh Ketua Juri.`, 'warn');
      return;
    }
    if (!p.hadir_akhir) {
      showToast(`Markah Pusingan Akhir tidak boleh dikunci sebelum kehadiran ${p.peserta_id} disahkan oleh Urusetia Venue.`, 'warn');
      return;
    }
  }
  const scoreKey = `${user.id}_${pesertaId}_${pusingan}`;
  const juriLabel = `${user.juri_gelaran || 'Juri'} · ${user.nama}`;
  const catatan = ui.juriNotes[scoreKey] || '';
  ui.juriLocked[scoreKey] = true;
  ui.juriConfirmLock = false;
  ui.juriIntegrityChecked = false;
  ui.juriLastSavedAt = formatNowTime();

  if (isJuriOffline()) {
    // Simpan dalam baris gilir luar talian untuk auto-sync apabila internet kembali!
    const existingIdx = ui.juriPendingSync.findIndex(q => q.scoreKey === scoreKey);
    const queuedItem = {
      scoreKey,
      juri_id: user.id,
      juri_label: juriLabel,
      peserta_id: pesertaId,
      pusingan,
      skor: Number(total100),
      catatan,
      akuan_integriti: true,
      createdAt: formatNowTime()
    };
    if (existingIdx >= 0) ui.juriPendingSync[existingIdx] = queuedItem;
    else ui.juriPendingSync.push(queuedItem);

    persistJuriOfflineStore();
    renderCurrentPage();
    if (ui.juriModalOpen) renderJuriScoreModalContent();
    showToast(`💾 Luar Talian: Markah ${Number(total100).toFixed(2)} bagi ${pesertaId} disahkan & disimpan selamat dalam peranti — akan auto-sync bila internet pulih!`, 'warn');
    return;
  }

  const targetArr = pusingan === 'AWAL' ? p.markah_awal_juri : p.markah_akhir_juri;
  const idx = targetArr.findIndex(m => m.juri_id === user.id);
  const entry = { juri_id: user.id, juri: juriLabel, skor: Number(total100), catatan, akuan_integriti: true };
  if (idx >= 0) targetArr[idx] = entry; else targetArr.push(entry);
  ui.juriPendingSync = ui.juriPendingSync.filter(q => q.scoreKey !== scoreKey);
  ui.juriLastSyncedAt = formatNowTime();

  persistJuriOfflineStore();
  if (pusingan === 'AKHIR') checkAutoReadyForKetuaJuri(p.kategori_id);
  else checkAutoReadyAwalForKetuaJuri(p.kategori_id);
  recordAudit('PENJURIAN', 'KUNCI_MARKAH', `${juriLabel} menandakan Akuan Integriti & mengunci markah ${Number(total100).toFixed(2)} bagi ${pesertaId} (${pusingan}).`);
  renderChrome();
  renderCurrentPage();
  if (ui.juriModalOpen) renderJuriScoreModalContent();
  showToast(`✓ Markah ${Number(total100).toFixed(2)} bagi ${pesertaId} disahkan dengan Akuan Integriti & disegerakkan ke papan kemajuan Ketua Juri!`);
}

function unlockJudgeScore(scoreKey, pesertaId, pusingan) {
  delete ui.juriLocked[scoreKey];
  ui.juriPendingSync = ui.juriPendingSync.filter(q => q.scoreKey !== scoreKey);
  const p = getPeserta(pesertaId);
  const user = getSsoUser();
  if (p) {
    const key = pusingan === 'AWAL' ? 'markah_awal_juri' : 'markah_akhir_juri';
    p[key] = p[key].filter(m => m.juri_id !== user.id);
  }
  persistJuriOfflineStore();
  renderCurrentPage();
  if (ui.juriModalOpen) renderJuriScoreModalContent();
  showToast('Kunci markah dibuka semula oleh Super Admin.', 'warn');
}

function promoteTopKToFinal(katId) {
  const kat = getKategori(katId);
  state.peserta.filter(p => p.kategori_id === katId).forEach(p => { p.layak_akhir = false; });
  const sorted = state.peserta
    .filter(p => p.kategori_id === katId && p.status_semakan !== 'DIBATALKAN' && p.status_semakan !== 'TARIK_DIRI')
    .sort((a, b) => (calcAvg(b.markah_awal_juri) ?? -1) - (calcAvg(a.markah_awal_juri) ?? -1));
  sorted.forEach((p, idx) => {
    p.layak_akhir = idx < kat.kuota_finalis_top_k && calcAvg(p.markah_awal_juri) !== null;
  });
  const recAwal = getFinalisAwalRecord(katId);
  if (recAwal.status === 'MENUNGGU_JURI') {
    recAwal.status = 'PERLU_SAH_KETUA_JURI';
  }
  recordAudit('PENJURIAN', 'SAHKAN_FINALIS', `Mengesahkan senarai Top-${kat.kuota_finalis_top_k} bagi ${kat.nama} — sedia untuk pengesahan & cetakan rasmi Ketua Juri.`);
  renderChrome();
  renderCurrentPage();
  showToast(`Top-${kat.kuota_finalis_top_k} bagi ${kat.nama} dikemaskini! Sila sahkan & cetak di Dashboard Tindakan Ketua Juri.`);
}

// ==========================================================================
// MODUL 3: LIVE KOLOKIUM (100% YOUTUBE LIVE UNLISTED + POPUP KEHADIRAN)
// ==========================================================================
function renderLiveKolokium() {
  const focusedVenue = ui.liveFocusedVenueId ? getVenue(ui.liveFocusedVenueId) : null;
  const focusedPeserta = focusedVenue && focusedVenue.peserta_semasa_id ? getPeserta(focusedVenue.peserta_semasa_id) : null;
  const focusedHasRealYt = focusedVenue && focusedVenue.status_venue === 'LIVE' && isRealYoutubeId(focusedVenue.youtube_live_id);

  return `
  <div class="space-y-5 sm:space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
          <span class="live-dot"></span>
          <span>Siaran Langsung YouTube Live Embed (Dalam Portal) · Semua 6 Venue Serentak</span>
        </div>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-1">Live Kolokium</h2>
        <p class="text-sm text-slate-600 mt-1">Semua paparan dimainkan terus di dalam sistem secara <strong>senyap (visual sahaja)</strong> tanpa keluar ke YouTube. Klik mana-mana venue untuk <strong>daftar kehadiran ringkas</strong> dan aktifkan bunyi venue tersebut.</p>
      </div>
      <div class="flex flex-wrap gap-2">
        ${focusedVenue ? `
          <button onclick="ui.liveFocusedVenueId=null; ui.liveFocusedMuted=false; renderCurrentPage(); showToast('Semua venue disenyapkan kembali (Mod Grid 6 Skrin).');" class="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-[#111318] flex items-center gap-1.5">
            <i data-lucide="volume-x" class="w-4 h-4"></i>
            <span>Senyapkan Semua (Grid Penuh)</span>
          </button>
        ` : `
          <span class="px-3.5 py-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold flex items-center gap-1.5">
            <i data-lucide="volume-x" class="w-4 h-4"></i>
            <span>Semua Venue Senyap — Klik Venue untuk Masuk &amp; Dengar</span>
          </span>
        `}
        <button type="button" onclick="ui.liveBandwidthMode = ui.liveBandwidthMode==='FULL_6' ? 'LITE_1' : 'FULL_6'; renderCurrentPage();" title="Tukar antara 6 video live serentak atau Mod Jimat Data WiFi" class="hidden md:flex px-3.5 py-2 rounded-xl border text-xs font-extrabold items-center gap-1.5 transition ${ui.liveBandwidthMode === 'FULL_6' ? 'bg-white border-slate-300 text-slate-700 hover:border-amber-400' : 'bg-sky-100 border-sky-400 text-sky-950'}">
          <span>${ui.liveBandwidthMode === 'FULL_6' ? '⚡ 6-Live Serentak' : '🪶 Mod Jimat Data'}</span>
        </button>
        <button onclick="copyShareLink('live')" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-bold flex items-center gap-1.5">
          <i data-lucide="share-2" class="w-4 h-4"></i>
          <span>Salin Link Kongsi</span>
        </button>
      </div>
    </div>

    <!-- PIL PENUKAR VENUE MOBILE (< md · KEKAL DI ATAS UNTUK TUKAR VENUE 1-TAP) -->
    ${(() => {
      const activeMobId = ui.liveFocusedVenueId || ui.liveMobileSelectedVenueId || state.venues[0]?.venue_id;
      const mv = getVenue(activeMobId) || state.venues[0];
      if (!mv) return '';
      return `
      <div class="md:hidden flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
        ${state.venues.map(v => {
          const active = v.venue_id === mv.venue_id;
          const live = v.status_venue === 'LIVE';
          const isFoc = ui.liveFocusedVenueId === v.venue_id;
          return `
            <button type="button" onclick="${focusedVenue ? `requestEnterVenue('${v.venue_id}')` : `ui.liveMobileSelectedVenueId='${v.venue_id}'; renderCurrentPage();`}"
              class="px-3 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap border-2 transition flex items-center gap-1.5 shrink-0 ${active ? 'bg-[#111318] text-amber-300 border-amber-400 shadow' : 'bg-white text-slate-700 border-[#E5E2DA]'}">
              ${isFoc ? '<span>🔊</span>' : (live ? '<span class="live-dot"></span>' : '<span>⏸</span>')}
              <span>${v.isDewanBesar ? '★ ' : ''}${esc(v.kod)}</span>
            </button>`;
        }).join('')}
      </div>`;
    })()}

    <!-- PENTAS FOKUS UTAMA INLINE EMBED (DESKTOP & MOBILE · SELEPAS DAFTAR KEHADIRAN) -->
    ${focusedVenue ? `
      <section id="live-focused-stage" class="kalumpang-pattern-dark rounded-2xl overflow-hidden border-2 border-amber-400 shadow-2xl">
        <div class="perak-tristripe"></div>
        <div class="grid lg:grid-cols-12">
          <div class="lg:col-span-8 bg-[#0B0E14] flex flex-col">
            <!-- Bar Status Atas Pemain Inline -->
            <div class="px-3.5 sm:px-5 py-2.5 bg-[#121621] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span class="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-red-600 text-white text-[11px] font-bold flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-white animate-pulse"></span> LIVE EMBED
                </span>
                <span class="px-2.5 py-0.5 sm:py-1 rounded-md bg-black/75 border border-amber-400/50 text-amber-300 text-[11px] font-bold flex items-center gap-1.5">
                  ${ui.liveFocusedMuted ? '<span>🔇 SENYAP</span>' : `<span class="eq-bars"><span></span><span></span><span></span><span></span></span><span>BUNYI AKTIF · ${esc(focusedVenue.kod)}</span>`}
                </span>
                <span class="hidden sm:inline-flex px-2.5 py-1 rounded-md bg-emerald-600/25 border border-emerald-400/50 text-emerald-300 text-[11px] font-bold">
                  ✔ Kehadiran Direkodkan
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="px-2 py-1 rounded-md bg-black/60 text-slate-200 text-[11px] font-mono-code">👁 ${focusedVenue.penonton}</span>
                <button type="button" onclick="ui.liveFocusedMuted=!ui.liveFocusedMuted; renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-[11px] font-bold transition">
                  ${ui.liveFocusedMuted ? '🔊 Bunyi' : '🔇 Senyap'}
                </button>
                <button type="button" onclick="ui.liveFocusedVenueId=null; ui.liveFocusedMuted=false; renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-red-600 text-white text-[11px] font-bold transition">✕ Tutup</button>
              </div>
            </div>

            <!-- PEMAIN YOUTUBE INLINE SEBENAR (16:9 · KEKAL DALAM SISTEM · PLAYSINLINE=1) -->
            <div class="relative w-full aspect-video bg-black overflow-hidden">
              ${focusedHasRealYt ? `
                <iframe
                  id="live-focused-iframe"
                  class="absolute inset-0 w-full h-full border-0"
                  src="${buildYoutubeEmbedUrl(focusedVenue.youtube_live_id, { autoplay: true, muted: ui.liveFocusedMuted, controls: true, loop: false })}"
                  title="Siaran Langsung ${esc(focusedVenue.nama)}"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"
                  allowfullscreen></iframe>
              ` : `
                <div class="video-stage-sim absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white space-y-2">
                  <div class="text-3xl">⏸</div>
                  <div class="font-heading font-extrabold text-base">Sesi Rehat / Menunggu Siaran YouTube Live</div>
                  <p class="text-xs text-slate-300 max-w-md">Urusetia Venue akan mengaktifkan siaran langsung sebaik slot pembentangan bermula.</p>
                </div>
              `}
            </div>

            <!-- Jalur Info Pembentang Semasa Di Bawah Pemain (Tidak Menghalang Video!) -->
            <div class="p-3.5 sm:p-4 bg-[#121621] border-t border-white/10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="flex items-start gap-3 min-w-0">
                ${focusedPeserta ? getAvatarHtml(focusedPeserta, 'w-11 h-11 sm:w-12 sm:h-12 shrink-0') : ''}
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-amber-300">
                    <span>${esc(focusedVenue.kod)} · ${esc(focusedVenue.lokasi)}</span>
                    ${renderStageTimerBadgeHtml(focusedVenue.venue_id, true)}
                  </div>
                  <h3 class="font-heading font-extrabold text-sm sm:text-base leading-snug text-white mt-0.5">
                    ${focusedPeserta ? esc(focusedPeserta.tajuk) : 'Sesi Rehat / Pertukaran Pembentang'}
                  </h3>
                  <div class="text-xs text-slate-300 mt-0.5">
                    🎙️ ${focusedPeserta ? `${esc(focusedPeserta.nama_ketua)} · ${esc(focusedPeserta.organisasi)}` : 'Urusetia Venue'}
                  </div>
                  ${focusedVenue.youtube_sample_title ? `
                    <div class="text-[11px] text-amber-200/80 mt-1">
                      📺 Sampel Video Embed: <span class="font-semibold">${esc(focusedVenue.youtube_sample_title)}</span> (${esc(focusedVenue.youtube_sample_channel || 'YouTube')})
                    </div>
                  ` : ''}
                </div>
              </div>
              <button type="button" onclick="copyVenueDeepLink('${focusedVenue.venue_id}')" class="px-3 py-2 rounded-xl bg-white/10 hover:bg-amber-400 hover:text-[#111318] text-amber-300 text-xs font-extrabold transition shrink-0 self-start sm:self-center">
                🔗 Kongsi QR Venue
              </button>
            </div>
          </div>

          <!-- Panel Sisi: Aturcara Semasa Venue (Dikemaskini oleh Urusetia Venue) -->
          <div class="lg:col-span-4 p-4 sm:p-5 bg-[#121621] text-white flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 space-y-4">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <span class="text-[11px] font-mono-code font-bold text-amber-300">${esc(focusedVenue.kod)} · ${esc(focusedVenue.lokasi)}</span>
                  <h3 class="font-heading font-extrabold text-base sm:text-lg text-white">${esc(focusedVenue.kategori_nama)}</h3>
                </div>
                <span class="sm:hidden px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">✔ Hadir</span>
              </div>

              <div class="space-y-2">
                <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Aturcara Semasa Venue</div>
                <div class="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                  ${(focusedVenue.aturcara || []).map(a => `
                    <div class="p-2.5 rounded-lg text-xs border ${a.status === 'SEMASA' ? 'bg-amber-400/15 border-amber-400/60 text-white' : a.status === 'SELESAI' ? 'bg-white/5 border-white/10 text-slate-400 line-through' : 'bg-white/5 border-white/10 text-slate-300'}">
                      <div class="flex items-center justify-between gap-2 font-mono-code text-[10px]">
                        <span class="text-amber-300 font-bold">${esc(a.masa)}</span>
                        <span>${a.status === 'SEMASA' ? '● SEMASA' : a.status === 'SELESAI' ? '✔ SELESAI' : 'AKAN DATANG'}</span>
                      </div>
                      <div class="mt-0.5 font-medium">${esc(a.perkara)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>

            <button onclick="navigate('dashboard')" class="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs transition">
              Lihat Semua Venue di Live Dashboard →
            </button>
          </div>
        </div>
      </section>
    ` : ''}

    <!-- MOD MOBILE KHAS (< md · SEBELUM MASUK FOKUS): 1 PEMAIN PRATONTON EMBED 16:9 SENYAP -->
    ${(() => {
      if (focusedVenue) return '';
      const activeMobId = ui.liveMobileSelectedVenueId || state.venues[0]?.venue_id;
      const mv = getVenue(activeMobId) || state.venues[0];
      if (!mv) return '';
      const mp = mv.peserta_semasa_id ? getPeserta(mv.peserta_semasa_id) : null;
      const mChecked = Boolean(ui.checkedInVenues[mv.venue_id]);
      const mIsLive = mv.status_venue === 'LIVE' && Boolean(mv.youtube_live_id);
      const mHasRealYt = mIsLive && isRealYoutubeId(mv.youtube_live_id);
      return `
      <section id="live-mobile-preview-card" class="md:hidden">
        <div class="rounded-2xl overflow-hidden bg-[#121621] text-white border-2 border-amber-400/75 shadow-xl">
          <!-- Bingkai Video 16:9 Embed Senyap (pointer-events-none -> klik buka popup daftar hadir, tidak keluar ke YouTube!) -->
          <div onclick="requestEnterVenue('${mv.venue_id}')" class="relative w-full aspect-video bg-black overflow-hidden cursor-pointer">
            ${mHasRealYt ? `
              <iframe
                class="absolute inset-0 w-full h-full border-0 pointer-events-none"
                src="${buildYoutubeEmbedUrl(mv.youtube_live_id, { autoplay: true, muted: true, controls: false, loop: true })}"
                title="Pratonton Senyap ${esc(mv.nama)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"></iframe>
            ` : `<div class="video-stage-sim absolute inset-0"></div>`}
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/60 p-3 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1.5 ${mIsLive ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-200'}">
                  ${mIsLive ? '<span class="w-2 h-2 rounded-full bg-white animate-pulse"></span> YT LIVE · SENYAP' : '⏸ ' + esc(mv.status_venue)}
                </span>
                <span class="px-2 py-0.5 rounded bg-black/75 text-amber-300 text-[11px] font-mono-code font-bold">👁 ${mv.penonton}</span>
              </div>
              <div class="flex items-center justify-between gap-2">
                <span class="px-2.5 py-1 rounded-lg bg-[#111318]/85 border border-amber-400/50 text-amber-300 text-[11px] font-extrabold">
                  🔇 Ketik untuk Dengar &amp; Tonton Penuh
                </span>
                <span class="font-mono-code text-[11px] font-bold text-white bg-black/70 px-2 py-0.5 rounded">${esc(mv.kod)}</span>
              </div>
            </div>
          </div>

          <div class="p-4 space-y-3">
            <div class="p-3 rounded-xl bg-white/95 text-[#111318] border-l-4 border-amber-400 flex items-start gap-3">
              ${mp ? getAvatarHtml(mp, 'w-11 h-11') : ''}
              <div class="min-w-0">
                <div class="text-[11px] font-bold uppercase text-[#A16207]">${esc(mv.kod)} · ${esc(mv.lokasi)}</div>
                <div class="font-heading font-extrabold text-sm leading-snug mt-0.5">${mp ? esc(mp.tajuk) : 'Sesi Rehat Sementara'}</div>
                <div class="text-xs text-slate-600 mt-0.5">🎙️ ${mp ? esc(mp.nama_ketua) : 'Menunggu pembentang seterusnya'}</div>
              </div>
            </div>
            <div class="flex gap-2">
              <button type="button" onclick="requestEnterVenue('${mv.venue_id}')" class="flex-1 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs shadow-md">
                ${mChecked ? '🔊 Buka Pemain Inline & Aktifkan Bunyi' : '▶ Daftar Hadir & Tonton Live (Inline)'}
              </button>
              <button type="button" onclick="copyVenueDeepLink('${mv.venue_id}')" class="px-3.5 py-3 rounded-xl bg-white/15 text-amber-300 font-bold text-xs" title="Salin pautan QR terus venue">
                🔗 QR
              </button>
            </div>
          </div>
          <div class="px-4 py-3 bg-[#0D1018] border-t border-white/10 text-xs text-slate-300">
            <strong class="text-amber-300">Aturcara Semasa:</strong> ${esc((mv.aturcara || []).find(a => a.status === 'SEMASA')?.perkara || 'Sila rujuk papan aturcara')}
          </div>
        </div>
      </section>`;
    })()}

    <!-- GRID 6 VENUE YOUTUBE LIVE EMBED SERENTAK (DESKTOP md+ · MUTED VISUAL ONLY · KLIK MASUK DALAM SISTEM) -->
    <section class="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${state.venues.map(v => {
        const p = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
        const isFocused = ui.liveFocusedVenueId === v.venue_id;
        const checkedIn = Boolean(ui.checkedInVenues[v.venue_id]);
        const isLive = v.status_venue === 'LIVE' && Boolean(v.youtube_live_id);
        const hasRealYt = isLive && isRealYoutubeId(v.youtube_live_id);
        const thumbUrl = getYoutubeThumbUrl(v.youtube_live_id);

        return `
          <div role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="requestEnterVenue('${v.venue_id}')"
            class="rounded-2xl overflow-hidden bg-[#121621] text-white border transition cursor-pointer group ${isFocused ? 'video-stage-grid-active' : 'border-slate-800 hover:border-amber-400/70'}">
            <div class="relative aspect-video bg-black overflow-hidden">
              ${isFocused ? `
                ${thumbUrl ? `<img src="${thumbUrl}" alt="${esc(v.nama)}" class="absolute inset-0 w-full h-full object-cover opacity-35" />` : `<div class="video-stage-sim absolute inset-0"></div>`}
                <div class="absolute inset-0 bg-[#111318]/65 flex flex-col items-center justify-center p-4 text-center gap-2">
                  <span class="px-3 py-1.5 rounded-full bg-amber-400 text-[#111318] text-xs font-extrabold flex items-center gap-2 shadow-lg">
                    <span class="eq-bars" style="height:12px"><span style="background:#111318"></span><span style="background:#111318"></span><span style="background:#111318"></span></span>
                    <span>SEDANG DITONTON DI PENTAS UTAMA ATAS</span>
                  </span>
                </div>
              ` : hasRealYt && ui.liveBandwidthMode === 'FULL_6' ? `
                <iframe
                  class="absolute inset-0 w-full h-full border-0 pointer-events-none"
                  src="${buildYoutubeEmbedUrl(v.youtube_live_id, { autoplay: true, muted: true, controls: false, loop: true })}"
                  title="Siaran Senyap ${esc(v.nama)}"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerpolicy="strict-origin-when-cross-origin"></iframe>
              ` : thumbUrl ? `
                <img src="${thumbUrl}" alt="${esc(v.nama)}" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-500" />
              ` : `
                <div class="video-stage-sim absolute inset-0"></div>
              `}

              <!-- Lapisan Overlay & Klik (Halang keluar ke YouTube, papar info pembentang & status) -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/65 p-3 flex flex-col justify-between z-10">
                <div class="flex items-center justify-between gap-2">
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 ${isLive ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-200'}">
                    ${isLive ? '<span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> YT LIVE' : '⏸ ' + esc(v.status_venue)}
                  </span>
                  ${isFocused ? `
                    <span class="px-2 py-0.5 rounded bg-amber-400 text-[#111318] text-[10px] font-extrabold">🔊 BUNYI AKTIF</span>
                  ` : `
                    <span class="px-2 py-0.5 rounded bg-black/75 text-slate-100 text-[10px] font-semibold group-hover:bg-amber-400 group-hover:text-[#111318] transition">
                      ${checkedIn ? '🔇 SENYAP · Klik dengar' : '🔇 SENYAP · Klik masuk & daftar hadir'}
                    </span>
                  `}
                </div>

                <!-- Bar Ringkas Pembentang di Bahagian Bawah Video -->
                <div class="space-y-1.5">
                  <div class="p-2 rounded-lg bg-[#111318]/85 backdrop-blur-sm border border-white/15 flex items-center gap-2.5">
                    ${p ? getAvatarHtml(p, 'w-8 h-8 shrink-0') : ''}
                    <div class="min-w-0 flex-1">
                      <div class="font-heading font-bold text-[11px] text-white leading-tight line-clamp-1">${p ? esc(p.tajuk) : 'Sesi Rehat Sementara'}</div>
                      <div class="text-[10px] text-amber-200 truncate mt-0.5">🎙️ ${p ? esc(p.nama_ketua) : 'Seterusnya: ' + esc(getPeserta(v.peserta_seterusnya_id)?.nama_ketua || '-')}</div>
                    </div>
                  </div>
                  <div class="flex items-center justify-between text-[10px] text-slate-200">
                    <span class="font-mono-code font-bold ${v.isDewanBesar ? 'text-amber-300' : 'text-white'}">${v.isDewanBesar ? '★ ' : ''}${esc(v.kod)} · ${esc(v.lokasi)}</span>
                    <span>${checkedIn ? '✔ Hadir · ' : ''}👁 ${v.penonton}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="px-3.5 py-2.5 bg-[#0D1018] border-t border-white/10 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="font-heading font-bold text-xs text-white truncate">${esc(v.nama)}</div>
                <div class="text-[11px] text-slate-400 truncate">${esc(v.youtube_sample_channel ? `📺 ${v.youtube_sample_channel} · ` : '')}${esc((v.aturcara || []).find(a => a.status === 'SEMASA')?.perkara || 'Aturcara sedang berlangsung')}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" onclick="event.stopPropagation(); copyVenueDeepLink('${v.venue_id}');" title="Salin Pautan QR Terus ke ${esc(v.kod)}" class="px-2 py-1 rounded bg-white/10 hover:bg-amber-400 hover:text-[#111318] text-amber-300 text-[10px] font-bold transition">🔗 QR</button>
                <span class="text-[11px] font-bold text-amber-300">
                  ${isFocused ? '🔊 Fokus' : (checkedIn ? 'Dengar →' : 'Daftar Hadir →')}
                </span>
              </div>
            </div>
          </div>`;
      }).join('')}
    </section>
  </div>`;
}

// ==========================================================================
// ENJIN CARIAN DIREKTORI KPM SATU MALAYSIA (10,259 SEKOLAH · 146 PPD · 16 JPN · 26 IPG)
// ==========================================================================
function expandSchoolAbbr(raw) {
  let q = (raw || '').toUpperCase().replace(/\s+/g, ' ').trim();
  const rules = [
    [/^SK\s+/, 'SEKOLAH KEBANGSAAN '],
    [/^SMK\s+/, 'SEKOLAH MENENGAH KEBANGSAAN '],
    [/^SMKA\s+/, 'SEKOLAH MENENGAH KEBANGSAAN AGAMA '],
    [/^SJKC\s+/, 'SEKOLAH JENIS KEBANGSAAN (CINA) '],
    [/^SJK\(C\)\s*/, 'SEKOLAH JENIS KEBANGSAAN (CINA) '],
    [/^SJKT\s+/, 'SEKOLAH JENIS KEBANGSAAN (TAMIL) '],
    [/^SJK\(T\)\s*/, 'SEKOLAH JENIS KEBANGSAAN (TAMIL) '],
    [/^KV\s+/, 'KOLEJ VOKASIONAL '],
    [/^SBP\s+/, 'SEKOLAH BERASRAMA PENUH '],
    [/^SBPI\s+/, 'SEKOLAH BERASRAMA PENUH INTEGRASI ']
  ];
  for (const [re, rep] of rules) {
    if (re.test(q)) { q = q.replace(re, rep); break; }
  }
  return q;
}

function getDaerahListByNegeri(negeriName) {
  if (typeof KPM_DIRECTORY === 'undefined' || !negeriName) return [];
  const ni = KPM_DIRECTORY.negeri.indexOf(negeriName.toUpperCase());
  if (ni < 0) return [];
  const set = new Set();
  KPM_DIRECTORY.ppd.forEach(item => {
    if (item[0] === ni && item[2]) set.add(item[2]);
  });
  return [...set].sort();
}

function searchKpmDirectory(kat, rawQuery, negeriFilter = '') {
  if (typeof KPM_DIRECTORY === 'undefined') return [];
  const qRaw = (rawQuery || '').trim();
  const qNorm = kat === 'Guru / Warga Sekolah' ? expandSchoolAbbr(qRaw) : qRaw.toUpperCase();
  const tokens = qNorm.split(/\s+/).filter(Boolean);
  const nfIdx = negeriFilter ? KPM_DIRECTORY.negeri.indexOf(negeriFilter.toUpperCase()) : -1;

  if (kat === 'Guru / Warga Sekolah') {
    if (qRaw.length < 2) return [];
    const results = [];
    for (let i = 0; i < KPM_DIRECTORY.sekolah.length; i++) {
      const s = KPM_DIRECTORY.sekolah[i]; // [ni, pi, kod, nama]
      if (nfIdx >= 0 && s[0] !== nfIdx) continue;
      const ppdObj = KPM_DIRECTORY.ppd[s[1]];
      const ppdName = ppdObj ? ppdObj[1] : '';
      const daerah = ppdObj ? ppdObj[2] : '';
      const negeri = KPM_DIRECTORY.negeri[s[0]] || '';
      const hay = `${s[2]} ${s[3]} ${ppdName}`;
      if (tokens.every(t => hay.includes(t))) {
        const score = s[2].startsWith(qNorm) ? 3 : s[3].startsWith(qNorm) ? 2 : 1;
        results.push({ score, kod: s[2], nama: s[3], daerah, negeri, sub: `${s[2]} · ${ppdName} · ${negeri}` });
        if (results.length >= 60) break;
      }
    }
    return results.sort((a, b) => b.score - a.score).slice(0, 12);
  }

  if (kat === 'Pegawai PPD') {
    const results = [];
    for (let i = 0; i < KPM_DIRECTORY.ppd.length; i++) {
      const p = KPM_DIRECTORY.ppd[i]; // [ni, ppdName, daerah]
      if (nfIdx >= 0 && p[0] !== nfIdx) continue;
      const negeri = KPM_DIRECTORY.negeri[p[0]] || '';
      const hay = `${p[1]} ${p[2]} ${negeri}`;
      if (!tokens.length || tokens.every(t => hay.includes(t))) {
        results.push({ kod: 'PPD', nama: p[1], daerah: p[2], negeri, sub: `Daerah ${p[2]} · ${negeri}` });
        if (results.length >= 15) break;
      }
    }
    return results;
  }

  if (kat === 'Pensyarah / Warga IPG') {
    const results = [];
    for (let i = 0; i < KPM_DIRECTORY.ipg.length; i++) {
      const g = KPM_DIRECTORY.ipg[i]; // [ni, pi, kod, nama]
      if (nfIdx >= 0 && g[0] !== nfIdx) continue;
      const ppdObj = KPM_DIRECTORY.ppd[g[1]];
      const daerah = ppdObj ? ppdObj[2] : '';
      const negeri = KPM_DIRECTORY.negeri[g[0]] || '';
      const hay = `${g[2]} ${g[3]} ${daerah} ${negeri}`;
      if (!tokens.length || tokens.every(t => hay.includes(t))) {
        results.push({ kod: g[2], nama: g[3], daerah, negeri, sub: `${g[2]} · ${daerah} · ${negeri}` });
        if (results.length >= 15) break;
      }
    }
    return results;
  }

  return [];
}

// Popup Daftar Kehadiran Pengunjung Awam (Auto-Detect 1-Klik ATAU Borang Dinamik Satu Malaysia)
function requestEnterVenue(venueId, forceFullForm = false) {
  ensureKpmDirectoryLoaded();
  const v = getVenue(venueId);
  if (!v) return;

  if (ui.checkedInVenues[venueId] || getPrimaryRole() !== 'AWAM') {
    ui.liveFocusedVenueId = venueId;
    ui.liveFocusedMuted = false;
    ui.liveMobileSelectedVenueId = venueId;
    renderCurrentPage();
    showToast(`Bunyi YouTube Live diaktifkan secara inline untuk ${v.nama}. Venue lain kekal senyap.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  ui.attModalVenueId = venueId;
  const vp = ui.visitorProfile;
  const hasSavedProfile = Boolean(vp && vp.nama && vp.email);

  // AUTO-DETECT PENGUNJUNG MERENTAS VENUE (localStorage Token Peranti — 1-Klik Sahkan!)
  if (hasSavedProfile && !forceFullForm) {
    renderAttendanceQuickConfirmModal(v, vp);
    return;
  }

  ui.attModalCategory = vp.kategori || 'Guru / Warga Sekolah';
  ui.attNegeriFilter = vp.negeri || '';
  renderAttendanceFullFormModal(v, vp);
}

function renderAttendanceQuickConfirmModal(v, vp) {
  const visitedCodes = Object.keys(ui.checkedInVenues)
    .map(vid => getVenue(vid)?.kod || vid);
  const isAwam = vp.kategori === 'Orang Awam / Ibu Bapa';

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div class="flex items-center gap-3">
        ${KALUMPANG_SVG(28, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">⚡ Profil Dikesan Automatik (Peranti Ini · Sedia e-Sijil)</div>
          <h3 class="font-heading font-extrabold text-base">Sahkan Kehadiran ke ${esc(v.nama)}</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
    </div>

    <div class="p-5 space-y-4">
      <p class="text-xs text-slate-600">Sistem mengesan profil kehadiran anda daripada sesi sebelum ini di peranti ini. Anda tidak perlu mengisi borang semula:</p>

      <div class="p-4 rounded-xl bg-[#F8F7F4] border-2 border-[#111318] space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="font-heading font-extrabold text-base text-[#111318]">${esc(vp.nama)}</span>
          <span class="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-[11px] font-bold">${esc(vp.kategori)}</span>
        </div>
        ${!isAwam && vp.organisasi ? `
          <div class="text-xs font-bold text-slate-800">${vp.kod_org ? `<span class="font-mono-code text-[#A16207]">${esc(vp.kod_org)}</span> · ` : ''}${esc(vp.organisasi)}</div>
        ` : ''}
        <div class="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
          ${vp.daerah ? `<span><strong>Daerah:</strong> ${esc(vp.daerah)}</span>` : ''}
          ${vp.negeri ? `<span><strong>Negeri:</strong> ${esc(vp.negeri)}</span>` : ''}
          <span class="font-mono-code"><strong>E-mel:</strong> ${esc(vp.email)}</span>
        </div>
        <div class="pt-2 border-t border-slate-200 flex flex-wrap items-center gap-1.5 text-[11px]">
          <span class="text-slate-500 font-semibold">Rekod Sesi (e-Sijil):</span>
          ${visitedCodes.map(c => `<span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono-code font-bold">✔ ${esc(c)}</span>`).join('')}
          <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code font-bold">+ ${esc(v.kod)}</span>
        </div>
      </div>

      <button onclick="quickConfirmVenueAttendance('${v.venue_id}')" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm shadow-lg transition flex items-center justify-center gap-2">
        <i data-lucide="check-circle-2" class="w-4 h-4"></i>
        <span>Sahkan Kehadiran &amp; Masuk ke ${esc(v.kod)} (1-Klik)</span>
      </button>

      <div class="flex items-center justify-between pt-1 text-xs">
        <button type="button" onclick="requestEnterVenue('${v.venue_id}', true)" class="text-[#A16207] hover:underline font-bold">Bukan saya / Kemaskini maklumat</button>
        <button type="button" onclick="closeModal()" class="text-slate-500 hover:text-slate-700 font-semibold">Batal</button>
      </div>
    </div>
  `);
}

function getOrCreateVisitorReceiptCode(email) {
  const clean = String(email || '').trim().toLowerCase();
  const existing = state.kehadiranVenue.find(k => String(k.email || '').trim().toLowerCase() === clean && k.kod_resit);
  if (existing) return existing.kod_resit;
  if (ui.visitorProfile?.kod_resit && String(ui.visitorProfile.email || '').trim().toLowerCase() === clean) {
    return ui.visitorProfile.kod_resit;
  }
  return generateSecureCode('KHD', 4);
}

function quickConfirmVenueAttendance(venueId) {
  const vp = ui.visitorProfile;
  const v = getVenue(venueId);
  if (!vp || !vp.nama || !v) return;
  const kodResit = getOrCreateVisitorReceiptCode(vp.email);
  vp.kod_resit = kodResit;
  try { localStorage.setItem('kolokium_perak_visitor', JSON.stringify(vp)); } catch (err) {}

  state.kehadiranVenue.unshift({
    id: `HDR-${String(state.kehadiranVenue.length + 1).padStart(3, '0')}`,
    kod_resit: kodResit,
    visitor_id: vp.visitor_id || 'VIS-LOCAL',
    masa: formatNowTime(),
    venue_id: venueId,
    nama: vp.nama,
    kategori: vp.kategori,
    kod_org: vp.kod_org || '',
    organisasi: vp.kategori === 'Orang Awam / Ibu Bapa' ? '' : (vp.organisasi || ''),
    daerah: vp.daerah || '—',
    negeri: vp.negeri || '—',
    email: vp.email
  });

  v.penonton = (v.penonton || 0) + 1;
  ui.checkedInVenues[venueId] = true;
  ui.liveFocusedVenueId = venueId;
  ui.liveFocusedMuted = false;
  ui.liveMobileSelectedVenueId = venueId;
  ui.currentPage = 'live';
  saveStateToStorage();

  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`✔ Kehadiran 1-klik direkodkan di ${v.nama} · Kod Resit e-Sijil anda: ${kodResit}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderAttendanceFullFormModal(v, vp) {
  const dirMeta = typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.meta : { sekolah_count: 0, ppd_count: 0, jpn_count: 0, ipg_count: 0 };
  const kat = ui.attModalCategory;

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div class="flex items-center gap-3">
        ${KALUMPANG_SVG(28, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Daftar Kehadiran Ringkas (Satu Malaysia · Sedia e-Sijil)</div>
          <h3 class="font-heading font-extrabold text-base">Masuk ke ${esc(v.nama)} (${esc(v.lokasi)})</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
    </div>

    <form onsubmit="submitVenueAttendance(event, '${v.venue_id}')" class="p-5 space-y-4">
      <!-- Baris Pintas Jika Tukar Peranti -->
      <div class="p-3 rounded-xl bg-amber-50/80 border border-amber-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-950">
        <span>Data KPM Satu Malaysia aktif: <strong>${dirMeta.sekolah_count.toLocaleString()} Sekolah</strong> · <strong>${dirMeta.ppd_count} PPD</strong> · <strong>${dirMeta.jpn_count} JPN</strong> · <strong>${dirMeta.ipg_count} IPG</strong></span>
      </div>

      <!-- 1. NAMA PENUH DAHULU -->
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">1. Nama Penuh (Untuk Cetakan e-Sijil Kehadiran) *</label>
        <input id="att-nama" required type="text" value="${esc(vp.nama || '')}" placeholder="Contoh: Cikgu Ahmad Fikri bin Salleh" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
      </div>

      <!-- 2. KATEGORI PENGUNJUNG KEDUA -->
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">2. Kategori Pengunjung *</label>
        <select id="att-kat" onchange="handleAttKatChange(this.value)" class="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#111318] text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
          ${[
            'Guru / Warga Sekolah',
            'Pegawai PPD',
            'Pegawai JPN',
            'Pensyarah / Warga IPG',
            'KPM / Bahagian / IPT / Agensi',
            'Orang Awam / Ibu Bapa'
          ].map(opt => `<option value="${opt}" ${kat === opt ? 'selected' : ''}>${opt}</option>`).join('')}
        </select>
      </div>

      <!-- 3. MEDAN DINAMIK MENGIKUT KATEGORI (TYPE-TO-FILL / SEMBUNYI BAGI ORANG AWAM) -->
      <div id="att-dynamic-fields" class="space-y-3">
        ${renderAttDynamicFieldsHtml(kat, vp)}
      </div>

      <!-- 4. E-MEL (UNTUK PENYATUAN PERANTI & E-SIJIL) -->
      <div>
        <div class="flex items-center justify-between mb-1">
          <label class="block text-xs font-bold text-slate-700">E-mel (Untuk e-Sijil &amp; Kesan Rekod Jika Tukar Peranti) *</label>
          <button type="button" onclick="lookupVisitorByEmail()" class="text-[11px] font-bold text-[#A16207] hover:underline">Cari Profil Guna E-mel</button>
        </div>
        <input id="att-email" required type="email" value="${esc(vp.email || '')}" placeholder="nama@moe-dl.edu.my atau nama@gmail.com" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
      </div>

      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5">
          <i data-lucide="check-circle-2" class="w-4 h-4"></i>
          <span>Sahkan Kehadiran &amp; Masuk Venue</span>
        </button>
      </div>
    </form>
  `);
}

function renderAttDynamicFieldsHtml(kat, vp = {}) {
  const negeriList = typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.negeri : ['PERAK'];
  const jpnList = typeof KPM_DIRECTORY !== 'undefined' ? KPM_DIRECTORY.jpn : [];
  const selectedNegeri = vp.negeri || '';
  const selectedDaerah = vp.daerah || '';
  const daerahOptions = getDaerahListByNegeri(selectedNegeri);

  // ORANG AWAM / IBU BAPA -> TIADA MEDAN SEKOLAH / ORGANISASI / AGENSI!
  if (kat === 'Orang Awam / Ibu Bapa') {
    return `
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
        ✔ Kategori <strong>Orang Awam / Ibu Bapa</strong> dipilih — tiada maklumat sekolah atau agensi diperlukan.
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Negeri *</label>
          <select id="att-negeri" required onchange="handleAttNegeriChange(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white">
            <option value="">-- Pilih Negeri --</option>
            ${negeriList.map(n => `<option value="${esc(n)}" ${selectedNegeri === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Daerah</label>
          <select id="att-daerah" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white">
            <option value="">-- Pilih Daerah (Pilihan) --</option>
            ${daerahOptions.map(d => `<option value="${esc(d)}" ${selectedDaerah === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
          </select>
        </div>
      </div>`;
  }

  // PEGAWAI JPN -> TERUS PILIH JPN APA -> AUTO-ISI NEGERI!
  if (kat === 'Pegawai JPN') {
    return `
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Pilih Jabatan Pendidikan Negeri (JPN / JPWP) *</label>
        <select id="att-jpn-select" required onchange="handleAttJpnSelect(this.value)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-amber-400">
          <option value="">-- Pilih JPN / JPWP Satu Malaysia --</option>
          ${jpnList.map(j => {
            const n = negeriList[j[0]];
            return `<option value="${esc(j[1])}|${esc(j[2])}|${esc(n)}" ${vp.organisasi === j[2] ? 'selected' : ''}>${esc(j[1])} — ${esc(j[2])}</option>`;
          }).join('')}
        </select>
      </div>
      <input type="hidden" id="att-kod-org" value="${esc(vp.kod_org || '')}" />
      <input type="hidden" id="att-org-input" value="${esc(vp.organisasi || '')}" />
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Negeri (Auto-Isi) *</label>
          <input id="att-negeri" required readonly type="text" value="${esc(selectedNegeri)}" placeholder="Dipilih automatik dari JPN" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-[#F8F7F4] text-xs font-bold text-[#111318]" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Bahagian / Sektor (Pilihan)</label>
          <input id="att-daerah" type="text" value="${esc(selectedDaerah)}" placeholder="Cth: SSTP / Sektor Pembelajaran" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>`;
  }

  // GURU/SEKOLAH, PEGAWAI PPD, ATAU PENSYARAH IPG -> TYPE-TO-FILL AUTO-SUGGEST!
  if (kat === 'Guru / Warga Sekolah' || kat === 'Pegawai PPD' || kat === 'Pensyarah / Warga IPG') {
    const labelMap = {
      'Guru / Warga Sekolah': { title: 'Cari Sekolah (Type-to-Fill · 10,259 Sekolah)', ph: 'Taip nama atau kod sekolah (cth: SK Seri Iskandar, Sam Tet, ABA8201)...' },
      'Pegawai PPD': { title: 'Cari PPD (Type-to-Fill · 146 PPD Satu Malaysia)', ph: 'Taip nama PPD / daerah (cth: Perak Tengah, Kinta, Petaling, Batu Pahat)...' },
      'Pensyarah / Warga IPG': { title: 'Cari Kampus IPG (Type-to-Fill · 26 Kampus IPG)', ph: 'Taip nama kampus IPG (cth: Ipoh, Darulaman, Bahasa Melayu)...' }
    };
    const meta = labelMap[kat];
    return `
      <div class="space-y-2.5 p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <label class="text-xs font-bold text-[#111318]">${meta.title} *</label>
          <select id="att-negeri-filter" onchange="ui.attNegeriFilter=this.value; handleAttTypeSearch(document.getElementById('att-org-input').value);" class="px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold text-slate-700">
            <option value="">Tapis: Semua 16 Negeri</option>
            ${negeriList.map(n => `<option value="${esc(n)}" ${ui.attNegeriFilter === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
          </select>
        </div>

        <div class="relative">
          <input id="att-org-input" required autocomplete="off" type="text" value="${esc(vp.organisasi || '')}"
            onfocus="handleAttTypeSearch(this.value)"
            oninput="handleAttTypeSearch(this.value)"
            onblur="setTimeout(()=>{const b=document.getElementById('att-suggest-box');if(b)b.classList.add('hidden');},180)"
            placeholder="${meta.ph}"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-[#111318]" />
          <input type="hidden" id="att-kod-org" value="${esc(vp.kod_org || '')}" />
          <div id="att-suggest-box" class="hidden absolute left-0 right-0 top-full mt-1 z-50 bg-white rounded-xl border-2 border-[#111318] shadow-2xl max-h-56 overflow-y-auto divide-y divide-slate-100"></div>
        </div>

        <div id="att-selected-pill" class="${vp.organisasi && vp.negeri ? '' : 'hidden'} text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg">
          ✔ Dipilih: ${esc(vp.kod_org ? vp.kod_org + ' · ' : '')}${esc(vp.organisasi || '')} (${esc(vp.daerah || '')}, ${esc(vp.negeri || '')})
        </div>

        <div class="grid sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Negeri (Auto-Isi) *</label>
            <select id="att-negeri" required onchange="handleAttNegeriChange(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
              <option value="">-- Auto-isi selepas pilih --</option>
              ${negeriList.map(n => `<option value="${esc(n)}" ${selectedNegeri === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">Daerah / PPD (Auto-Isi) *</label>
            <input id="att-daerah" required type="text" value="${esc(selectedDaerah)}" placeholder="Auto-isi selepas pilih" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white" />
          </div>
        </div>
      </div>`;
  }

  // KPM / BAHAGIAN / IPT / AGENSI LAIN
  return `
    <div>
      <label class="block text-xs font-bold text-slate-700 mb-1">Nama Bahagian KPM / Universiti / Agensi *</label>
      <input id="att-org-input" required type="text" value="${esc(vp.organisasi || '')}" placeholder="Contoh: BSTP KPM / UPSI / USM / Agensi Kerajaan" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
      <input type="hidden" id="att-kod-org" value="AGENSI" />
    </div>
    <div class="grid sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Negeri *</label>
        <select id="att-negeri" required onchange="handleAttNegeriChange(this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
          <option value="">-- Pilih Negeri --</option>
          ${negeriList.map(n => `<option value="${esc(n)}" ${selectedNegeri === n ? 'selected' : ''}>${esc(n)}</option>`).join('')}
        </select>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Daerah *</label>
        <select id="att-daerah" required class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
          <option value="">-- Pilih Daerah --</option>
          ${daerahOptions.map(d => `<option value="${esc(d)}" ${selectedDaerah === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
        </select>
      </div>
    </div>`;
}

function handleAttKatChange(newKat) {
  ui.attModalCategory = newKat;
  const box = document.getElementById('att-dynamic-fields');
  if (box) {
    box.innerHTML = renderAttDynamicFieldsHtml(newKat, { negeri: ui.attNegeriFilter });
  }
}

function handleAttJpnSelect(val) {
  if (!val) return;
  const [kod, nama, negeri] = val.split('|');
  const kEl = document.getElementById('att-kod-org');
  const oEl = document.getElementById('att-org-input');
  const nEl = document.getElementById('att-negeri');
  if (kEl) kEl.value = kod || '';
  if (oEl) oEl.value = nama || '';
  if (nEl) nEl.value = negeri || '';
}

function handleAttNegeriChange(negeriVal) {
  const daerahEl = document.getElementById('att-daerah');
  if (daerahEl && daerahEl.tagName === 'SELECT') {
    const list = getDaerahListByNegeri(negeriVal);
    daerahEl.innerHTML = `<option value="">-- Pilih Daerah --</option>` +
      list.map(d => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
  }
}

function handleAttTypeSearch(query) {
  const box = document.getElementById('att-suggest-box');
  if (!box) return;
  const kat = ui.attModalCategory;
  const nf = document.getElementById('att-negeri-filter')?.value || '';
  const hits = searchKpmDirectory(kat, query, nf);

  if (!hits.length) {
    if (kat === 'Guru / Warga Sekolah' && (query || '').trim().length < 2) {
      box.innerHTML = `<div class="p-3 text-xs text-slate-500">Taip sekurang-kurangnya 2 aksara nama atau kod sekolah (cth: <strong>SK Seri Iskandar</strong>, <strong>SMK Anderson</strong>, <strong>ABA8201</strong>)...</div>`;
      box.classList.remove('hidden');
    } else if ((query || '').trim().length >= 2) {
      box.innerHTML = `<div class="p-3 text-xs text-slate-500">Tiada padanan ditemui untuk "<strong>${esc(query)}</strong>". Cuba kata kunci lebih ringkas atau tukar tapisan Negeri.</div>`;
      box.classList.remove('hidden');
    } else {
      box.classList.add('hidden');
    }
    return;
  }

  window._attLastHits = hits;
  box.innerHTML = hits.map((h, i) => `
    <button type="button" onmousedown="selectKpmSuggestion(${i})" class="w-full text-left px-3.5 py-2.5 hover:bg-amber-50 transition flex flex-col gap-0.5">
      <span class="font-heading font-bold text-xs text-[#111318]">${esc(h.nama)}</span>
      <span class="text-[11px] font-mono-code text-[#A16207]">${esc(h.sub)}</span>
    </button>
  `).join('');
  box.classList.remove('hidden');
}

function selectKpmSuggestion(idx) {
  const h = (window._attLastHits || [])[idx];
  if (!h) return;
  const orgEl = document.getElementById('att-org-input');
  const kodEl = document.getElementById('att-kod-org');
  const negEl = document.getElementById('att-negeri');
  const daeEl = document.getElementById('att-daerah');
  const pill = document.getElementById('att-selected-pill');
  const box = document.getElementById('att-suggest-box');

  if (orgEl) orgEl.value = h.nama;
  if (kodEl) kodEl.value = h.kod;
  if (negEl) negEl.value = h.negeri;
  if (daeEl) daeEl.value = h.daerah;
  if (pill) {
    pill.textContent = `✔ Dipilih: ${h.kod ? h.kod + ' · ' : ''}${h.nama} (${h.daerah}, ${h.negeri})`;
    pill.classList.remove('hidden');
  }
  if (box) box.classList.add('hidden');
}

function lookupVisitorByEmail() {
  const email = (document.getElementById('att-email')?.value || '').trim().toLowerCase();
  if (!email) {
    showToast('Sila taip e-mel anda dahulu untuk mencari profil sedia ada.', 'warn');
    return;
  }
  const found = state.kehadiranVenue.find(k => k.email && k.email.toLowerCase() === email);
  if (!found) {
    showToast(`Tiada rekod kehadiran terdahulu bagi e-mel ${email}. Sila isi borang ringkas di atas.`, 'warn');
    return;
  }
  ui.visitorProfile = {
    visitor_id: found.visitor_id || 'VIS-FOUND',
    nama: found.nama,
    kategori: found.kategori,
    kod_org: found.kod_org || '',
    organisasi: found.organisasi || '',
    daerah: found.daerah || '',
    negeri: found.negeri || '',
    email: found.email
  };
  ui.attModalCategory = found.kategori;
  renderAttendanceFullFormModal(getVenue(ui.attModalVenueId), ui.visitorProfile);
  showToast(`Profil ${found.nama} ditemui dan diisi automatik!`);
}

function submitVenueAttendance(e, venueId) {
  e.preventDefault();
  const nama = document.getElementById('att-nama').value.trim();
  const kategori = document.getElementById('att-kat').value;
  const email = document.getElementById('att-email').value.trim();
  const isAwam = kategori === 'Orang Awam / Ibu Bapa';
  const organisasi = isAwam ? '' : (document.getElementById('att-org-input')?.value || '').trim();
  const kod_org = isAwam ? '' : (document.getElementById('att-kod-org')?.value || '').trim();
  const negeri = (document.getElementById('att-negeri')?.value || '').trim();
  const daerah = (document.getElementById('att-daerah')?.value || '').trim();

  const visitorId = ui.visitorProfile.visitor_id || ('VIS-' + String(Date.now()).slice(-5));
  const kodResit = getOrCreateVisitorReceiptCode(email);
  ui.visitorProfile = { visitor_id: visitorId, kod_resit: kodResit, nama, kategori, kod_org, organisasi, daerah, negeri, email };
  try { localStorage.setItem('kolokium_perak_visitor', JSON.stringify(ui.visitorProfile)); } catch (err) {}

  const attEntry = {
    id: `HDR-${String(state.kehadiranVenue.length + 1).padStart(3, '0')}`,
    kod_resit: kodResit,
    visitor_id: visitorId,
    masa: formatNowTime(),
    venue_id: venueId,
    nama,
    kategori,
    kod_org,
    organisasi,
    daerah: daerah || '—',
    negeri: negeri || '—',
    email
  };
  state.kehadiranVenue.unshift(attEntry);

  const v = getVenue(venueId);
  if (v) v.penonton = (v.penonton || 0) + 1;

  ui.checkedInVenues[venueId] = true;
  ui.liveFocusedVenueId = venueId;
  ui.liveFocusedMuted = false;
  ui.liveMobileSelectedVenueId = venueId;
  ui.currentPage = 'live';
  saveStateToStorage();
  notifyEmailVisitorFirstCheckin(attEntry, v);

  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`✔ Kehadiran direkodkan! Simpan Kod Resit e-Sijil anda: ${kodResit} (masuk venue lain selepas ini 1-klik).`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function copyShareLink(page) {
  const base = `${window.location.origin}${window.location.pathname}`;
  const shareUrl = page === 'live' ? `${base}?venue=${encodeURIComponent(ui.liveFocusedVenueId || 'V6')}` : `${base}`;
  if (navigator.clipboard) navigator.clipboard.writeText(shareUrl).catch(() => {});
  showToast(`🔗 Pautan kongsi awam disalin: ${shareUrl}`);
}

// ==========================================================================
// MODUL 4A: LIVE DASHBOARD AWAM (DENGAN FOTO PEMBENTANG & ATURCARA SEMASA)
// ==========================================================================
function renderLiveDashboard() {
  const v6 = state.venues.find(v => v.isDewanBesar) || state.venues[0];
  const otherVenues = state.venues.filter(v => v.venue_id !== v6?.venue_id);

  return `
  <div class="space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Papan Maklumat Masa Nyata · Berasingan daripada Live Kolokium</span>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318]">Live Dashboard Pembentangan &amp; Aturcara Venue</h2>
        <p class="text-sm text-slate-600 mt-1">Paparan foto pembentang, nama peserta, tajuk Kajian Tindakan/Inovasi, butiran ringkas, serta aturcara semasa setiap venue.</p>
      </div>
      ${hasRole('SUPER_ADMIN', 'OPERATOR_LED') ? `
      <button onclick="openLedMode()" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow-lg flex items-center gap-2 transition self-start md:self-auto">
        <i data-lucide="monitor" class="w-4 h-4"></i>
        <span>Lancar Mod LED Dewan Besar</span>
      </button>` : ''}
    </div>

    ${renderDashboardVenueCard(v6, true)}

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      ${otherVenues.map(v => renderDashboardVenueCard(v, false)).join('')}
    </div>
  </div>`;
}

function getStatusPillHtml(status) {
  const map = {
    MEMBENTANG: 'bg-red-100 text-red-700 border-red-200',
    SOAL_JAWAB: 'bg-amber-100 text-amber-900 border-amber-300',
    REHAT: 'bg-slate-200 text-slate-700 border-slate-300',
    TAMAT: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  };
  const label = {
    MEMBENTANG: '<span class="live-dot mr-1"></span> SEDANG MEMBENTANG',
    SOAL_JAWAB: '💬 SESI SOAL JAWAB',
    REHAT: '⏸ REHAT SEMENTARA',
    TAMAT: '✔ SESI TAMAT'
  };
  return `<span class="inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap ${map[status] || map.REHAT}">${label[status] || status}</span>`;
}

function renderDashboardVenueCard(v, isHero) {
  if (!v) return '';
  const p = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
  const pNext = v.peserta_seterusnya_id ? getPeserta(v.peserta_seterusnya_id) : null;
  const currentAgenda = (v.aturcara || []).find(a => a.status === 'SEMASA');

  if (isHero) {
    return `
      <div class="academic-card overflow-hidden border-2 border-[#111318]">
        <div class="perak-tristripe"></div>
        <div class="p-5 sm:p-6 bg-gradient-to-r from-[#111318] via-[#171A23] to-[#111318] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative overflow-hidden">
          <div class="absolute right-6 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">${KALUMPANG_SVG(150, '#FACC15')}</div>
          <div class="flex items-start gap-4 relative z-10 max-w-3xl">
            ${p ? getAvatarHtml(p, 'w-16 h-16 sm:w-20 sm:h-20') : ''}
            <div class="space-y-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400 text-[#111318] font-extrabold text-xs">
                  ${KALUMPANG_SVG(14, '#111318')} ★ ${esc(v.kod)} · ${esc(v.lokasi.toUpperCase())} · ${esc(v.kategori_nama.toUpperCase())}
                </span>
                ${getStatusPillHtml(v.status_pembentangan)}
                ${renderStageTimerBadgeHtml(v.venue_id, true)}
              </div>
              <h3 class="font-heading font-extrabold text-xl sm:text-2xl text-white leading-snug">
                ${p ? esc(p.tajuk) : 'Tiada Pembentangan Aktif (Sesi Rehat)'}
              </h3>
              <p class="text-sm text-amber-200/95 font-medium">
                ${p ? `${esc(p.nama_ketua)} · ${esc(p.organisasi)}` : 'Sila nantikan pembentang seterusnya di Dewan Besar.'}
              </p>
              ${p ? `<p class="text-xs text-slate-300 leading-relaxed max-w-2xl"><strong>Butiran:</strong> ${esc(p.butiran_led)}</p>` : ''}
              ${currentAgenda ? `<div class="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-lg bg-white/10 border border-white/15 text-amber-200"><span>📋 Aturcara Semasa (${esc(currentAgenda.masa)}):</span> <strong>${esc(currentAgenda.perkara)}</strong></div>` : ''}
            </div>
          </div>
          <div class="relative z-10 space-y-2.5 shrink-0 lg:w-72">
            <div class="p-3 rounded-xl bg-white/5 border border-white/15 text-xs">
              <div class="text-[10px] uppercase font-bold text-amber-300">Seterusnya di Dewan Besar:</div>
              <div class="font-bold text-white mt-0.5">${pNext ? esc(pNext.nama_ketua) : 'Tamat Sesi'}</div>
              <div class="text-slate-300 text-[11px] line-clamp-1">${pNext ? esc(pNext.tajuk) : ''}</div>
            </div>
            <button onclick="requestEnterVenue('${v.venue_id}')" class="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs transition">
              ▶ Masuk YouTube Live Venue 6
            </button>
          </div>
        </div>
      </div>`;
  }

  return `
    <div class="academic-card overflow-hidden flex flex-col justify-between">
      <div class="p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between gap-2">
          <div>
            <span class="font-mono-code text-[11px] font-extrabold text-[#A16207]">${esc(v.kod)} · ${esc(v.lokasi)}</span>
            <div class="text-[11px] text-slate-500 font-semibold">${esc(v.kategori_nama)}</div>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-1.5">
            ${renderStageTimerBadgeHtml(v.venue_id, false)}
            ${getStatusPillHtml(v.status_pembentangan)}
          </div>
        </div>
        <div class="flex items-start gap-3 pt-1">
          ${p ? getAvatarHtml(p, 'w-12 h-12') : ''}
          <div class="min-w-0">
            <h4 class="font-heading font-bold text-sm text-[#111318] leading-snug">
              ${p ? esc(p.tajuk) : 'Sesi Rehat / Persediaan Seterusnya'}
            </h4>
            ${p ? `
              <div class="text-xs font-semibold text-slate-700 mt-1">${esc(p.nama_ketua)}</div>
              <div class="text-[11px] text-slate-500">${esc(p.organisasi)}</div>
            ` : ''}
          </div>
        </div>
        ${p ? `<p class="text-xs text-slate-600 p-2.5 rounded-lg bg-[#F8F7F4] border border-[#ECE9E0] leading-relaxed">${esc(p.butiran_led)}</p>` : ''}
        ${currentAgenda ? `<div class="text-[11px] px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-950"><strong>📋 ${esc(currentAgenda.masa)}:</strong> ${esc(currentAgenda.perkara)}</div>` : ''}
      </div>
      <div class="px-4 py-3 bg-[#F8F7F4] border-t border-[#E5E2DA] flex items-center justify-between gap-2 text-[11px]">
        <div class="truncate text-slate-700">
          <span class="font-bold text-[#111318]">Seterusnya:</span> ${pNext ? esc(pNext.nama_ketua) : 'Tamat'}
        </div>
        <button onclick="requestEnterVenue('${v.venue_id}')" class="font-bold text-[#A16207] hover:underline shrink-0">Masuk Live →</button>
      </div>
    </div>`;
}

// ==========================================================================
// MODUL 4B: RUANG KHAS URUSETIA VENUE (YOUTUBE UNLISTED · ATURCARA · PEMBENTANG + GAMBAR · KEHADIRAN)
// ==========================================================================
function renderUrusetiaWorkspace() {
  if (!hasRole('URUSETIA_VENUE', 'SUPER_ADMIN')) {
    return renderSsoGate(
      'Ruang Pengurusan Urusetia Venue',
      'Sila log masuk Google SSO sebagai Urusetia Venue untuk mengurus pautan YouTube Live, aturcara, pembentang dan gambar pembentang.',
      ['urusetia_v6', 'urusetia_v1']
    );
  }

  const user = getSsoUser();
  const allowedVenues = hasRole('SUPER_ADMIN')
    ? state.venues
    : state.venues.filter(item => (user.assignedVenues || []).includes(item.venue_id));

  if (!allowedVenues.length) {
    return `<div class="academic-card p-6 text-sm text-amber-900 bg-amber-50 border border-amber-300">Akaun anda belum diagihkan ke mana-mana venue. Sila hubungi Super Admin.</div>`;
  }
  if (!allowedVenues.some(item => item.venue_id === ui.urusetiaSelectedVenueId)) {
    ui.urusetiaSelectedVenueId = allowedVenues[0].venue_id;
  }

  const v = getVenue(ui.urusetiaSelectedVenueId) || allowedVenues[0];
  const venuePeserta = state.peserta.filter(p => p.venue_awal_id === v.venue_id);
  const venueKehadiran = state.kehadiranVenue.filter(k => k.venue_id === v.venue_id);
  const allFinalis = state.peserta.filter(p => isPesertaFinalist(p));
  const venueFinalisHadir = allFinalis.filter(p => p.hadir_akhir && (p.venue_akhir_id || 'V6') === v.venue_id);
  const venueFinalisBelum = allFinalis
    .filter(p => !p.hadir_akhir)
    .sort((a, b) => (b.lapor_diri_akhir ? 1 : 0) - (a.lapor_diri_akhir ? 1 : 0));
  const pendingFinalisKats = state.kategori.filter(k =>
    state.peserta.some(p => p.kategori_id === k.kategori_id) && !isKategoriFinalisConfirmed(k.kategori_id)
  );
  const venueFinalCode = v.kod_finalis_hari_ini || `FIN-${v.venue_id}-27`;

  return `
  <div class="space-y-6 view-enter">
    <!-- Header Fokus Urusetia Venue -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Ruang Khas Urusetia Venue · Fokus Tugas Sahaja</span>
          <span class="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-bold">${esc(v.kod)} · ${esc(v.lokasi)}</span>
        </div>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-1">Pengurusan ${esc(v.nama)}</h2>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openRoleCertModal('URUSETIA', '${user.id}')" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1.5">
          <span>🎓</span>
          <span>e-Sijil Penghargaan Urusetia</span>
        </button>
        ${allowedVenues.length > 1 ? `
          <div class="flex items-center gap-2">
            <label for="urusetia-venue-switcher" class="text-xs font-bold text-slate-600">Tukar Venue:</label>
            <select id="urusetia-venue-switcher" onchange="ui.urusetiaSelectedVenueId=this.value; ui.editingPesertaId=null; renderCurrentPage();" class="px-3.5 py-2 rounded-xl border border-slate-300 font-bold text-xs bg-white">
              ${allowedVenues.map(item => `<option value="${item.venue_id}" ${item.venue_id === v.venue_id ? 'selected' : ''}>${esc(item.nama)} (${esc(item.lokasi)})</option>`).join('')}
            </select>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- BAR KAWALAN PENTAS BERSEPADU & PEMASA PENTAS (PAKEJ C · KEKAL DI ATAS SEMUA TAB) -->
    ${renderUrusetiaUnifiedStageBar(v, venueFinalisBelum.length)}

    <!-- 5 Sub-Tab Khusus Urusetia Venue -->
    <div class="flex flex-wrap gap-2">
      ${[
        { id: 'live', label: '1. YouTube Live & Status LED', icon: 'video' },
        { id: 'aturcara', label: `2. Aturcara Semasa (${(v.aturcara || []).length})`, icon: 'list-checks' },
        { id: 'pembentang', label: `3. Pembentang & Gambar (${venuePeserta.length})`, icon: 'users' },
        { id: 'finalis', label: `★ 4. Finalis Hadir (${venueFinalisHadir.length}/${allFinalis.length})`, icon: 'badge-check' },
        { id: 'kehadiran', label: `5. Kehadiran Pengunjung (${venueKehadiran.length})`, icon: 'clipboard-check' }
      ].map(t => `
        <button onclick="ui.urusetiaTab='${t.id}'; renderCurrentPage();" class="px-4 py-2.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 ${ui.urusetiaTab === t.id ? 'bg-[#111318] text-amber-300 border-[#111318] shadow' : 'bg-white text-slate-700 border-[#E5E2DA] hover:border-amber-400'}">
          <i data-lucide="${t.icon}" class="w-4 h-4"></i>
          <span>${t.label}</span>
        </button>
      `).join('')}
    </div>

    ${ui.urusetiaTab === 'live' ? `
      <div class="grid lg:grid-cols-12 gap-6">
        <!-- Pautan YouTube Live (Unlisted) -->
        <div class="lg:col-span-6 academic-card p-5 space-y-4">
          <div>
            <span class="text-[11px] font-bold uppercase text-[#A16207]">Siaran Langsung Venue · YouTube Live Unlisted</span>
            <h3 class="font-heading font-bold text-base text-[#111318]">Pautan YouTube Live (Unlisted)</h3>
            <p class="text-xs text-slate-500 mt-0.5">Tampal pautan YouTube Live Unlisted venue anda di sini. Ia akan terus disiarkan ke modul Live Kolokium.</p>
          </div>
          <form onsubmit="saveVenueYoutubeLink(event, '${v.venue_id}')" class="space-y-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">URL / ID YouTube Live (Unlisted) *</label>
              <input id="yt-url-input" required type="text" value="${esc(v.youtube_live_url || '')}" placeholder="https://youtube.com/live/xxxxxxxxxxx" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono-code text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
              <div class="text-[11px] text-slate-500 mt-1">ID Video Aktif: <code class="font-mono-code font-bold text-[#111318]">${esc(v.youtube_live_id || 'Tiada')}</code></div>
            </div>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
              Simpan Pautan YouTube Live
            </button>
          </form>
        </div>

        <!-- Kawalan 1-Klik Status LED -->
        <div class="lg:col-span-6 academic-card p-5 space-y-4">
          <div class="p-4 rounded-xl bg-[#111318] text-white space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono-code text-xs text-amber-300 font-bold">PAPARAN LED SEMASA · ${esc(v.kod)}</span>
              ${getStatusPillHtml(v.status_pembentangan)}
            </div>
            <div class="flex items-center gap-3 pt-1">
              ${v.peserta_semasa_id ? getAvatarHtml(getPeserta(v.peserta_semasa_id), 'w-12 h-12') : ''}
              <div class="min-w-0">
                <div class="font-heading font-bold text-sm leading-snug">${v.peserta_semasa_id ? esc(getPeserta(v.peserta_semasa_id)?.tajuk) : 'Tiada pembentang aktif (Rehat)'}</div>
                <div class="text-xs text-amber-200 mt-0.5">${v.peserta_semasa_id ? esc(getPeserta(v.peserta_semasa_id)?.nama_ketua) : ''}</div>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <button onclick="updateVenueStatus('${v.venue_id}', 'LIVE', 'MEMBENTANG')" class="py-3 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow transition">▶ Mula Bentang</button>
            <button onclick="updateVenueStatus('${v.venue_id}', 'LIVE', 'SOAL_JAWAB')" class="py-3 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs shadow transition">💬 Sesi Q&amp;A</button>
            <button onclick="updateVenueStatus('${v.venue_id}', 'REHAT', 'REHAT')" class="py-3 px-3 rounded-xl bg-slate-700 hover:bg-slate-800 text-white font-bold text-xs transition">⏸ Rehat</button>
            <button onclick="advanceNextPresenter('${v.venue_id}')" class="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition">✅ Selesai → Seterusnya</button>
          </div>
        </div>
      </div>
    ` : ''}

    ${ui.urusetiaTab === 'aturcara' ? `
      <div class="grid lg:grid-cols-12 gap-6">
        <form onsubmit="addVenueAgenda(event, '${v.venue_id}')" class="lg:col-span-4 academic-card p-5 space-y-3 h-fit">
          <h3 class="font-heading font-bold text-base text-[#111318]">Tambah Item Aturcara</h3>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Masa *</label>
            <input id="ag-masa" required type="text" placeholder="Contoh: 11:15 AM" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-code" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Perkara / Aktiviti *</label>
            <input id="ag-perkara" required type="text" placeholder="Contoh: Sesi Pembentangan Kumpulan 3" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
          </div>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">+ Tambah ke Aturcara Venue</button>
        </form>

        <div class="lg:col-span-8 academic-card p-5 space-y-3">
          <h3 class="font-heading font-bold text-base text-[#111318]">Aturcara Semasa — ${esc(v.nama)}</h3>
          <p class="text-xs text-slate-500">Tandakan status setiap slot. Item berstatus <strong>SEMASA</strong> akan terus dipaparkan kepada pengunjung di Live Dashboard &amp; Live Kolokium.</p>
          <div class="space-y-2">
            ${(v.aturcara || []).map((a, idx) => `
              <div class="p-3.5 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${a.status === 'SEMASA' ? 'border-[#111318] bg-amber-50' : 'border-slate-200 bg-white'}">
                <div>
                  <span class="font-mono-code text-xs font-extrabold text-[#A16207]">${esc(a.masa)}</span>
                  <div class="font-heading font-bold text-sm text-[#111318]">${esc(a.perkara)}</div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button onclick="setAgendaStatus('${v.venue_id}', ${idx}, 'SEMASA')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${a.status === 'SEMASA' ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'}">● Semasa</button>
                  <button onclick="setAgendaStatus('${v.venue_id}', ${idx}, 'SELESAI')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${a.status === 'SELESAI' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'}">✔ Selesai</button>
                  <button onclick="setAgendaStatus('${v.venue_id}', ${idx}, 'AKAN_DATANG')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${a.status === 'AKAN_DATANG' ? 'bg-[#111318] text-amber-300' : 'bg-slate-100 text-slate-700'}">⏳ Akan Datang</button>
                  <button onclick="deleteAgendaItem('${v.venue_id}', ${idx})" class="px-2 py-1 rounded-lg bg-red-50 text-red-700 text-[11px] font-bold">✕</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    ` : ''}

    ${ui.urusetiaTab === 'pembentang' ? `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-heading font-bold text-base text-[#111318]">Senarai Pembentang &amp; Kemaskini Gambar Pembentang</h3>
            <p class="text-xs text-slate-500">Muat naik gambar sebenar pembentang atau sunting tajuk/giliran — perubahan terus kelihatan di Live Dashboard &amp; Mod LED Dewan Besar.</p>
          </div>
          <button onclick="openAddPresenterModal('${v.venue_id}')" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs">+ Tambah Pembentang di Venue Ini</button>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          ${venuePeserta.map((p, idx) => {
            const isCurrent = v.peserta_semasa_id === p.peserta_id;
            return `
              <div class="academic-card p-4 space-y-3 ${isCurrent ? 'border-2 border-[#111318] bg-amber-50/50' : ''}">
                <div class="flex items-start gap-3.5">
                  ${getAvatarHtml(p, 'w-16 h-16')}
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center justify-between gap-2">
                      <span class="font-mono-code text-xs font-bold text-[#A16207]">Giliran #${idx + 1} · ${esc(p.peserta_id)}</span>
                      ${isCurrent ? '<span class="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold">● AKTIF DI LED</span>' : ''}
                    </div>
                    <h4 class="font-heading font-bold text-sm text-[#111318] leading-snug mt-0.5">${esc(p.tajuk)}</h4>
                    <div class="text-xs font-semibold text-slate-700 mt-1">${esc(p.nama_ketua)}${getTeamMembersNormalized(p).length ? ` <span class="text-slate-500 font-normal">+ ${esc(getTeamMembersNormalized(p).map(m => m.nama).join(', '))}</span>` : ''}</div>
                    <div class="text-[11px] text-slate-500">${esc(p.organisasi)} · ${esc(p.masa_slot || '')}</div>
                  </div>
                </div>

                ${getTeamMembersNormalized(p).length ? `
                  <div class="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    ${getTeamMembersNormalized(p).map((m, mIdx) => `
                      <label class="cursor-pointer inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8F7F4] hover:bg-amber-50 border border-slate-200 text-[10px] font-bold text-slate-700">
                        ${getSingleMemberAvatarHtml(m.nama, m.gambar_url, 'w-5 h-5', 'border border-amber-400')}
                        <span>📷 ${esc(m.nama)}</span>
                        <input type="file" accept="image/*" onchange="handleUploadMemberPhoto(event, '${p.peserta_id}', ${mIdx})" class="hidden" />
                      </label>
                    `).join('')}
                  </div>
                ` : ''}

                <div class="pt-3 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                  <label class="cursor-pointer px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:border-[#111318] text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <i data-lucide="camera" class="w-3.5 h-3.5 text-[#A16207]"></i>
                    <span>Gambar Ketua</span>
                    <input type="file" accept="image/*" onchange="handleUploadPresenterPhoto(event, '${p.peserta_id}')" class="hidden" />
                  </label>
                  <div class="flex gap-1.5">
                    <button onclick="openEditPresenterModal('${p.peserta_id}')" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold">Sunting Info</button>
                    <button onclick="setVenuePresenter('${v.venue_id}', '${p.peserta_id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold ${isCurrent ? 'bg-slate-300 text-slate-600' : 'bg-[#111318] text-amber-300 hover:bg-neutral-800'}">
                      ${isCurrent ? 'Aktif di LED' : 'Papar di LED'}
                    </button>
                  </div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}

    ${ui.urusetiaTab === 'finalis' ? `
      <div class="space-y-5">
        ${pendingFinalisKats.length ? `
          <div class="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-300 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span>⏳ <strong>Kategori Masih Belum Mendapat Keputusan Finalis (Menunggu Ketua Juri):</strong> ${pendingFinalisKats.map(k => `<span class="font-bold underline">${esc(k.nama)}</span>`).join(', ')}. Senarai finalis kategori tersebut hanya muncul di sini selepas disahkan Ketua Juri.</span>
          </div>
        ` : ''}

        <!-- Bar Kod Hari Kejadian + Pengesahan Kaunter Pantas -->
        <div class="kalumpang-pattern-dark text-white rounded-2xl p-5 border border-amber-400/40 grid lg:grid-cols-12 gap-5 items-center">
          <div class="lg:col-span-6 space-y-1.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Kod Kehadiran Finalis Hari Kejadian (${esc(state.edisiAktif.tarikh_hari_akhir || '13 Ogos 2027')})</div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="font-mono-code text-2xl sm:text-3xl font-extrabold text-amber-300 bg-white/10 border border-amber-400/45 px-4 py-1.5 rounded-xl tracking-widest">${esc(venueFinalCode)}</span>
              <div class="flex gap-1.5">
                <button type="button" onclick="if(navigator.clipboard)navigator.clipboard.writeText('${escJsAttr(venueFinalCode)}').catch(()=>{}); showToast('Kod ${escJsAttr(venueFinalCode)} disalin!');" class="px-3 py-1.5 rounded-lg bg-amber-400 text-[#111318] text-xs font-extrabold">Salin Kod</button>
                <button type="button" onclick="regenerateVenueFinalistCode('${v.venue_id}')" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold">Jana Baharu</button>
              </div>
            </div>
            <p class="text-xs text-slate-300">Penjurian Pusingan Akhir pada ruangan <strong>Juri Finalis</strong> hanya akan terbuka sebaik anda mengesahkan kehadiran finalis di bawah.</p>
          </div>
          <form onsubmit="handleCounterFinalistCodeSubmit(event, '${v.venue_id}')" class="lg:col-span-6 bg-white/5 border border-white/15 rounded-xl p-4 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold text-amber-300">Sahkan Terus di Kaunter Urusetia (Taip ID atau Imbas QR):</div>
              <button type="button" onclick="openUrusetiaQrScannerModal('${v.venue_id}')" class="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] text-[11px] font-extrabold flex items-center gap-1 shadow">
                <span>📷</span>
                <span>Imbas QR Finalis</span>
              </button>
            </div>
            <div class="flex gap-2">
              <input id="urusetia-fin-id" required type="text" placeholder="Contoh: ${esc(venueFinalisBelum[0]?.peserta_id || 'KOL27-IN-002')}" class="flex-1 px-3 py-2 rounded-lg bg-[#111318] border border-white/25 text-white font-mono-code text-xs uppercase focus:outline-none focus:border-amber-400" />
              <button type="submit" class="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#111318] font-extrabold text-xs whitespace-nowrap">✔ Sahkan Hadir</button>
            </div>
          </form>
        </div>

        <div class="grid lg:grid-cols-12 gap-6">
          <!-- Senarai Finalis DISAHKAN HADIR (Sedia Panggil Bentang & Dibuka Kepada Juri Finalis) -->
          <div class="lg:col-span-7 academic-card overflow-hidden">
            <div class="px-5 py-3.5 bg-[#111318] text-white flex items-center justify-between gap-2">
              <div>
                <h3 class="font-heading font-bold text-sm">★ Finalis Disahkan Hadir di ${esc(v.kod)} (${venueFinalisHadir.length})</h3>
                <p class="text-[11px] text-slate-300">Sudah terbuka untuk pemarkahan di ruangan Juri Finalis.</p>
              </div>
              <span class="text-xs font-mono-code text-emerald-300">● Penjurian Terbuka</span>
            </div>
            <div class="divide-y divide-slate-100">
              ${venueFinalisHadir.length ? venueFinalisHadir.map((p, i) => {
                const isCurrent = v.peserta_semasa_id === p.peserta_id;
                const hasFinalScores = (p.markah_akhir_juri || []).length > 0;
                return `
                  <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isCurrent ? 'bg-amber-50' : 'bg-white'}">
                    <div class="flex items-start gap-3 min-w-0">
                      ${getAvatarHtml(p, 'w-12 h-12')}
                      <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-1.5">
                          <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono-code text-[10px] font-extrabold">✔ DISAHKAN HADIR #${i + 1} · ${esc(p.masa_hadir_akhir)}</span>
                          <span class="font-mono-code text-xs font-bold text-[#A16207]">${esc(p.peserta_id)}</span>
                          <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">${esc(getKategori(p.kategori_id).nama)}</span>
                        </div>
                        <div class="font-heading font-bold text-sm text-[#111318] mt-0.5">${esc(p.tajuk)}</div>
                        <div class="text-xs text-slate-600">${esc(p.nama_ketua)} · ${esc(p.organisasi)}</div>
                        ${p.disahkan_hadir_oleh ? `<div class="text-[10px] text-emerald-800 font-semibold mt-0.5">Disahkan oleh: ${esc(p.disahkan_hadir_oleh)}</div>` : ''}
                      </div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      ${!hasFinalScores ? `
                        <button type="button" onclick="revokeFinalistPresence('${p.peserta_id}')" title="Batalkan pengesahan kehadiran" class="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-red-100 text-slate-600 hover:text-red-700 text-[11px] font-bold">
                          ↩ Batal
                        </button>
                      ` : ''}
                      <button onclick="setVenuePresenter('${v.venue_id}', '${p.peserta_id}')" class="px-3.5 py-2 rounded-xl text-xs font-extrabold ${isCurrent ? 'bg-red-600 text-white' : 'bg-[#111318] hover:bg-neutral-800 text-amber-300'}">
                        ${isCurrent ? '● Aktif di LED' : '▶ Panggil Bentang'}
                      </button>
                    </div>
                  </div>`;
              }).join('') : `<div class="p-8 text-center text-xs text-slate-500">Belum ada finalis yang disahkan kehadirannya di ${esc(v.kod)}.</div>`}
            </div>
          </div>

          <!-- Senarai Finalis MENUNGGU PENGESAHAN KEHADIRAN URUSETIA VENUE -->
          <div class="lg:col-span-5 academic-card overflow-hidden h-fit">
            <div class="px-5 py-3.5 bg-[#F8F7F4] border-b border-[#E5E2DA] flex items-center justify-between">
              <div>
                <h3 class="font-heading font-bold text-sm text-[#111318]">Menunggu Pengesahan Urusetia (${venueFinalisBelum.length})</h3>
                <p class="text-[11px] text-slate-500">Penjurian finalis dikunci sehingga disahkan di sini.</p>
              </div>
            </div>
            <div class="divide-y divide-slate-100">
              ${venueFinalisBelum.length ? venueFinalisBelum.map(p => `
                <div class="p-3.5 flex items-center justify-between gap-2 ${p.lapor_diri_akhir ? 'bg-sky-50/75' : 'bg-white'}">
                  <div class="min-w-0 space-y-0.5">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="font-mono-code text-[11px] font-bold text-[#A16207]">${esc(p.peserta_id)} · ${esc(getKategori(p.kategori_id).kod)}</span>
                      ${p.lapor_diri_akhir ? `<span class="px-1.5 py-0.5 rounded bg-sky-600 text-white text-[9px] font-extrabold">📋 BARU LAPOR DIRI (${esc(p.masa_lapor_diri || '')})</span>` : ''}
                    </div>
                    <div class="font-bold text-xs text-[#111318] truncate">${esc(p.nama_ketua)}</div>
                    <div class="text-[11px] text-slate-500 truncate">${esc(p.organisasi)}</div>
                  </div>
                  <button onclick="confirmFinalistPresence('${p.peserta_id}', '${v.venue_id}', 'KAUNTER_URUSETIA')" class="px-3 py-1.5 rounded-lg ${p.lapor_diri_akhir ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm' : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900'} text-[11px] font-extrabold shrink-0">
                    ✔ Sahkan Hadir
                  </button>
                </div>
              `).join('') : allFinalis.length ? `<div class="p-6 text-center text-xs text-emerald-700 font-bold">✔ Semua finalis yang disahkan Ketua Juri telah disahkan hadir!</div>` : `<div class="p-6 text-center text-xs text-slate-500">⏳ Menunggu pengesahan senarai finalis daripada Ketua Juri.</div>`}
            </div>
          </div>
        </div>
      </div>
    ` : ''}

    ${ui.urusetiaTab === 'kehadiran' ? `
      <div class="academic-card overflow-hidden">
        <div class="px-5 py-3.5 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-heading font-bold text-sm">Log Kehadiran Pengunjung Awam — ${esc(v.nama)} (${venueKehadiran.length} Orang)</h3>
            <p class="text-[11px] text-slate-300">Direkodkan secara automatik apabila pengunjung mengisi borang popup kehadiran untuk menonton YouTube Live venue ini.</p>
          </div>
          <button type="button" onclick="exportKehadiranVenueCsv('${v.venue_id}')" class="px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold transition">⬇ Eksport CSV (${venueKehadiran.length})</button>
        </div>
        <div class="overflow-x-auto">
          <table class="mobile-stacked-table w-full text-left text-xs">
            <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th class="px-4 py-3">Masa</th>
                <th class="px-4 py-3">Nama Pengunjung &amp; E-mel</th>
                <th class="px-4 py-3">Kategori</th>
                <th class="px-4 py-3">Sekolah / PPD / JPN</th>
                <th class="px-4 py-3">Daerah &amp; Negeri</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${venueKehadiran.length ? venueKehadiran.map(k => `
                <tr class="bg-white">
                  <td data-label="Masa" class="px-4 py-3 font-mono-code text-slate-500 whitespace-nowrap">${esc(k.masa)}</td>
                  <td data-label="Pengunjung" class="px-4 py-3">
                    <div class="font-bold text-[#111318]">${esc(k.nama)}</div>
                    <div class="text-[11px] font-mono-code text-slate-500">${esc(k.email)}</div>
                  </td>
                  <td data-label="Kategori" class="px-4 py-3 whitespace-nowrap"><span class="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-950 font-semibold">${esc(k.kategori)}</span></td>
                  <td data-label="Organisasi" class="px-4 py-3 text-slate-700">${k.organisasi ? `${k.kod_org ? `<span class="font-mono-code text-[10px] font-bold text-[#A16207]">${esc(k.kod_org)}</span> · ` : ''}${esc(k.organisasi)}` : '<span class="text-slate-400">— (Orang Awam)</span>'}</td>
                  <td data-label="Daerah & Negeri" class="px-4 py-3 whitespace-nowrap text-xs font-semibold text-slate-700">${esc(k.daerah || '—')}, <span class="text-[#A16207]">${esc(k.negeri || '—')}</span></td>
                </tr>
              `).join('') : `<tr><td colspan="5" class="px-4 py-8 text-center text-slate-500">Belum ada rekod kehadiran pengunjung bagi venue ini.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    ` : ''}
  </div>`;
}

// ==========================================================================
// PAKEJ C: PEMASA PENTAS (STAGE TIMER), BAR KAWALAN BERSEPADU & PENGIMBAS QR FINALIS
// ==========================================================================
function getVenueTimer(venueId) {
  if (!ui.stageTimers[venueId]) {
    ui.stageTimers[venueId] = { mode: 'BENTANG', totalSec: 600, remainingSec: 600, running: false };
  }
  return ui.stageTimers[venueId];
}

function formatTimerMMSS(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

function renderStageTimerBadgeHtml(venueId, darkSurface = false) {
  const t = getVenueTimer(venueId);
  if (!t.running && t.remainingSec === t.totalSec) return '';
  const urgent = t.remainingSec <= 60;
  const modeLbl = t.mode === 'QA' ? 'Q&A' : 'BENTANG';
  const cls = urgent
    ? 'bg-red-600 text-white border-red-400 animate-pulse'
    : darkSurface
      ? 'bg-amber-400/20 text-amber-200 border-amber-400/50'
      : 'bg-[#111318] text-amber-300 border-[#111318]';
  return `<span data-stage-timer-badge="${esc(venueId)}" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono-code text-[11px] font-extrabold whitespace-nowrap ${cls}">
    <span>⏱</span>
    <span data-stage-timer-display="${esc(venueId)}">${formatTimerMMSS(t.remainingSec)}</span>
    <span class="text-[9px] font-sans uppercase opacity-90">${modeLbl}</span>
  </span>`;
}

function renderUrusetiaUnifiedStageBar(v, pendingFinalisCount) {
  const t = getVenueTimer(v.venue_id);
  const curP = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
  const pct = t.totalSec > 0 ? Math.max(0, Math.min(100, Math.round((t.remainingSec / t.totalSec) * 100))) : 0;
  const isUrgent = t.remainingSec <= 60;

  return `
  <div id="urusetia-stage-bar" class="academic-card overflow-hidden border-2 border-[#111318] bg-[#111318] text-white">
    <div class="perak-tristripe"></div>
    <div class="p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
      <!-- Kiri: Status Pembentang Semasa -->
      <div class="flex items-center gap-3 min-w-0">
        ${curP ? getAvatarHtml(curP, 'w-12 h-12 shrink-0') : `<div class="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-amber-300 shrink-0 font-bold">⏸</div>`}
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Kawalan Pentas Pantas · ${esc(v.kod)}</span>
            ${getStatusPillHtml(v.status_pembentangan)}
          </div>
          <div class="font-heading font-bold text-sm text-white truncate mt-0.5">
            ${curP ? `${esc(curP.nama_ketua)} — ${esc(curP.tajuk)}` : 'Tiada pembentang aktif (Sesi Rehat)'}
          </div>
        </div>
      </div>

      <!-- Tengah: Pemasa Pentas (Stage Timer 10m Bentang / 5m Q&A) -->
      <div class="flex flex-wrap items-center gap-2.5 bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 shrink-0">
        <div class="min-w-[82px]">
          <div class="text-[9px] font-bold uppercase tracking-wider ${isUrgent ? 'text-red-300' : 'text-amber-300'}">
            ⏱ ${t.mode === 'QA' ? 'PEMASA Q&A' : 'PEMASA BENTANG'}
          </div>
          <div data-stage-timer-display="${esc(v.venue_id)}" class="font-mono-code text-2xl font-extrabold leading-none mt-0.5 ${isUrgent ? 'text-red-400 animate-pulse' : 'text-white'}">
            ${formatTimerMMSS(t.remainingSec)}
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" onclick="setVenueTimerPreset('${v.venue_id}', 'BENTANG', 600)" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${t.mode === 'BENTANG' && t.running ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 hover:bg-white/20 text-amber-200'}">10m Bentang</button>
          <button type="button" onclick="setVenueTimerPreset('${v.venue_id}', 'QA', 300)" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${t.mode === 'QA' && t.running ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 hover:bg-white/20 text-amber-200'}">5m Q&amp;A</button>
          <button type="button" id="btn-stage-timer-toggle-${esc(v.venue_id)}" onclick="toggleVenueTimer('${v.venue_id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${t.running ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-emerald-500 hover:bg-emerald-400 text-[#111318]'}">
            ${t.running ? '⏸ Jeda' : '▶ Mula'}
          </button>
          <button type="button" onclick="resetVenueTimer('${v.venue_id}')" title="Set semula pemasa" class="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold">↺</button>
        </div>
      </div>

      <!-- Kanan: Butang Pentas + Imbas QR Finalis -->
      <div class="flex flex-wrap items-center gap-1.5 shrink-0">
        <button type="button" onclick="updateVenueStatus('${v.venue_id}', 'LIVE', 'MEMBENTANG')" class="px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold transition">▶ Bentang</button>
        <button type="button" onclick="updateVenueStatus('${v.venue_id}', 'LIVE', 'SOAL_JAWAB')" class="px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] text-[11px] font-extrabold transition">💬 Q&amp;A</button>
        <button type="button" onclick="advanceNextPresenter('${v.venue_id}')" class="px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold transition">⏭ Seterusnya</button>
        <button type="button" onclick="openUrusetiaQrScannerModal('${v.venue_id}')" class="px-3 py-2 rounded-lg bg-white text-[#111318] hover:bg-amber-100 text-[11px] font-extrabold transition flex items-center gap-1 shadow">
          <span>📷 Imbas QR</span>
          ${pendingFinalisCount > 0 ? `<span class="px-1.5 py-0.2 rounded-full bg-red-600 text-white font-mono-code text-[10px]">${pendingFinalisCount}</span>` : ''}
        </button>
      </div>
    </div>
    <div class="w-full h-1.5 bg-white/10">
      <div data-stage-timer-bar="${esc(v.venue_id)}" class="h-full transition-all duration-500 ${isUrgent ? 'bg-red-500' : 'bg-amber-400'}" style="width:${pct}%"></div>
    </div>
  </div>`;
}

function setVenueTimerPreset(venueId, mode, seconds) {
  const t = getVenueTimer(venueId);
  t.mode = mode;
  t.totalSec = seconds;
  t.remainingSec = seconds;
  t.running = true;
  const v = getVenue(venueId);
  if (v) {
    v.status_live = 'LIVE';
    v.status_pembentangan = mode === 'QA' ? 'SOAL_JAWAB' : 'MEMBENTANG';
  }
  showToast(`⏱ Pemasa ${mode === 'QA' ? '5 minit Q&A' : '10 minit Pembentangan'} dimulakan untuk ${v ? v.kod : venueId}!`);
  renderCurrentPage();
  if (ui.ledModeOpen) renderLedOverlay();
}

function toggleVenueTimer(venueId) {
  const t = getVenueTimer(venueId);
  if (t.remainingSec <= 0) t.remainingSec = t.totalSec;
  t.running = !t.running;
  showToast(t.running ? `▶ Pemasa pentas disambung (${formatTimerMMSS(t.remainingSec)}).` : `⏸ Pemasa pentas dijeda pada ${formatTimerMMSS(t.remainingSec)}.`);
  renderCurrentPage();
  if (ui.ledModeOpen) renderLedOverlay();
}

function resetVenueTimer(venueId) {
  const t = getVenueTimer(venueId);
  t.remainingSec = t.totalSec;
  t.running = false;
  showToast(`↺ Pemasa pentas ditetapkan semula ke ${formatTimerMMSS(t.totalSec)}.`);
  renderCurrentPage();
  if (ui.ledModeOpen) renderLedOverlay();
}

function syncStageTimerDom(venueId) {
  const t = ui.stageTimers[venueId];
  if (!t) return;
  const formatted = formatTimerMMSS(t.remainingSec);
  const pct = t.totalSec > 0 ? Math.max(0, Math.min(100, Math.round((t.remainingSec / t.totalSec) * 100))) : 0;
  const urgent = t.remainingSec <= 60;
  document.querySelectorAll(`[data-stage-timer-display="${venueId}"]`).forEach(el => {
    el.textContent = formatted;
    if (urgent) {
      el.classList.add('text-red-400', 'animate-pulse');
    } else {
      el.classList.remove('text-red-400', 'animate-pulse');
    }
  });
  document.querySelectorAll(`[data-stage-timer-bar="${venueId}"]`).forEach(el => {
    el.style.width = `${pct}%`;
    el.className = `h-full transition-all duration-500 ${urgent ? 'bg-red-500' : 'bg-amber-400'}`;
  });
}

function tickStageTimers() {
  Object.keys(ui.stageTimers || {}).forEach(venueId => {
    const t = ui.stageTimers[venueId];
    if (!t || !t.running) return;
    if (t.remainingSec > 0) {
      t.remainingSec -= 1;
      syncStageTimerDom(venueId);
      if (t.remainingSec === 60) {
        const v = getVenue(venueId);
        showToast(`⚠ Baki 1 minit (${t.mode === 'QA' ? 'Q&A' : 'Pembentangan'}) bagi ${v ? v.kod : venueId}!`, 'warn');
      }
      if (t.remainingSec === 0) {
        t.running = false;
        const v = getVenue(venueId);
        showToast(`⏰ Masa ${t.mode === 'QA' ? 'Sesi Q&A' : 'Pembentangan'} bagi ${v ? v.kod : venueId} telah TAMAT!`, 'error');
        if (ui.currentPage === 'urusetia' || (ui.currentPage === 'admin' && ui.adminPanelTab === 'operasi')) {
          renderCurrentPage();
        }
      }
    }
  });
}

function openUrusetiaQrScannerModal(venueId) {
  const v = getVenue(venueId);
  if (!v) return;
  const allFinalis = state.peserta.filter(p => isPesertaFinalist(p));
  const awaiting = allFinalis
    .filter(p => !p.hadir_akhir)
    .sort((a, b) => (b.lapor_diri_akhir ? 1 : 0) - (a.lapor_diri_akhir ? 1 : 0));

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Kaunter Imbasan Kamera · ${esc(v.kod)} (${esc(v.lokasi)})</div>
        <h3 class="font-heading font-extrabold text-base">📷 Pengimbas QR Kehadiran Finalis</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold">✕</button>
    </div>

    <div class="p-5 space-y-4">
      <!-- Viewfinder Kamera Simulasi -->
      <div id="qr-scanner-viewfinder" class="relative rounded-2xl bg-[#0D1017] border-2 border-[#111318] overflow-hidden h-48 flex flex-col items-center justify-center text-center p-4">
        <div class="absolute inset-4 border-2 border-dashed border-amber-400/50 rounded-xl pointer-events-none"></div>
        <div class="absolute top-3 left-3 w-5 h-5 border-t-4 border-l-4 border-amber-400 rounded-tl-md"></div>
        <div class="absolute top-3 right-3 w-5 h-5 border-t-4 border-r-4 border-amber-400 rounded-tr-md"></div>
        <div class="absolute bottom-3 left-3 w-5 h-5 border-b-4 border-l-4 border-amber-400 rounded-bl-md"></div>
        <div class="absolute bottom-3 right-3 w-5 h-5 border-b-4 border-r-4 border-amber-400 rounded-br-md"></div>
        <div class="qr-scan-laser"></div>

        <div id="qr-scanner-status" class="relative z-10 space-y-1.5">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> KAMERA SEDIA MENGIMBAS SLIP QR FINALIS
          </div>
          <p class="text-xs text-slate-300 max-w-sm">Halakan kod QR pada Slip Finalis peserta ke bingkai kamera, atau klik kad simulasi di bawah untuk menguji imbasan serta-merta.</p>
        </div>
      </div>

      <!-- Senarai Simulasi Imbas QR 1-Klik bagi Finalis Menunggu -->
      <div class="space-y-2">
        <div class="text-xs font-extrabold text-[#111318]">Simulasi Imbasan QR Pantas (Finalis Menunggu Pengesahan: ${awaiting.length}):</div>
        ${awaiting.length ? `
          <div class="grid sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto pr-1">
            ${awaiting.map(p => `
              <button type="button" onclick="triggerSimulatedQrScan('${p.peserta_id}', '${v.venue_id}')"
                class="p-3 rounded-xl border-2 text-left transition flex items-center justify-between gap-2 ${p.lapor_diri_akhir ? 'border-sky-400 bg-sky-50 hover:bg-sky-100' : 'border-slate-200 bg-[#F8F7F4] hover:border-amber-400 hover:bg-amber-50'}">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5">
                    <span class="font-mono-code text-[11px] font-extrabold text-[#A16207]">${esc(p.peserta_id)}</span>
                    ${p.lapor_diri_akhir ? '<span class="px-1.5 py-0.2 rounded bg-sky-600 text-white text-[9px] font-bold">LAPOR DIRI</span>' : ''}
                  </div>
                  <div class="font-bold text-xs text-[#111318] truncate">${esc(p.nama_ketua)}</div>
                  <div class="text-[10px] text-slate-500 truncate">${esc(p.organisasi)}</div>
                </div>
                <span class="px-2.5 py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[10px] font-extrabold shrink-0">📷 Imbas</span>
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
            ${allFinalis.length ? '✔ Semua finalis yang disahkan Ketua Juri telah disahkan hadir!' : '⏳ Belum ada kategori finalis yang disahkan Ketua Juri.'}
          </div>
        `}
      </div>

      <!-- Fallback Imbasan / Taip Kod Manual -->
      <form onsubmit="handleQrScanManualSubmit(event, '${v.venue_id}')" class="pt-3 border-t border-slate-200 flex gap-2">
        <input id="qr-scan-manual-input" type="text" required placeholder="Atau taip / tampal kod QR (cth: KOL27-IN-003)" class="flex-1 px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs uppercase focus:outline-none focus:ring-2 focus:ring-amber-400" />
        <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold whitespace-nowrap">✔ Sahkan Kod</button>
      </form>
    </div>
  `);
}

function triggerSimulatedQrScan(pesertaId, venueId) {
  const statusEl = document.getElementById('qr-scanner-status');
  if (statusEl) {
    statusEl.innerHTML = `
      <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500 text-[#111318] text-xs font-extrabold shadow-lg">
        <span>✔ QR DIKESAN:</span>
        <span class="font-mono-code">${esc(pesertaId)}</span>
      </div>
      <div class="text-xs text-emerald-300 font-bold">Mengesahkan kehadiran &amp; membuka kunci penjurian finalis...</div>`;
  }
  setTimeout(() => {
    closeModal();
    confirmFinalistPresence(pesertaId, venueId, 'IMBASAN_QR_URUSETIA');
  }, 380);
}

function handleQrScanManualSubmit(e, venueId) {
  e.preventDefault();
  const raw = (document.getElementById('qr-scan-manual-input')?.value || '').trim().toUpperCase();
  const parts = raw.split('|').map(s => s.trim());
  const match = (parts[0] || raw).match(/KOL\d{2}-[A-Z0-9]+-\d+/i);
  const pid = match ? match[0].toUpperCase() : (parts[0] || raw);
  const tokenPart = parts[1] || '';
  const p = getPeserta(pid) || state.peserta.find(x => (x.qr_token || '').toUpperCase() === raw);
  if (!p) {
    showToast(`Kod QR / ID / Token "${raw}" tidak ditemui dalam senarai peserta.`, 'error');
    return;
  }
  if (tokenPart && p.qr_token && tokenPart !== p.qr_token.toUpperCase()) {
    showToast(`🔒 Token QR tidak sepadan bagi ${p.peserta_id}! Sila semak Slip QR rasmi finalis.`, 'error');
    return;
  }
  triggerSimulatedQrScan(p.peserta_id, venueId);
}

function saveVenueYoutubeLink(e, venueId) {
  e.preventDefault();
  const v = getVenue(venueId);
  const url = document.getElementById('yt-url-input').value.trim();
  v.youtube_live_url = url;
  v.youtube_live_id = extractYoutubeId(url);
  v.youtube_sample_title = '';
  v.youtube_sample_channel = '';
  v.status_venue = v.youtube_live_id ? 'LIVE' : 'REHAT';
  v.kemaskini = formatNowTime();
  recordAudit('URUSETIA_VENUE', 'KEMASKINI_YOUTUBE_LIVE', `${v.kod}: Pautan YouTube Live Unlisted dikemaskini (${v.youtube_live_id}).`);
  renderCurrentPage();
  showToast(`Pautan YouTube Live (Unlisted) bagi ${v.kod} disimpan & aktif di Live Kolokium!`);
}

function addVenueAgenda(e, venueId) {
  e.preventDefault();
  const v = getVenue(venueId);
  if (!v.aturcara) v.aturcara = [];
  v.aturcara.push({
    masa: document.getElementById('ag-masa').value.trim(),
    perkara: document.getElementById('ag-perkara').value.trim(),
    status: 'AKAN_DATANG'
  });
  recordAudit('URUSETIA_VENUE', 'TAMBAH_ATURCARA', `${v.kod}: Menambah slot aturcara baharu.`);
  renderCurrentPage();
  showToast(`Item aturcara baharu ditambah untuk ${v.kod}!`);
}

function setAgendaStatus(venueId, idx, newStatus) {
  const v = getVenue(venueId);
  if (!v || !v.aturcara || !v.aturcara[idx]) return;
  if (newStatus === 'SEMASA') {
    v.aturcara.forEach(a => { if (a.status === 'SEMASA') a.status = 'SELESAI'; });
  }
  v.aturcara[idx].status = newStatus;
  saveStateToStorage();
  renderCurrentPage();
  showToast(`Aturcara ${v.kod} dikemaskini — Live Dashboard & Live Kolokium disegerakkan!`);
}

function deleteAgendaItem(venueId, idx) {
  const v = getVenue(venueId);
  if (v && v.aturcara) v.aturcara.splice(idx, 1);
  saveStateToStorage();
  renderCurrentPage();
}

function handleUploadPresenterPhoto(e, pesertaId) {
  const file = e.target.files?.[0];
  if (!file) return;
  const chk = validateSafeImageFile(file, 5);
  if (!chk.ok) {
    showToast(chk.msg, 'warn');
    if (e.target) e.target.value = '';
    return;
  }
  compressUploadedImageFile(file, 768, 0.86).then(dataUrl => {
    const p = getPeserta(pesertaId);
    if (p) {
      p.gambar_url = dataUrl;
      recordAudit('URUSETIA_VENUE', 'MUAT_NAIK_GAMBAR', `Mengemaskini gambar pembentang ${p.nama_ketua} (${pesertaId}).`);
      renderCurrentPage();
      showToast(`Gambar ${p.nama_ketua} berjaya dikemaskini! Kini terpapar di Live Dashboard & Mod LED.`);
    }
  }).catch(() => showToast('Gagal memproses gambar pembentang.', 'error'));
}

function openEditPresenterModal(pesertaId) {
  const p = getPeserta(pesertaId);
  if (!p) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <h3 class="font-heading font-extrabold text-base">Sunting Maklumat Pembentang (${esc(p.peserta_id)})</h3>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveEditPresenter(event, '${p.peserta_id}')" class="p-5 space-y-3">
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Nama Pembentang</label>
        <input id="ep-nama" required type="text" value="${esc(p.nama_ketua)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Organisasi / Sekolah</label>
        <input id="ep-org" required type="text" value="${esc(p.organisasi)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Pembentangan</label>
        <input id="ep-tajuk" required type="text" value="${esc(p.tajuk)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Butiran Ringkas LED</label>
        <input id="ep-led" required type="text" value="${esc(p.butiran_led)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">Simpan Perubahan</button>
      </div>
    </form>
  `);
}

function saveEditPresenter(e, pesertaId) {
  e.preventDefault();
  const p = getPeserta(pesertaId);
  if (p) {
    p.nama_ketua = document.getElementById('ep-nama').value.trim();
    p.organisasi = document.getElementById('ep-org').value.trim();
    p.tajuk = document.getElementById('ep-tajuk').value.trim();
    p.butiran_led = document.getElementById('ep-led').value.trim();
    recordAudit('URUSETIA_VENUE', 'SUNTING_PEMBENTANG', `Mengemaskini info pembentang ${p.nama_ketua} (${pesertaId}).`);
  }
  closeModal();
  renderCurrentPage();
  showToast(`Maklumat pembentang ${pesertaId} dikemaskini ke Live Dashboard & LED!`);
}

function openAddPresenterModal(venueId) {
  const v = getVenue(venueId);
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <h3 class="font-heading font-extrabold text-base">Tambah Pembentang Baharu (${esc(v.kod)})</h3>
      <button type="button" aria-label="Tutup dialog" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveAddPresenter(event, '${venueId}')" class="p-5 space-y-3">
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label for="np-nama" class="block text-xs font-bold text-slate-700 mb-1">Nama Pembentang *</label>
          <input id="np-nama" required type="text" placeholder="Contoh: Cikgu Zarina binti Rahim" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
        </div>
        <div>
          <label for="np-email" class="block text-xs font-bold text-slate-700 mb-1">E-mel Google SSO Ketua *</label>
          <input id="np-email" required type="email" placeholder="zarina@moe-dl.edu.my" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
        </div>
      </div>
      <div>
        <label for="np-org" class="block text-xs font-bold text-slate-700 mb-1">Sekolah / Organisasi *</label>
        <input id="np-org" required type="text" placeholder="Contoh: SK Bota Kiri" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label for="np-tajuk" class="block text-xs font-bold text-slate-700 mb-1">Tajuk Pembentangan *</label>
        <input id="np-tajuk" required type="text" placeholder="Tajuk Kajian Tindakan / Inovasi..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label for="np-led" class="block text-xs font-bold text-slate-700 mb-1">Butiran Ringkas LED *</label>
        <input id="np-led" required type="text" placeholder="Penerangan ringkas 1 baris..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div class="flex justify-end gap-2 pt-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">Tambah ke Senarai Venue</button>
      </div>
    </form>
  `);
}

function saveAddPresenter(e, venueId) {
  e.preventDefault();
  const v = getVenue(venueId);
  const kat = getKategori(v.kategori_id);
  const count = state.peserta.filter(p => p.kategori_id === kat.kategori_id).length + 1;
  const newId = `${getEditionShortPrefix()}-${kat.kod}-${String(count).padStart(3, '0')}`;
  const nama = document.getElementById('np-nama').value.trim();
  const emailKetua = (document.getElementById('np-email')?.value || '').trim().toLowerCase();
  const initials = nama.split(/\s+/).slice(0, 2).map(w => w[0] || '').join('').toUpperCase() || 'PB';

  const newP = {
    peserta_id: newId,
    qr_token: generateSecureCode('QR', 8),
    kategori_id: kat.kategori_id,
    venue_awal_id: venueId,
    giliran_awal: count,
    masa_slot: '11:45 AM',
    nama_ketua: nama,
    email_ketua: emailKetua,
    gambar_url: makePortraitSvg(initials, '#FACC15', '#1E293B'),
    ahli: [],
    ahli_detail: [],
    organisasi: document.getElementById('np-org').value.trim(),
    tajuk: document.getElementById('np-tajuk').value.trim(),
    butiran_led: document.getElementById('np-led').value.trim(),
    abstrak: document.getElementById('np-led').value.trim(),
    persetujuan_repositari: 'AWAM',
    status_semakan: 'DILULUSKAN',
    pengakuan_syarat: true,
    tarikh_pengakuan: formatNowTime(),
    layak_akhir: false,
    edit_count: 0,
    maks_edit: 3,
    sejarah_edit: [],
    markah_awal_juri: [],
    markah_akhir_juri: []
  };
  state.peserta.push(newP);
  if (emailKetua) syncParticipantSsoAccounts(newP);
  recordAudit('URUSETIA_VENUE', 'TAMBAH_PEMBENTANG', `Menambah pembentang ${nama} (${newId}) di ${v.kod} beserta akses SSO.`);
  if (emailKetua) notifyEmailParticipantRegistered(newP, 'URUSETIA_VENUE');

  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Pembentang baharu ${nama} (${newId}) ditambah ke ${v.kod} & akses SSO diaktifkan!`);
}

function updateVenueStatus(venueId, statusVenue, statusBentang) {
  const v = getVenue(venueId);
  if (!v) return;
  v.status_venue = statusVenue;
  v.status_pembentangan = statusBentang;
  v.kemaskini = formatNowTime();
  if (statusBentang === 'REHAT') {
    v.peserta_semasa_id = null;
  } else if (!v.peserta_semasa_id) {
    const first = state.peserta.find(p => p.venue_awal_id === venueId);
    if (first) v.peserta_semasa_id = first.peserta_id;
  }
  saveStateToStorage();
  renderCurrentPage();
  showToast(`${v.kod} dikemaskini ke ${statusBentang.replace('_', ' ')} — LED Dewan Besar disegerakkan!`);
}

function setVenuePresenter(venueId, pesertaId) {
  const v = getVenue(venueId);
  const list = state.peserta.filter(p => p.venue_awal_id === venueId);
  const idx = list.findIndex(p => p.peserta_id === pesertaId);
  v.peserta_semasa_id = pesertaId;
  v.peserta_seterusnya_id = list[idx + 1] ? list[idx + 1].peserta_id : null;
  v.status_venue = 'LIVE';
  v.status_pembentangan = 'MEMBENTANG';
  v.kemaskini = formatNowTime();
  saveStateToStorage();
  renderCurrentPage();
  showToast(`Pembentang aktif ${v.kod} ditukar ke ${pesertaId}. Skrin LED & Live Kolokium dikemaskini!`);
}

function advanceNextPresenter(venueId) {
  const v = getVenue(venueId);
  const list = state.peserta.filter(p => p.venue_awal_id === venueId);
  const idx = list.findIndex(p => p.peserta_id === v.peserta_semasa_id);
  const next = list[idx + 1] || list[0];
  if (next) setVenuePresenter(venueId, next.peserta_id);
}

// ==========================================================================
// KONSOL KHAS OPERATOR LED & PENGURUSAN BANNER RASMI MAJLIS
// ==========================================================================
function getActiveLedBanner() {
  const list = state.ledBanners || [];
  return list.find(b => b.id === state.ledActiveBannerId) || list[0] || null;
}

function compressUploadedImageFile(file, maxWidth = 1920, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const chk = validateSafeImageFile(file, 8);
    if (!chk.ok) {
      reject(new Error(chk.msg));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca fail gambar.'));
    reader.onload = () => {
      const rawUrl = reader.result;
      const img = new Image();
      img.onerror = () => reject(new Error('Fail gambar rosak atau tidak sah.'));
      img.onload = () => {
        try {
          const scale = img.width > maxWidth ? (maxWidth / img.width) : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const outMime = file.type === 'image/png' && (w * h < 1200000) ? 'image/png' : 'image/jpeg';
          resolve(canvas.toDataURL(outMime, quality));
        } catch (err) {
          resolve(rawUrl);
        }
      };
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  });
}

function handleLedBannerFilePick(e, previewImgId = 'led-banner-draft-preview', nameLabelId = 'led-banner-draft-name') {
  const file = e.target.files?.[0];
  if (!file) return;
  const chk = validateSafeImageFile(file, 8);
  if (!chk.ok) {
    showToast(chk.msg, 'error');
    if (e.target) e.target.value = '';
    return;
  }
  compressUploadedImageFile(file, 1920, 0.86).then(dataUrl => {
    ui.ledDraftBannerDataUrl = dataUrl;
    ui.ledDraftBannerName = file.name;
    const prev = document.getElementById(previewImgId);
    if (prev) {
      prev.src = dataUrl;
      prev.classList.remove('hidden');
    }
    const lbl = document.getElementById(nameLabelId);
    if (lbl) lbl.textContent = `✔ Sedia dimuat naik: ${file.name}`;
    showToast(`Pratonton banner "${file.name}" dimuatkan — klik Simpan Banner.`);
  }).catch(() => showToast('Gagal memproses gambar banner.', 'error'));
}

function handleSaveLedBanner(e, fromModal = false) {
  e.preventDefault();
  if (!ui.ledDraftBannerDataUrl) {
    showToast('Sila pilih fail gambar banner (PNG / JPG / WebP) terlebih dahulu.', 'error');
    return;
  }
  const tajuk = (document.getElementById('led-bnr-tajuk')?.value || '').trim();
  const kategori = document.getElementById('led-bnr-kat')?.value || 'Perasmian';
  if (!tajuk) {
    showToast('Sila masukkan tajuk banner majlis.', 'error');
    return;
  }
  const actor = getSsoUser();
  const newId = `BNR-${String((state.ledBanners || []).length + 1).padStart(2, '0')}-${String(Date.now()).slice(-3)}`;
  const item = {
    id: newId,
    tajuk,
    kategori,
    gambar_url: ui.ledDraftBannerDataUrl,
    dimuat_naik_oleh: actor.nama || 'Operator LED',
    tarikh: formatNowTime()
  };
  if (!Array.isArray(state.ledBanners)) state.ledBanners = [];
  state.ledBanners.unshift(item);
  state.ledActiveBannerId = item.id;
  ui.ledDraftBannerDataUrl = '';
  ui.ledDraftBannerName = '';
  recordAudit('OPERATOR_LED', 'MUAT_NAIK_BANNER', `Memuat naik banner LED baharu: "${tajuk}" (${kategori}).`);
  if (fromModal) {
    closeModal();
    ui.ledLayout = 'BANNER';
    if (ui.ledModeOpen) renderLedOverlay();
  }
  renderCurrentPage();
  showToast(`🖼 Banner "${tajuk}" disimpan & ditetapkan sebagai banner aktif LED!`);
}

function selectLedBanner(bannerId, openNow = false) {
  if (!(state.ledBanners || []).some(b => b.id === bannerId)) return;
  state.ledActiveBannerId = bannerId;
  saveStateToStorage();
  if (openNow) {
    ui.ledLayout = 'BANNER';
    openLedMode();
    return;
  }
  renderCurrentPage();
  if (ui.ledModeOpen) renderLedOverlay();
  const b = getActiveLedBanner();
  showToast(`🖼 Banner aktif ditukar kepada: ${b?.tajuk || bannerId}`);
}

function deleteLedBanner(bannerId) {
  const list = state.ledBanners || [];
  if (list.length <= 1) {
    showToast('Sekurang-kurangnya 1 banner majlis perlu dikekalkan.', 'warn');
    return;
  }
  const idx = list.findIndex(b => b.id === bannerId);
  if (idx < 0) return;
  const removed = list.splice(idx, 1)[0];
  if (state.ledActiveBannerId === bannerId) {
    state.ledActiveBannerId = list[0]?.id || '';
  }
  recordAudit('OPERATOR_LED', 'PADAM_BANNER', `Memadam banner LED: "${removed.tajuk}".`);
  renderCurrentPage();
  if (ui.ledModeOpen) renderLedOverlay();
  showToast(`Banner "${removed.tajuk}" dipadam.`, 'warn');
}

function openQuickUploadLedBannerModal() {
  ui.ledDraftBannerDataUrl = '';
  ui.ledDraftBannerName = '';
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Operator LED · Muat Naik Backdrop Rasmi</div>
        <h3 class="font-heading font-extrabold text-base">🖼 Muat Naik Banner Majlis (16:9)</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="handleSaveLedBanner(event, true)" class="p-5 space-y-4">
      <div class="grid sm:grid-cols-3 gap-3">
        <div class="sm:col-span-2">
          <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Banner / Slaid *</label>
          <input id="led-bnr-tajuk" required type="text" placeholder="Contoh: Backdrop Majlis Penutupan &amp; Penyampaian Hadiah" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kategori Majlis</label>
          <select id="led-bnr-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
            <option value="Perasmian">Perasmian</option>
            <option value="Rehat">Rehat / Minum Pagi</option>
            <option value="Penutupan">Penutupan &amp; Hadiah</option>
            <option value="Umum">Pengumuman / Umum</option>
          </select>
        </div>
      </div>
      <div class="p-4 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50/50 text-center space-y-2.5">
        <img id="led-banner-draft-preview" src="" alt="Pratonton Banner" class="hidden w-full aspect-video object-cover rounded-lg border border-slate-300 shadow-sm" />
        <label class="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
          <i data-lucide="image-plus" class="w-4 h-4"></i>
          <span>Pilih Gambar Banner (PNG / JPG / WebP · 16:9)</span>
          <input type="file" accept="image/*" onchange="handleLedBannerFilePick(event)" class="hidden" />
        </label>
        <div id="led-banner-draft-name" class="text-[11px] text-slate-600 font-medium">Disyorkan nisbah 16:9 (1920×1080) untuk ketajaman maksimum di skrin LED Dewan Besar.</div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold shadow">Simpan &amp; Papar di LED Sekarang</button>
      </div>
    </form>
  `, 'max-w-xl');
}

function renderOperatorLedConsole(embeddedInAdmin = false) {
  if (!hasRole('OPERATOR_LED', 'SUPER_ADMIN')) {
    return renderSsoGate(
      'Konsol Kawalan LED Dewan Besar',
      'Sila log masuk Google SSO sebagai Operator LED Dewan Besar atau Super Admin untuk mengawal paparan LED dan muat naik banner rasmi majlis.',
      ['operator_led', 'admin']
    );
  }

  const banners = state.ledBanners || [];
  const activeBanner = getActiveLedBanner();
  const spotVenue = getVenue(ui.ledSpotlightVenueId) || state.venues.find(v => v.isDewanBesar) || state.venues[0];

  return `
  <div class="space-y-6 view-enter">
    <!-- HEADER KONSOL OPERATOR LED -->
    <div class="kalumpang-pattern-dark text-white rounded-2xl overflow-hidden border-2 border-amber-400/70 shadow-xl">
      <div class="perak-tristripe"></div>
      <div class="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div class="space-y-1.5">
          <div class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-amber-300">
            <span class="live-dot"></span>
            <span>${embeddedInAdmin ? 'Super Admin · Pusat Kawalan Siaran &amp; Banner LED' : 'Ruang Khas Operator LED Dewan Besar · Akses Selamat AV'}</span>
          </div>
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-white">Kawalan Skrin LED Dewan Besar</h2>
          <p class="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Pilih susun atur siaran langsung (<strong>Spotlight 1 Utama + 5 Bawah</strong>, <strong>Grid 6 Live</strong>, <strong>Banner Rasmi Majlis</strong>, atau <strong>Papan Info</strong>) sebelum atau semasa melancarkan skrin penuh LED.
          </p>
        </div>
        <div class="flex flex-wrap gap-2 shrink-0">
          <button type="button" onclick="openLedMode()" class="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-sm shadow-lg shadow-amber-500/25 flex items-center gap-2 transition">
            <i data-lucide="monitor" class="w-5 h-5"></i>
            <span>📺 Lancar Mod LED Dewan Besar</span>
          </button>
        </div>
      </div>
    </div>

    <!-- 1. TETAPAN PANTAS SIARAN LED (SUSUN ATUR, LEBAR JALUR, AUDIO PA, AUTO-TUKAR) -->
    <div class="grid lg:grid-cols-12 gap-5">
      <div class="lg:col-span-7 academic-card p-5 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-bold uppercase tracking-wider text-[#A16207]">Tetapan Awal Skrin LED</span>
            <h3 class="font-heading font-extrabold text-base text-[#111318]">Mod Paparan &amp; Kawalan AV Dewan Besar</h3>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-[#111318] text-amber-300 font-mono-code text-[11px] font-bold">Aktif: ${esc(ui.ledLayout)}</span>
        </div>

        <!-- 4 Pilihan Susun Atur -->
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-2">1. Pilih Susun Atur Paparan LED:</label>
          <div class="grid sm:grid-cols-2 gap-2.5">
            ${[
              { id: 'SPOTLIGHT', icon: '★', title: 'Spotlight Utama + 5 Bawah', desc: '1 video besar utama + info pembentang di atas, 5 venue lain di bawah (klik mana-mana untuk naik ke atas).' },
              { id: 'GRID6', icon: '⊞', title: 'Grid 6 Live Sama Besar (3×2)', desc: 'Papar kesemua 6 venue live serentak dalam dinding video 3×2. Klik mana-mana untuk fokus.' },
              { id: 'BANNER', icon: '🖼', title: 'Banner Rasmi Majlis (Tanpa Live)', desc: 'Papar gambar backdrop/banner majlis skrin penuh semasa perasmian, rehat atau penutupan.' },
              { id: 'INFO', icon: '📋', title: 'Papan Info Sahaja (Sandaran)', desc: 'Paparan teks &amp; foto pembentang tanpa strim video (jimat 100% internet jika WiFi perlahan).' }
            ].map(m => `
              <button type="button" onclick="ui.ledLayout='${m.id}'; renderCurrentPage();"
                class="p-3 rounded-xl border-2 text-left transition ${ui.ledLayout === m.id ? 'border-[#111318] bg-amber-50 shadow-sm' : 'border-[#E5E2DA] bg-white hover:border-amber-400'}">
                <div class="font-heading font-extrabold text-xs text-[#111318] flex items-center gap-1.5">
                  <span class="px-1.5 py-0.5 rounded bg-[#111318] text-amber-300 text-[10px]">${m.icon}</span>
                  <span>${m.title}</span>
                </div>
                <p class="text-[11px] text-slate-600 mt-1 leading-snug">${m.desc}</p>
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Tetapan Venue Utama, Lebar Jalur, Audio & Auto-Tukar -->
        <div class="grid sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">2. Venue Utama Lalai (Spotlight):</label>
            <select onchange="ui.ledSpotlightVenueId=this.value; renderCurrentPage();" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
              ${state.venues.map(v => `<option value="${v.venue_id}" ${spotVenue?.venue_id === v.venue_id ? 'selected' : ''}>${v.isDewanBesar ? '★ ' : ''}${esc(v.kod)} — ${esc(v.lokasi)} (${esc(v.kategori_nama)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">3. Mod Lebar Jalur Internet Dewan:</label>
            <div class="grid grid-cols-2 gap-1.5">
              <button type="button" onclick="ui.ledBandwidthMode='FULL_6'; renderCurrentPage();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold border transition ${ui.ledBandwidthMode === 'FULL_6' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">⚡ 6-Live Serentak</button>
              <button type="button" onclick="ui.ledBandwidthMode='LITE_1'; renderCurrentPage();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold border transition ${ui.ledBandwidthMode === 'LITE_1' ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">🪶 Jimat (1 HD + 5 Kad)</button>
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">4. Audio LED (Elak Gema PA Dewan):</label>
            <button type="button" onclick="ui.ledMuted=!ui.ledMuted; renderCurrentPage();" class="w-full py-2 px-3 rounded-xl text-xs font-extrabold border transition ${ui.ledMuted ? 'bg-emerald-50 text-emerald-900 border-emerald-300' : 'bg-amber-100 text-amber-950 border-amber-400'}">
              ${ui.ledMuted ? '🔇 SENYAP LALAI (Disyorkan · Guna PA Dewan)' : '🔊 BUNYI LED AKTIF (Bilik Luar V1–V5)'}
            </button>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">5. Auto-Pusingan Sorotan Venue:</label>
            <div class="grid grid-cols-3 gap-1.5">
              ${[0, 30, 60].map(sec => `
                <button type="button" onclick="setLedAutoRotate(${sec})" class="py-2 px-2 rounded-xl text-[11px] font-extrabold border transition ${ui.ledAutoRotateSec === sec ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-700 border-slate-300'}">
                  ${sec === 0 ? '🔒 Kunci' : `🔁 ${sec}s`}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="flex flex-wrap gap-2 pt-2">
          <button type="button" onclick="ui.ledLayout='SPOTLIGHT'; openLedMode();" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">★ Lancar Spotlight + 5 Bawah</button>
          <button type="button" onclick="ui.ledLayout='GRID6'; openLedMode();" class="px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-300 text-[#111318] text-xs font-extrabold">⊞ Lancar Grid 6 Live</button>
          <button type="button" onclick="ui.ledLayout='BANNER'; openLedMode();" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold">🖼 Papar Banner Majlis Sekarang</button>
        </div>
      </div>

      <!-- KANAN: BORANG MUAT NAIK BANNER RASMI MAJLIS -->
      <form onsubmit="handleSaveLedBanner(event, false)" class="lg:col-span-5 academic-card p-5 space-y-3.5 h-fit">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-wider text-[#A16207]">Paparan Tanpa Live Video</span>
          <h3 class="font-heading font-extrabold text-base text-[#111318]">🖼 Muat Naik Banner / Backdrop Majlis</h3>
          <p class="text-xs text-slate-500 mt-0.5">Gunakan mod Banner apabila tidak mahu memainkan siaran live (contohnya semasa Majlis Perasmian, Rehat, atau Penyampaian Hadiah).</p>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Banner / Slaid *</label>
          <input id="led-bnr-tajuk" required type="text" placeholder="Contoh: Majlis Perasmian Kolokium 2027" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kategori Majlis</label>
          <select id="led-bnr-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
            <option value="Perasmian">Perasmian &amp; Selamat Datang</option>
            <option value="Rehat">Rehat / Minum Pagi</option>
            <option value="Penutupan">Majlis Penutupan &amp; Hadiah</option>
            <option value="Umum">Pengumuman / Umum</option>
          </select>
        </div>
        <div class="p-3.5 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50/45 text-center space-y-2">
          <img id="led-banner-draft-preview" src="${esc(ui.ledDraftBannerDataUrl || '')}" alt="Pratonton Banner" class="${ui.ledDraftBannerDataUrl ? '' : 'hidden'} w-full aspect-video object-cover rounded-lg border border-slate-300" />
          <label class="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
            <i data-lucide="upload" class="w-3.5 h-3.5"></i>
            <span>Pilih Fail Gambar Banner (PNG / JPG / WebP)</span>
            <input type="file" accept="image/*" onchange="handleLedBannerFilePick(event)" class="hidden" />
          </label>
          <div id="led-banner-draft-name" class="text-[11px] text-slate-600">${ui.ledDraftBannerName ? `✔ ${esc(ui.ledDraftBannerName)}` : 'Disyorkan saiz skrin lebar 16:9 (1920×1080).'}</div>
        </div>
        <button type="submit" class="w-full py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold shadow">
          + Simpan &amp; Aktifkan Banner Majlis
        </button>
      </form>
    </div>

    <!-- 2. GALERI BANNER RASMI MAJLIS YANG TERSIMPAN -->
    <div class="academic-card overflow-hidden">
      <div class="px-5 py-3.5 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 class="font-heading font-bold text-sm">Galeri Banner Majlis Sedia Papar (${banners.length} Banner)</h3>
          <p class="text-[11px] text-slate-300">Klik <strong>Papar di LED</strong> pada mana-mana banner untuk terus menayangkannya secara skrin penuh tanpa video live.</p>
        </div>
        ${activeBanner ? `<span class="px-2.5 py-1 rounded-full bg-amber-400 text-[#111318] text-[11px] font-extrabold">★ Aktif: ${esc(activeBanner.tajuk)}</span>` : ''}
      </div>
      <div class="p-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${banners.map(b => {
          const isAct = b.id === activeBanner?.id;
          return `
            <div class="rounded-2xl overflow-hidden border-2 transition flex flex-col justify-between ${isAct ? 'border-[#111318] bg-amber-50/40 shadow-md' : 'border-[#E5E2DA] bg-white'}">
              <div>
                <div class="relative aspect-video bg-[#0B0E16] overflow-hidden">
                  <img src="${b.gambar_url}" alt="${esc(b.tajuk)}" class="w-full h-full object-cover" />
                  <div class="absolute top-2 left-2 flex items-center gap-1.5">
                    <span class="px-2 py-0.5 rounded-full bg-[#111318]/85 text-amber-300 text-[10px] font-extrabold">${esc(b.kategori)}</span>
                    ${isAct ? '<span class="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold">★ AKTIF</span>' : ''}
                  </div>
                </div>
                <div class="p-3.5">
                  <div class="font-heading font-bold text-sm text-[#111318] leading-snug">${esc(b.tajuk)}</div>
                  <div class="text-[11px] text-slate-500 mt-1">Dimuat naik: ${esc(b.dimuat_naik_oleh || 'SSTP')} · ${esc(b.tarikh || '')}</div>
                </div>
              </div>
              <div class="px-3.5 pb-3.5 flex items-center gap-1.5">
                <button type="button" onclick="selectLedBanner('${b.id}', true)" class="flex-1 py-2 px-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
                  📺 Papar di LED
                </button>
                ${!isAct ? `<button type="button" onclick="selectLedBanner('${b.id}', false)" class="px-2.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold">Pilih</button>` : ''}
                ${banners.length > 1 ? `<button type="button" onclick="deleteLedBanner('${b.id}')" title="Padam banner" class="px-2.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold">✕</button>` : ''}
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

// ==========================================================================
// MOD SKRIN PENUH LED DEWAN BESAR (4 MOD SIARAN: SPOTLIGHT+5 · GRID6 · BANNER · INFO)
// ==========================================================================
function openLedMode(presetLayout = null) {
  if (!hasRole('SUPER_ADMIN', 'OPERATOR_LED')) {
    showToast('Mod LED Dewan Besar hanya dibenarkan untuk Super Admin dan Operator LED sahaja.', 'warn');
    return;
  }
  if (presetLayout) ui.ledLayout = presetLayout;
  if (!getVenue(ui.ledSpotlightVenueId)) {
    const v6 = state.venues.find(v => v.isDewanBesar) || state.venues[0];
    if (v6) ui.ledSpotlightVenueId = v6.venue_id;
  }
  ui.ledModeOpen = true;
  ui.ledControlsHidden = false;
  ui.ledAutoRotateTick = ui.ledAutoRotateSec || 0;
  const el = document.getElementById('led-overlay');
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
  renderLedOverlay();
}

function closeLedMode() {
  ui.ledModeOpen = false;
  ui.ledControlsHidden = false;
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
  const el = document.getElementById('led-overlay');
  el.classList.add('hidden');
  el.classList.remove('flex');
  el.innerHTML = ''; // Hentikan semua iframe YouTube supaya sifar penggunaan CPU/bandwidth selepas tutup!
  document.body.style.overflow = '';
}

function toggleLedFullscreen() {
  const el = document.getElementById('led-overlay');
  if (!el) return;
  if (!document.fullscreenElement) {
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => showToast('Gunakan kekunci F11 untuk skrin penuh pelayar.', 'warn'));
    }
  } else if (document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function setLedSpotlightVenue(venueId, switchToSpotlight = true) {
  const v = getVenue(venueId);
  if (!v) return;
  ui.ledSpotlightVenueId = venueId;
  if (switchToSpotlight) ui.ledLayout = 'SPOTLIGHT';
  ui.ledAutoRotateTick = ui.ledAutoRotateSec || 0;
  renderLedOverlay();
  showToast(`📺 Pentas Utama LED ditukar ke ${v.kod} (${v.lokasi})!`);
}

function setLedLayout(layout) {
  ui.ledLayout = layout;
  ui.ledAutoRotateTick = ui.ledAutoRotateSec || 0;
  renderLedOverlay();
}

function setLedAutoRotate(sec) {
  ui.ledAutoRotateSec = Number(sec) || 0;
  ui.ledAutoRotateTick = ui.ledAutoRotateSec;
  if (ui.ledModeOpen) renderLedOverlay();
  else renderCurrentPage();
  showToast(ui.ledAutoRotateSec ? `🔁 Auto-Tukar sorotan LED diaktifkan setiap ${ui.ledAutoRotateSec} saat.` : '🔒 Sorotan venue LED dikunci secara manual.');
}

function stepLedBanner(delta) {
  const list = state.ledBanners || [];
  if (list.length < 2) return;
  const idx = Math.max(0, list.findIndex(b => b.id === state.ledActiveBannerId));
  const nextIdx = (idx + delta + list.length) % list.length;
  state.ledActiveBannerId = list[nextIdx].id;
  renderLedOverlay();
}

function tickLedAutoRotate() {
  if (!ui.ledModeOpen || !ui.ledAutoRotateSec || ui.ledLayout !== 'SPOTLIGHT') return;
  if (state.venues.length < 2) return;
  ui.ledAutoRotateTick = (ui.ledAutoRotateTick || ui.ledAutoRotateSec) - 1;
  const badge = document.getElementById('led-autorotate-countdown');
  if (badge) badge.textContent = `${Math.max(0, ui.ledAutoRotateTick)}s`;
  if (ui.ledAutoRotateTick <= 0) {
    const idx = state.venues.findIndex(v => v.venue_id === ui.ledSpotlightVenueId);
    const nextV = state.venues[(idx + 1) % state.venues.length];
    ui.ledSpotlightVenueId = nextV.venue_id;
    ui.ledAutoRotateTick = ui.ledAutoRotateSec;
    renderLedOverlay();
  }
}

function renderLedOverlay() {
  const el = document.getElementById('led-overlay');
  if (!el || !ui.ledModeOpen) return;

  const spotV = getVenue(ui.ledSpotlightVenueId) || state.venues.find(v => v.isDewanBesar) || state.venues[0];
  const spotP = spotV && spotV.peserta_semasa_id ? getPeserta(spotV.peserta_semasa_id) : null;
  const spotNext = spotV && spotV.peserta_seterusnya_id ? getPeserta(spotV.peserta_seterusnya_id) : null;
  const others = state.venues.filter(v => v.venue_id !== spotV?.venue_id);
  const activeBanner = getActiveLedBanner();
  const banners = state.ledBanners || [];
  const tickerItems = state.news.filter(n => n.papar_ticker_led);
  const tickerText = tickerItems.map(n => `✦ [${esc(n.kategori)}] ${esc(n.tajuk)} — ${esc(n.ringkasan)}`).join('     •     ');
  const showTicker = ui.ledLayout !== 'BANNER' || ui.ledBannerShowTicker;
  const spotHasRealYt = spotV && spotV.status_venue === 'LIVE' && isRealYoutubeId(spotV.youtube_live_id);

  el.innerHTML = `
    <div class="perak-tristripe shrink-0"></div>

    <!-- BAR KAWALAN OPERATOR LED (BOLEH DISOROK DALAM MOD BERSIH) -->
    ${ui.ledControlsHidden ? `
      <button type="button" onclick="ui.ledControlsHidden=false; renderLedOverlay();" title="Buka semula bar kawalan Operator LED"
        class="fixed top-3 right-3 z-[85] px-3 py-1.5 rounded-xl bg-black/65 hover:bg-amber-400 hover:text-[#111318] border border-amber-400/50 text-amber-300 text-xs font-extrabold backdrop-blur-sm transition">
        ⚙ Kawalan LED
      </button>
    ` : `
      <div id="led-top-bar" class="px-4 sm:px-7 py-2.5 border-b border-amber-400/25 bg-[#0B0E16]/95 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
        <!-- Identiti Program -->
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/50 flex items-center justify-center shrink-0">
            ${KALUMPANG_SVG(28, '#FACC15')}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300">
              <span class="perak-flag-mini"><span></span><span></span><span></span></span>
              <span class="truncate">${esc(state.edisiAktif.nama_program)} (${esc(state.edisiAktif.tahun)}) · MOD LED DEWAN BESAR</span>
            </div>
            <div class="font-heading font-extrabold text-xs sm:text-sm text-white truncate">${esc(state.edisiAktif.anjuran)}</div>
          </div>
        </div>

        <!-- Bar 4 Mod Siaran & Kawalan Broadcast Operator -->
        <div class="flex flex-wrap items-center gap-1.5">
          <div class="inline-flex items-center rounded-xl bg-white/5 border border-white/15 p-0.5 gap-0.5">
            ${[
              { id: 'SPOTLIGHT', label: '★ Spotlight + 5' },
              { id: 'GRID6', label: '⊞ Grid 6' },
              { id: 'BANNER', label: '🖼 Banner Majlis' },
              { id: 'INFO', label: '📋 Info' }
            ].map(tab => `
              <button type="button" onclick="setLedLayout('${tab.id}')" class="px-2.5 py-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.ledLayout === tab.id ? 'bg-amber-400 text-[#111318] shadow' : 'text-slate-200 hover:bg-white/10'}">
                ${tab.label}
              </button>
            `).join('')}
          </div>

          ${ui.ledLayout === 'SPOTLIGHT' || ui.ledLayout === 'GRID6' ? `
            <button type="button" onclick="ui.ledBandwidthMode = ui.ledBandwidthMode==='FULL_6' ? 'LITE_1' : 'FULL_6'; renderLedOverlay();" title="Tukar antara 6 video live serentak atau Mod Jimat Data"
              class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition ${ui.ledBandwidthMode === 'FULL_6' ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200' : 'bg-sky-500/20 border-sky-400/50 text-sky-200'}">
              ${ui.ledBandwidthMode === 'FULL_6' ? '⚡ 6-Live' : '🪶 Jimat Data'}
            </button>
          ` : ''}

          ${ui.ledLayout === 'SPOTLIGHT' ? `
            <button type="button" onclick="ui.ledMuted=!ui.ledMuted; renderLedOverlay();" title="Lalai senyap untuk elak gema PA sistem dewan"
              class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition ${ui.ledMuted ? 'bg-white/10 border-white/20 text-slate-200' : 'bg-red-600 border-red-400 text-white'}">
              ${ui.ledMuted ? '🔇 Senyap (PA)' : '🔊 Bunyi LED'}
            </button>
            <button type="button" onclick="setLedAutoRotate(ui.ledAutoRotateSec===0 ? 30 : ui.ledAutoRotateSec===30 ? 60 : 0)" title="Togol Auto-Pusingan sorotan venue"
              class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold transition ${ui.ledAutoRotateSec ? 'bg-amber-400/20 border-amber-400/60 text-amber-300' : 'bg-white/10 border-white/20 text-slate-300'}">
              ${ui.ledAutoRotateSec ? `🔁 Auto <span id="led-autorotate-countdown">${ui.ledAutoRotateTick}s</span>` : '🔒 Kunci'}
            </button>
          ` : ''}

          ${ui.ledLayout === 'BANNER' ? `
            <select onchange="selectLedBanner(this.value, false)" class="px-2.5 py-1.5 rounded-lg bg-[#161B26] border border-amber-400/50 text-amber-200 text-[11px] font-bold max-w-[190px]">
              ${banners.map(b => `<option value="${b.id}" ${b.id === activeBanner?.id ? 'selected' : ''}>${esc(b.tajuk)}</option>`).join('')}
            </select>
            <button type="button" onclick="openQuickUploadLedBannerModal()" class="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] text-[11px] font-extrabold">+ Upload Banner</button>
            <button type="button" onclick="ui.ledBannerFit = ui.ledBannerFit==='cover' ? 'contain' : 'cover'; renderLedOverlay();" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold">
              ${ui.ledBannerFit === 'cover' ? '↔ Penuh (Cover)' : '⬜ Muat (Contain)'}
            </button>
            <button type="button" onclick="ui.ledBannerShowTicker=!ui.ledBannerShowTicker; renderLedOverlay();" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold">
              ${ui.ledBannerShowTicker ? '📰 Ticker: ON' : '📰 Ticker: OFF'}
            </button>
          ` : ''}

          <div class="hidden xl:block text-right px-2 border-l border-white/15">
            <div id="led-digital-clock" class="font-mono-code text-lg font-extrabold text-amber-300 leading-none">--:--:--</div>
          </div>

          <button type="button" onclick="ui.ledControlsHidden=true; renderLedOverlay();" title="Sembunyikan bar kawalan untuk paparan bersih" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 text-[11px] font-bold">👁 Bersih</button>
          <button type="button" onclick="toggleLedFullscreen()" title="Skrin Penuh Sebenar (Fullscreen)" class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-amber-400 hover:text-[#111318] text-amber-300 text-[11px] font-bold">⛶ Skrin Penuh</button>
          <button type="button" onclick="closeLedMode()" class="px-3 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white text-[11px] font-extrabold transition">✕ Keluar</button>
        </div>
      </div>
    `}

    <!-- KANDUNGAN UTAMA LED MENGIKUT MOD SIARAN -->
    ${ui.ledLayout === 'BANNER' ? `
      <!-- MOD 3: PAPARAN BANNER RASMI MAJLIS (TANPA LIVE VIDEO · 0 BANDWIDTH) -->
      <div class="flex-1 relative bg-[#07090F] flex items-center justify-center overflow-hidden min-h-0">
        ${activeBanner ? `
          <img id="led-active-banner-img" src="${activeBanner.gambar_url}" alt="${esc(activeBanner.tajuk)}"
            class="w-full h-full ${ui.ledBannerFit === 'contain' ? 'object-contain' : 'object-cover'} select-none" />
          ${ui.ledBannerShowClock ? `
            <div class="absolute top-4 right-5 px-4 py-2 rounded-2xl bg-[#0B0E16]/75 border border-amber-400/50 backdrop-blur-md text-right shadow-2xl">
              <div id="led-digital-clock" class="font-mono-code text-2xl sm:text-3xl font-extrabold text-amber-300 leading-none">--:--:--</div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1">${esc(state.edisiAktif.tarikh)}</div>
            </div>
          ` : ''}
          ${banners.length > 1 && !ui.ledControlsHidden ? `
            <button type="button" onclick="stepLedBanner(-1)" title="Banner Sebelumnya" class="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-amber-400 hover:text-[#111318] border border-white/25 text-white text-lg font-extrabold transition">‹</button>
            <button type="button" onclick="stepLedBanner(1)" title="Banner Seterusnya" class="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-amber-400 hover:text-[#111318] border border-white/25 text-white text-lg font-extrabold transition">›</button>
          ` : ''}
        ` : `
          <div class="text-center text-white space-y-3 p-8">
            <div class="text-4xl">🖼</div>
            <div class="font-heading font-extrabold text-xl">Tiada Banner Majlis Dimuat Naik</div>
            <button type="button" onclick="openQuickUploadLedBannerModal()" class="px-5 py-2.5 rounded-xl bg-amber-400 text-[#111318] font-extrabold text-xs">+ Muat Naik Banner Majlis Sekarang</button>
          </div>
        `}
      </div>
    ` : ui.ledLayout === 'GRID6' ? `
      <!-- MOD 2: DINDING VIDEO GRID 6 VENUE LIVE SAMA BESAR (3×2) -->
      <div class="flex-1 px-4 sm:px-6 py-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 max-w-[1800px] w-full mx-auto min-h-0 overflow-y-auto items-stretch">
        ${state.venues.map(v => {
          const p = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
          const isLive = v.status_venue === 'LIVE' && isRealYoutubeId(v.youtube_live_id);
          const thumb = getYoutubeThumbUrl(v.youtube_live_id);
          const isSpot = v.venue_id === spotV?.venue_id;
          return `
            <div onclick="setLedSpotlightVenue('${v.venue_id}', true)"
              class="rounded-2xl overflow-hidden bg-[#121621] border-2 ${isSpot ? 'border-amber-400 shadow-lg shadow-amber-500/20' : 'border-slate-700 hover:border-amber-400'} cursor-pointer group flex flex-col">
              <div class="relative flex-1 min-h-[165px] bg-black overflow-hidden">
                ${isLive && ui.ledBandwidthMode === 'FULL_6' ? `
                  <iframe class="absolute inset-0 w-full h-full border-0 pointer-events-none"
                    src="${buildYoutubeEmbedUrl(v.youtube_live_id, { autoplay: true, muted: true, controls: false, loop: true })}"
                    title="LED Grid ${esc(v.nama)}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"></iframe>
                ` : thumb ? `
                  <img src="${thumb}" alt="${esc(v.nama)}" class="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 transition duration-500" />
                ` : `<div class="video-stage-sim absolute inset-0"></div>`}
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/55 p-3 flex flex-col justify-between z-10">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-[#111318] font-mono-code text-[11px] font-extrabold">${v.isDewanBesar ? '★ ' : ''}${esc(v.kod)}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${v.status_pembentangan === 'MEMBENTANG' ? 'bg-red-600 text-white' : 'bg-amber-500/85 text-[#111318]'}">
                      ${v.status_pembentangan === 'MEMBENTANG' ? '● LIVE' : esc(v.status_pembentangan.replace('_', ' '))}
                    </span>
                  </div>
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      ${p ? getAvatarHtml(p, 'w-9 h-9 shrink-0') : ''}
                      <div class="min-w-0">
                        <div class="font-heading font-bold text-xs text-white line-clamp-1">${p ? esc(p.tajuk) : 'Sesi Rehat Sementara'}</div>
                        <div class="text-[11px] text-amber-200 truncate">${p ? esc(p.nama_ketua) : esc(v.lokasi)}</div>
                      </div>
                    </div>
                    <span class="px-2 py-1 rounded-lg bg-black/75 group-hover:bg-amber-400 group-hover:text-[#111318] text-amber-300 text-[10px] font-extrabold shrink-0 transition">▲ Utama</span>
                  </div>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>
    ` : ui.ledLayout === 'INFO' ? `
      <!-- MOD 4: PAPAN INFO SAHAJA (SANDARAN KECEMASAN TANPA VIDEO LIVE) -->
      <div class="flex-1 px-6 sm:px-10 py-5 flex flex-col justify-center gap-5 max-w-[1700px] w-full mx-auto overflow-y-auto">
        <div class="rounded-2xl bg-[#121621]/95 border-2 border-amber-400/80 shadow-2xl overflow-hidden relative">
          <div class="absolute right-8 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">${KALUMPANG_SVG(210, '#FACC15')}</div>
          <div class="flex">
            <div class="perak-tristripe-vertical shrink-0"></div>
            <div class="p-6 sm:p-7 flex-1 grid lg:grid-cols-12 gap-6 items-center relative z-10">
              <div class="lg:col-span-8 flex items-start gap-5">
                ${spotP ? getAvatarHtml(spotP, 'w-20 h-20 sm:w-24 sm:h-24') : ''}
                <div class="space-y-2.5 min-w-0">
                  <div class="flex flex-wrap items-center gap-3">
                    <span class="px-3.5 py-1 rounded-full bg-amber-400 text-[#111318] font-extrabold text-xs sm:text-sm">★ ${esc(spotV.kod)} · ${esc(spotV.lokasi.toUpperCase())} · ${esc(spotV.kategori_nama.toUpperCase())}</span>
                    <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs sm:text-sm font-bold ${spotV.status_pembentangan === 'MEMBENTANG' ? 'bg-red-600 text-white' : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'}">
                      ${spotV.status_pembentangan === 'MEMBENTANG' ? '<span class="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span> SEDANG MEMBENTANG' : esc(spotV.status_pembentangan.replace('_', ' '))}
                    </span>
                    ${renderStageTimerBadgeHtml(spotV.venue_id, true)}
                  </div>
                  <h3 class="font-heading font-extrabold text-xl sm:text-3xl text-white leading-tight">${spotP ? esc(spotP.tajuk) : 'Sesi Rehat / Persediaan Dewan Besar'}</h3>
                  <p class="text-base sm:text-lg text-amber-300 font-bold">${spotP ? `${esc(spotP.nama_ketua)} <span class="text-slate-300 font-medium">· ${esc(spotP.organisasi)}</span>` : ''}</p>
                  ${spotP ? `<p class="text-sm text-slate-300">${esc(spotP.butiran_led)}</p>` : ''}
                </div>
              </div>
              <div class="lg:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-5 space-y-2">
                <div class="text-xs font-bold uppercase tracking-wider text-amber-300">Giliran Seterusnya (${esc(spotV.kod)})</div>
                <div class="font-heading font-bold text-lg text-white">${spotNext ? esc(spotNext.nama_ketua) : 'Tamat Sesi Slot Ini'}</div>
                <div class="text-sm text-slate-300 line-clamp-2">${spotNext ? esc(spotNext.tajuk) : ''}</div>
                <div class="pt-2 border-t border-white/10 text-xs text-amber-200">
                  📋 ${esc((spotV.aturcara || []).find(a => a.status === 'SEMASA')?.perkara || '')}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          ${others.map(v => {
            const p = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
            const pNext = v.peserta_seterusnya_id ? getPeserta(v.peserta_seterusnya_id) : null;
            return `
              <div onclick="setLedSpotlightVenue('${v.venue_id}', false)" class="cursor-pointer rounded-2xl bg-[#121621]/95 border ${v.status_pembentangan === 'MEMBENTANG' ? 'border-red-500/50 hover:border-amber-400' : 'border-slate-700 hover:border-amber-400'} p-4 flex flex-col justify-between gap-3 transition">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-1">
                    <span class="font-mono-code text-xs font-extrabold text-amber-300">${esc(v.kod)}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${v.status_pembentangan === 'MEMBENTANG' ? 'bg-red-600 text-white' : v.status_pembentangan === 'SOAL_JAWAB' ? 'bg-amber-400 text-[#111318]' : 'bg-slate-700 text-slate-300'}">
                      ${v.status_pembentangan === 'MEMBENTANG' ? '● BENTANG' : v.status_pembentangan === 'SOAL_JAWAB' ? '💬 Q&A' : '⏸ REHAT'}
                    </span>
                  </div>
                  <div class="flex items-center gap-2.5">
                    ${p ? getAvatarHtml(p, 'w-10 h-10') : ''}
                    <div class="min-w-0">
                      <div class="text-xs font-bold text-amber-200 truncate">${p ? esc(p.nama_ketua) : 'Sesi Rehat'}</div>
                      <div class="text-[10px] text-slate-400 truncate">${p ? esc(p.organisasi) : esc(v.lokasi)}</div>
                    </div>
                  </div>
                  <h4 class="font-heading font-bold text-xs sm:text-sm text-white leading-snug line-clamp-3">${p ? esc(p.tajuk) : 'Sesi Rehat Sementara'}</h4>
                </div>
                <div class="pt-2 border-t border-white/10 text-[11px] text-slate-300 truncate">
                  <span class="text-amber-300 font-bold">Seterusnya:</span> ${pNext ? esc(pNext.nama_ketua) : 'Tamat'}
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : `
      <!-- MOD 1 (LALAI): SPOTLIGHT VIDEO LIVE UTAMA DI ATAS + JALUR 5 VENUE LIVE DI BAWAH -->
      <div class="flex-1 px-4 sm:px-6 py-3 flex flex-col gap-3 max-w-[1800px] w-full mx-auto min-h-0 overflow-y-auto">
        <!-- BAHAGIAN ATAS (~70%): PENTAS UTAMA SPOTLIGHT (VIDEO 16:9 + INFO PEMBENTANG) -->
        <div id="led-spotlight-stage" class="rounded-2xl bg-[#121621]/95 border-2 border-amber-400/90 shadow-2xl overflow-hidden grid lg:grid-cols-12 flex-1 min-h-[290px]">
          <!-- KIRI (8/12): PEMAIN VIDEO YOUTUBE LIVE UTAMA -->
          <div class="lg:col-span-8 relative bg-black min-h-[220px] sm:min-h-[320px] overflow-hidden">
            ${spotHasRealYt ? `
              <iframe
                id="led-spotlight-iframe"
                class="absolute inset-0 w-full h-full border-0"
                src="${buildYoutubeEmbedUrl(spotV.youtube_live_id, { autoplay: true, muted: ui.ledMuted, controls: true, loop: true })}"
                title="Siaran Utama LED ${esc(spotV.nama)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen></iframe>
            ` : `
              <div class="video-stage-sim absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <div class="text-3xl mb-2">⏸</div>
                <div class="font-heading font-extrabold text-lg">${esc(spotV.nama)} sedang berehat</div>
              </div>
            `}
            <!-- Lencana Atas Kiri Video Utama -->
            <div class="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2 pointer-events-none">
              <span class="px-3 py-1 rounded-full bg-amber-400 text-[#111318] font-extrabold text-xs shadow-lg">
                ${spotV.isDewanBesar ? '★ ' : ''}${esc(spotV.kod)} · ${esc(spotV.lokasi.toUpperCase())}
              </span>
              <span class="px-2.5 py-1 rounded-full bg-red-600/95 text-white text-[11px] font-extrabold flex items-center gap-1.5 shadow">
                <span class="w-2 h-2 rounded-full bg-white animate-pulse"></span> LIVE UTAMA
              </span>
              ${renderStageTimerBadgeHtml(spotV.venue_id, true)}
            </div>
          </div>

          <!-- KANAN (4/12): INFO PEMBENTANG SEMASA + SETERUSNYA + QR TONTON TELEFON -->
          <div class="lg:col-span-4 p-4 sm:p-5 bg-gradient-to-b from-[#151A27] to-[#0D1018] border-t lg:border-t-0 lg:border-l border-amber-400/30 flex flex-col justify-between gap-3">
            <div class="space-y-3">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">${esc(spotV.kategori_nama)}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${spotV.status_pembentangan === 'MEMBENTANG' ? 'bg-red-600 text-white' : 'bg-amber-400 text-[#111318]'}">
                  ${spotV.status_pembentangan === 'MEMBENTANG' ? '● SEDANG BENTANG' : esc(spotV.status_pembentangan.replace('_', ' '))}
                </span>
              </div>

              <div class="flex items-start gap-3">
                ${spotP ? getAvatarHtml(spotP, 'w-14 h-14 sm:w-16 sm:h-16 shrink-0') : ''}
                <div class="min-w-0">
                  <div class="font-mono-code text-[11px] font-bold text-amber-300">${spotP ? esc(spotP.peserta_id) : 'SESI REHAT'}</div>
                  <div class="font-heading font-extrabold text-sm sm:text-base text-white leading-snug mt-0.5">${spotP ? esc(spotP.nama_ketua) : 'Menunggu Pembentang'}</div>
                  <div class="text-xs text-slate-300 mt-0.5">${spotP ? esc(spotP.organisasi) : esc(spotV.lokasi)}</div>
                </div>
              </div>

              <h3 class="font-heading font-extrabold text-base sm:text-lg text-white leading-snug line-clamp-3">
                ${spotP ? esc(spotP.tajuk) : 'Sesi Rehat / Pertukaran Pembentang'}
              </h3>
              ${spotP ? `<p class="text-xs text-slate-300 leading-relaxed line-clamp-2">${esc(spotP.butiran_led)}</p>` : ''}
            </div>

            <div class="space-y-2.5 pt-2 border-t border-white/10">
              <div class="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs">
                <div class="text-[10px] font-bold uppercase text-amber-300">Seterusnya di ${esc(spotV.kod)}:</div>
                <div class="font-bold text-white truncate mt-0.5">${spotNext ? `${esc(spotNext.nama_ketua)} — ${esc(spotNext.tajuk)}` : 'Tamat Sesi Slot Ini'}</div>
              </div>
              <div class="flex items-center justify-between gap-3 bg-white/5 border border-amber-400/25 rounded-xl p-2.5">
                <div class="flex items-center gap-2.5 min-w-0">
                  <div class="w-12 h-12 bg-white rounded-lg p-0.5 flex items-center justify-center overflow-hidden shrink-0">${MOCK_QR_SVG(spotV.venue_id)}</div>
                  <div class="text-[11px] leading-tight text-slate-300">
                    <div class="font-extrabold text-amber-300">IMBAS QR PORTAL</div>
                    <div>Daftar Hadir &amp; Tonton di Telefon</div>
                    <div class="text-[10px] text-slate-400 mt-0.5">👁 ${spotV.penonton} penonton online</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- BAHAGIAN BAWAH (~25%): JALUR 5 VENUE LIVE LAIN (KLIK MANA-MANA -> TERUS NAIK KE UTAMA!) -->
        <div id="led-bottom-strip" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 shrink-0">
          ${others.map(v => {
            const p = v.peserta_semasa_id ? getPeserta(v.peserta_semasa_id) : null;
            const isLive = v.status_venue === 'LIVE' && isRealYoutubeId(v.youtube_live_id);
            const thumb = getYoutubeThumbUrl(v.youtube_live_id);
            return `
              <button type="button" onclick="setLedSpotlightVenue('${v.venue_id}', true)"
                class="text-left rounded-xl overflow-hidden bg-[#121621] border-2 border-slate-700 hover:border-amber-400 transition group flex flex-col focus:outline-none">
                <div class="relative aspect-video w-full bg-black overflow-hidden">
                  ${isLive && ui.ledBandwidthMode === 'FULL_6' ? `
                    <iframe class="absolute inset-0 w-full h-full border-0 pointer-events-none"
                      src="${buildYoutubeEmbedUrl(v.youtube_live_id, { autoplay: true, muted: true, controls: false, loop: true })}"
                      title="Jalur LED ${esc(v.nama)}"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerpolicy="strict-origin-when-cross-origin"></iframe>
                  ` : thumb ? `
                    <img src="${thumb}" alt="${esc(v.nama)}" class="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition duration-300" />
                  ` : `<div class="video-stage-sim absolute inset-0"></div>`}
                  <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/55 p-2 flex flex-col justify-between z-10">
                    <div class="flex items-center justify-between gap-1">
                      <span class="px-1.5 py-0.5 rounded bg-[#111318]/90 text-amber-300 font-mono-code text-[10px] font-extrabold">${v.isDewanBesar ? '★ ' : ''}${esc(v.kod)}</span>
                      <span class="px-1.5 py-0.5 rounded text-[9px] font-extrabold ${v.status_pembentangan === 'MEMBENTANG' ? 'bg-red-600 text-white' : 'bg-amber-400 text-[#111318]'}">
                        ${v.status_pembentangan === 'MEMBENTANG' ? '● LIVE' : '💬 Q&A'}
                      </span>
                    </div>
                    <div class="flex items-center justify-between gap-1">
                      <span class="text-[10px] font-bold text-white truncate">${p ? esc(p.nama_ketua) : esc(v.lokasi)}</span>
                      <span class="px-1.5 py-0.5 rounded bg-amber-400 text-[#111318] text-[9px] font-extrabold opacity-85 group-hover:opacity-100 shrink-0">▲ Utama</span>
                    </div>
                  </div>
                </div>
                <div class="px-2.5 py-1.5 bg-[#0D1018] border-t border-white/10">
                  <div class="text-[10px] font-bold text-slate-200 truncate">${p ? esc(p.tajuk) : esc(v.nama)}</div>
                </div>
              </button>`;
          }).join('')}
        </div>
      </div>
    `}

    <!-- NEWS TICKER HARIAN (BOLEH DITOGOL DALAM MOD BANNER) -->
    ${showTicker ? `
      <div class="bg-[#111318] border-t-2 border-amber-400 flex items-center overflow-hidden shrink-0">
        <div class="px-4 py-2.5 bg-amber-400 text-[#111318] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider shrink-0 flex items-center gap-2 z-10">
          ${KALUMPANG_SVG(16, '#111318')}
          <span>NEWS HARIAN</span>
        </div>
        <div class="flex-1 overflow-hidden py-2.5">
          <div class="ticker-track text-xs sm:text-sm font-medium text-white">
            <span class="pr-16">${tickerText}</span>
            <span class="pr-16">${tickerText}</span>
          </div>
        </div>
      </div>
    ` : ''}
  `;
  updateLedClockNow();
  refreshIcons();
}

function updateLedClockNow() {
  const nowStr = new Date().toLocaleTimeString('ms-MY', { hour12: false });
  document.querySelectorAll('#led-digital-clock').forEach(el => { el.textContent = nowStr; });
}

function startLedClock() {
  setInterval(() => {
    updateLedClockNow();
    updateHomeCountdownClock();
    tickStageTimers();
    tickLedAutoRotate();
  }, 1000);
}

// ==========================================================================
// MODUL 5: REPOSITARI (ARKIB LINTAS TAHUN · 3 TAHAP AKSES)
// ==========================================================================
function getFilteredRepoItems() {
  const isAdmin = hasRole('SUPER_ADMIN');
  return state.repositari.filter(r => {
    if (r.tahap_akses === 'DALAMAN' && !isAdmin) return false;
    if (ui.repoTahun !== 'ALL' && String(r.tahun) !== ui.repoTahun) return false;
    if (ui.repoKategori !== 'ALL' && r.kategori !== ui.repoKategori) return false;
    if (ui.repoAkses !== 'ALL' && r.tahap_akses !== ui.repoAkses) return false;
    if (ui.repoQuery) {
      const q = ui.repoQuery.toLowerCase();
      if (!`${r.tajuk} ${r.penulis} ${r.organisasi} ${r.abstrak} ${r.kata_kunci.join(' ')}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function renderRepoCardsHtml() {
  const isLogged = Boolean(getSsoUser().email);
  const items = getFilteredRepoItems();
  if (!items.length) return `<div class="col-span-2 academic-card p-10 text-center text-sm text-slate-500">Tiada rekod repositari sepadan.</div>`;
  return items.map(r => {
    const badge = r.tahap_akses === 'AWAM'
      ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">🌐 TERBUKA AWAM</span>`
      : r.tahap_akses === 'TERHAD_SSO'
        ? `<span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-950 border border-amber-300 text-[10px] font-bold">🔒 TERHAD SSO</span>`
        : `<span class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 text-[10px] font-bold">🛡️ DALAMAN</span>`;
    return `
      <div class="academic-card academic-card-hover p-5 flex flex-col justify-between gap-4">
        <div class="space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="font-mono-code text-xs font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${r.tahun}</span>
              <span class="text-xs font-bold text-[#A16207]">${esc(r.kategori)}</span>
            </div>
            ${badge}
          </div>
          <h3 class="font-heading font-bold text-base text-[#111318] leading-snug">${esc(r.tajuk)}</h3>
          <div class="text-xs text-slate-600 font-medium">${esc(r.penulis)} · ${esc(r.organisasi)}</div>
          <p class="text-xs text-slate-600 leading-relaxed">${esc(r.abstrak)}</p>
        </div>
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div class="text-[11px] text-slate-500 font-mono-code">👁 ${r.lihat} · ⬇ ${r.muat_turun}</div>
          <button onclick="openRepoDocument('${r.repo_id}')" class="px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${r.tahap_akses === 'TERHAD_SSO' && !isLogged ? 'bg-amber-100 hover:bg-amber-200 text-amber-950' : 'bg-[#111318] hover:bg-neutral-800 text-amber-300'}">
            <i data-lucide="${r.tahap_akses === 'TERHAD_SSO' && !isLogged ? 'lock' : 'file-text'}" class="w-3.5 h-3.5"></i>
            <span>${r.tahap_akses === 'TERHAD_SSO' && !isLogged ? 'Log Masuk SSO untuk Fail' : 'Pratonton & Muat Turun'}</span>
          </button>
        </div>
      </div>`;
  }).join('');
}

function updateRepoGridOnly() {
  const grid = document.getElementById('repo-results-grid');
  if (grid) { grid.innerHTML = renderRepoCardsHtml(); refreshIcons(); }
}

function renderRepositari() {
  return `
  <div class="space-y-6 view-enter">
    <div>
      <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Perpustakaan Digital Lintas Tahun</span>
      <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318]">Repositari Kolokium</h2>
      <p class="text-sm text-slate-600 mt-1">Sebahagian bahan terbuka kepada awam, sebahagian memerlukan pengesahan Google SSO.</p>
    </div>
    <div class="academic-card p-4 grid sm:grid-cols-2 lg:grid-cols-12 gap-3">
      <div class="lg:col-span-5 relative">
        <input id="repo-search-input" type="text" value="${esc(ui.repoQuery)}" oninput="ui.repoQuery=this.value; updateRepoGridOnly();" placeholder="Cari tajuk, penulis, sekolah atau kata kunci..." class="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
        <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-3"></i>
      </div>
      <select onchange="ui.repoTahun=this.value; updateRepoGridOnly();" class="lg:col-span-2 px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
        <option value="ALL">Semua Tahun</option>
        <option value="2027">Edisi 2027</option>
        <option value="2026">Arkib 2026</option>
      </select>
      <select aria-label="Tapis Kategori Repositari" onchange="ui.repoKategori=this.value; updateRepoGridOnly();" class="lg:col-span-3 px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
        <option value="ALL">Semua Kategori</option>
        ${Array.from(new Set([...state.kategori.map(k => k.nama), ...state.repositari.map(r => r.kategori)].filter(Boolean))).map(kn => `
          <option value="${esc(kn)}" ${ui.repoKategori === kn ? 'selected' : ''}>${esc(kn)}</option>
        `).join('')}
      </select>
      <select onchange="ui.repoAkses=this.value; updateRepoGridOnly();" class="lg:col-span-2 px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold bg-white">
        <option value="ALL">Semua Akses</option>
        <option value="AWAM">Terbuka (Awam)</option>
        <option value="TERHAD_SSO">Terhad (SSO)</option>
      </select>
    </div>
    <div id="repo-results-grid" class="grid md:grid-cols-2 gap-4">${renderRepoCardsHtml()}</div>
  </div>`;
}

function openRepoDocument(repoId) {
  const r = state.repositari.find(item => item.repo_id === repoId);
  if (!r) return;
  if (r.tahap_akses === 'TERHAD_SSO' && !getSsoUser().email) {
    openSsoModal(`Bahan "${r.tajuk}" dikelaskan sebagai TERHAD SSO. Sila log masuk dengan akaun Google berdaftar untuk memuat turun fail penuh.`);
    return;
  }
  r.lihat++;
  renderCurrentPage();
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <span class="font-mono-code text-[11px] text-amber-300 font-bold">${esc(r.repo_id)} · EDISI ${r.tahun}</span>
        <h3 class="font-heading font-bold text-base mt-0.5">${esc(r.tajuk)}</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <div class="p-6 space-y-4">
      <div class="text-xs text-slate-600"><strong>Penulis:</strong> ${esc(r.penulis)} (${esc(r.organisasi)})</div>
      <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] text-xs text-slate-700 leading-relaxed">${esc(r.abstrak)}</div>
      <div class="grid sm:grid-cols-2 gap-3">
        <button onclick="downloadMockRepo('${r.repo_id}', 'Kertas Penuh PDF')" class="p-3 rounded-xl bg-[#111318] text-amber-300 font-bold text-xs">⬇ Muat Turun Kertas Penuh (PDF)</button>
        <button onclick="downloadMockRepo('${r.repo_id}', 'Slaid Pembentangan')" class="p-3 rounded-xl bg-amber-400 text-[#111318] font-extrabold text-xs">⬇ Muat Turun Slaid</button>
      </div>
    </div>
  `);
}

function downloadMockRepo(repoId, jenis) {
  const r = state.repositari.find(item => item.repo_id === repoId);
  if (r) r.muat_turun++;
  closeModal();
  renderCurrentPage();
  showToast(`Simulasi: Memuat turun ${jenis} bagi ${repoId}.`);
}

// ==========================================================================
// MODUL 6: UNIT PUBLISITI — NEWS HARIAN (PAPARAN AWAM VS RUANG KHAS PUBLISITI)
// ==========================================================================
const NEWS_CARD_THEMES = [
  { value: 'from-neutral-900 to-amber-900', label: 'Hitam · Emas Kalumpang' },
  { value: 'from-neutral-900 to-neutral-800', label: 'Hitam Rasmi Perak' },
  { value: 'from-amber-700 to-yellow-600', label: 'Emas Diraja Perak' },
  { value: 'from-slate-800 to-neutral-900', label: 'Kelabu Korporat' },
  { value: 'from-emerald-900 to-neutral-900', label: 'Zamrud Pendidikan' }
];

function nextNewsId() {
  const yr = state.edisiAktif.tahun || 2027;
  const maxNum = state.news.reduce((m, item) => {
    const match = String(item.news_id || '').match(/(\d+)$/);
    return Math.max(m, match ? Number(match[1]) : 0);
  }, 0);
  return `NWS-${yr}-${String(maxNum + 1).padStart(3, '0')}`;
}

function renderNews(embeddedInAdmin = false) {
  const isPubRole = hasRole('PUBLISITI', 'SUPER_ADMIN');
  const activeTab = isPubRole ? ui.newsTab : 'portal';
  const sortedNews = [...state.news].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  const list = sortedNews.filter(n => ui.newsFilterKat === 'ALL' || n.kategori === ui.newsFilterKat);
  const tickerCount = state.news.filter(n => n.papar_ticker_led).length;

  return `
  <div class="space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">${embeddedInAdmin ? 'Kawalan Super Admin · Unit Publisiti & News Ticker LED' : isPubRole ? 'Ruang Khas Unit Publisiti · Terbit, Edit & Urus Berita' : 'Liputan Rasmi Harian'}</span>
        <h2 class="font-heading ${embeddedInAdmin ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-extrabold text-[#111318]">News Harian Kolokium</h2>
      </div>
      ${isPubRole ? `
        <div class="inline-flex rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm">
          <button onclick="ui.newsTab='cms'; renderChrome(); renderCurrentPage();" class="px-4 py-2 rounded-lg text-xs font-bold transition ${activeTab === 'cms' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Terbitkan &amp; Urus (CMS)</button>
          <button onclick="ui.newsTab='portal'; renderChrome(); renderCurrentPage();" class="px-4 py-2 rounded-lg text-xs font-bold transition ${activeTab === 'portal' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Senarai Berita Terbit (${state.news.length})</button>
        </div>
      ` : ''}
    </div>

    ${activeTab === 'cms' ? `
      <div class="grid lg:grid-cols-12 gap-6 items-start">
        <!-- KIRI: BORANG TERBITKAN BERITA BAHARU -->
        <form onsubmit="handlePublishNews(event)" class="lg:col-span-7 academic-card overflow-hidden">
          <div class="perak-tristripe"></div>
          <div class="p-6 space-y-4">
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 class="font-heading font-bold text-lg text-[#111318]">Terbitkan News Harian Baharu</h3>
                <p class="text-xs text-slate-500">Berita yang diterbitkan boleh diedit semula atau dipadam pada bila-bila masa.</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[11px] font-mono-code font-bold bg-amber-100 text-amber-950 whitespace-nowrap">${tickerCount} Aktif di LED</span>
            </div>
            <div class="grid sm:grid-cols-3 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Berita *</label>
                <input id="cms-tajuk" required type="text" placeholder="Contoh: Senarai Finalis Diumumkan!" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Kategori *</label>
                <select id="cms-kat" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white">
                  <option value="TERKINI">TERKINI</option>
                  <option value="PENGUMUMAN">PENGUMUMAN</option>
                  <option value="SOROTAN FOTO">SOROTAN FOTO</option>
                  <option value="KEPUTUSAN">KEPUTUSAN</option>
                </select>
              </div>
            </div>
            <div class="grid sm:grid-cols-3 gap-4">
              <div class="sm:col-span-2">
                <label class="block text-xs font-bold text-slate-700 mb-1">Ringkasan Pendek (Untuk Kad &amp; News Ticker LED) *</label>
                <input id="cms-ringkas" required type="text" placeholder="1 ayat ringkas..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Tema Warna Kad</label>
                <select id="cms-warna" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
                  ${NEWS_CARD_THEMES.map(t => `<option value="${t.value}">${t.label}</option>`).join('')}
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Kandungan Penuh *</label>
              <textarea id="cms-kandungan" required rows="4" placeholder="Tulis laporan berita penuh di sini..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"></textarea>
            </div>
            <div class="grid sm:grid-cols-2 gap-3">
              <label class="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-300 cursor-pointer text-xs font-bold text-amber-950">
                <input id="cms-ticker" type="checkbox" checked class="w-4 h-4 accent-[#111318]" />
                <span>Papar pada News Ticker LED</span>
              </label>
              <label class="flex items-center gap-2.5 p-3 rounded-xl bg-[#F8F7F4] border border-slate-200 cursor-pointer text-xs font-bold text-slate-700">
                <input id="cms-pinned" type="checkbox" class="w-4 h-4 accent-[#111318]" />
                <span>Sematkan di Atas (Pinned)</span>
              </label>
            </div>
            <div class="flex justify-end">
              <button type="submit" class="px-6 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm">Terbitkan Berita Sekarang</button>
            </div>
          </div>
        </form>

        <!-- KANAN: SENARAI BERITA TELAH DIHANTAR (EDIT PANTAS) -->
        <div class="lg:col-span-5 academic-card overflow-hidden">
          <div class="px-5 py-3.5 bg-[#111318] text-white flex items-center justify-between gap-2">
            <div>
              <h3 class="font-heading font-bold text-sm">Berita Telah Diterbitkan (${state.news.length})</h3>
              <p class="text-[11px] text-amber-300">Klik <strong>✎ Edit</strong> untuk menyunting berita yang telah dihantar.</p>
            </div>
            <button type="button" onclick="ui.newsTab='portal'; renderChrome(); renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-amber-200 whitespace-nowrap">Lihat Kad →</button>
          </div>
          <div class="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
            ${sortedNews.length ? sortedNews.map(n => `
              <div class="p-4 hover:bg-amber-50/40 transition space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-950 border border-amber-300">${esc(n.kategori)}</span>
                    ${n.pinned ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#111318] text-amber-300">PIN</span>` : ''}
                    ${n.papar_ticker_led ? `<span class="text-[10px] font-mono-code font-bold text-emerald-700">● LED</span>` : `<span class="text-[10px] font-mono-code text-slate-400">○ LED Off</span>`}
                  </div>
                  <span class="font-mono-code text-[10px] text-slate-400">${esc(n.news_id)}</span>
                </div>
                <div class="cursor-pointer" onclick="openNewsModal('${n.news_id}')">
                  <div class="font-heading font-bold text-sm text-[#111318] leading-snug hover:text-[#A16207]">${esc(n.tajuk)}</div>
                  <div class="text-[11px] text-slate-500 mt-0.5">${esc(n.tarikh)} · ${esc(n.penulis)}${n.dikemaskini_pada ? ` · <span class="text-[#A16207] font-semibold">Diedit ${esc(n.dikemaskini_pada)}</span>` : ''}</div>
                </div>
                <div class="flex items-center gap-1.5 pt-1">
                  <button type="button" onclick="openEditNewsModal('${n.news_id}')" class="px-2.5 py-1 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold">✎ Edit</button>
                  <button type="button" onclick="toggleNewsLedTicker('${n.news_id}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold ${n.papar_ticker_led ? 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}">LED: ${n.papar_ticker_led ? 'ON' : 'OFF'}</button>
                  <button type="button" onclick="confirmDeleteNews('${n.news_id}')" class="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold ml-auto">Padam</button>
                </div>
              </div>
            `).join('') : `
              <div class="p-8 text-center text-xs text-slate-400">Belum ada berita diterbitkan. Gunakan borang di sebelah kiri untuk menerbitkan berita pertama.</div>
            `}
          </div>
        </div>
      </div>
    ` : `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex flex-wrap gap-2">
          ${['ALL', 'TERKINI', 'PENGUMUMAN', 'SOROTAN FOTO', 'KEPUTUSAN'].map(k => `
            <button onclick="ui.newsFilterKat='${k}'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${ui.newsFilterKat === k ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-600 border-slate-300'}">${k === 'ALL' ? 'Semua' : k}</button>
          `).join('')}
        </div>
        ${isPubRole ? `
          <button onclick="ui.newsTab='cms'; renderChrome(); renderCurrentPage();" class="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold">+ Tulis Berita Baharu</button>
        ` : ''}
      </div>
      ${list.length ? `
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${list.map(n => `
            <article role="button" tabindex="0" onkeydown="handleCardKeydown(event, this)" onclick="openNewsModal('${n.news_id}')" class="academic-card academic-card-hover overflow-hidden cursor-pointer flex flex-col">
              <div class="h-32 bg-gradient-to-br ${n.warna_kad} p-4 flex flex-col justify-between relative overflow-hidden">
                <div class="absolute right-3 bottom-2 opacity-20">${KALUMPANG_SVG(72, '#FACC15')}</div>
                <div class="flex items-center justify-between relative z-10 gap-2">
                  <div class="flex items-center gap-1.5">
                    <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-[#111318]">${esc(n.kategori)}</span>
                    ${n.pinned ? `<span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-white/20 text-white">PIN</span>` : ''}
                  </div>
                  ${n.papar_ticker_led ? `<span class="text-[10px] text-amber-200 font-mono-code">● LED Ticker</span>` : ''}
                </div>
                <span class="text-xs text-white/85 font-mono-code relative z-10">${esc(n.tarikh)}${n.dikemaskini_pada ? ` · Diedit ${esc(n.dikemaskini_pada)}` : ''}</span>
              </div>
              <div class="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 class="font-heading font-bold text-base text-[#111318] leading-snug mb-1.5">${esc(n.tajuk)}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${esc(n.ringkasan)}</p>
                </div>
                <div class="space-y-2.5 pt-3 border-t border-slate-100">
                  <div class="flex items-center justify-between text-xs">
                    <span class="text-slate-500 truncate pr-2">${esc(n.penulis)}</span>
                    <span class="font-bold text-[#A16207] whitespace-nowrap">Baca →</span>
                  </div>
                  ${isPubRole ? `
                    <div onclick="event.stopPropagation()" class="flex items-center gap-1.5 pt-2 border-t border-dashed border-slate-200">
                      <button type="button" onclick="openEditNewsModal('${n.news_id}')" class="px-2.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold">✎ Edit</button>
                      <button type="button" onclick="toggleNewsLedTicker('${n.news_id}')" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold ${n.papar_ticker_led ? 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100' : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'}">LED: ${n.papar_ticker_led ? 'ON' : 'OFF'}</button>
                      <button type="button" onclick="confirmDeleteNews('${n.news_id}')" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold ml-auto">Padam</button>
                    </div>
                  ` : ''}
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `
        <div class="academic-card p-10 text-center text-sm text-slate-500">Tiada berita dalam kategori ini buat masa sekarang.</div>
      `}
    `}
  </div>`;
}

function handlePublishNews(e) {
  e.preventDefault();
  const user = getSsoUser();
  const newId = nextNewsId();
  const tajuk = document.getElementById('cms-tajuk').value.trim();
  const roleLabel = hasRole('SUPER_ADMIN') ? 'Super Admin' : 'Unit Publisiti';
  const warnaEl = document.getElementById('cms-warna');
  const pinnedEl = document.getElementById('cms-pinned');
  const newNewsItem = {
    news_id: newId,
    tarikh: `12 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`,
    kategori: document.getElementById('cms-kat').value,
    tajuk,
    ringkasan: document.getElementById('cms-ringkas').value.trim(),
    kandungan: document.getElementById('cms-kandungan').value.trim(),
    penulis: `${user.nama} (${roleLabel})`,
    papar_ticker_led: document.getElementById('cms-ticker').checked,
    pinned: pinnedEl ? pinnedEl.checked : false,
    warna_kad: warnaEl ? warnaEl.value : 'from-neutral-900 to-amber-900'
  };
  state.news.unshift(newNewsItem);
  recordAudit('PUBLISITI', 'TERBIT_NEWS', `Menerbitkan berita baharu ${newId}: "${tajuk}".`);
  notifyEmailNewsPublished(newNewsItem);
  ui.newsTab = 'portal';
  renderChrome();
  renderCurrentPage();
  showToast('Berita baharu diterbitkan! News Ticker di LED Dewan Besar turut dikemaskini.');
}

function openEditNewsModal(newsId) {
  if (!hasRole('PUBLISITI', 'SUPER_ADMIN')) return;
  const n = state.news.find(i => i.news_id === newsId);
  if (!n) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Sunting Berita Harian · ${esc(n.news_id)}</div>
        <h3 class="font-heading font-extrabold text-base">Edit Berita Terbitan</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveEditNewsModal(event, '${n.news_id}')" class="p-5 space-y-3.5 max-h-[80vh] overflow-y-auto">
      <div class="grid sm:grid-cols-3 gap-3">
        <div class="sm:col-span-2">
          <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Berita *</label>
          <input id="mn-tajuk" required type="text" value="${esc(n.tajuk)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kategori *</label>
          <select id="mn-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${['TERKINI', 'PENGUMUMAN', 'SOROTAN FOTO', 'KEPUTUSAN'].map(k => `<option value="${k}" ${n.kategori === k ? 'selected' : ''}>${k}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="grid sm:grid-cols-3 gap-3">
        <div class="sm:col-span-2">
          <label class="block text-xs font-bold text-slate-700 mb-1">Ringkasan Pendek (Kad &amp; News Ticker LED) *</label>
          <input id="mn-ringkas" required type="text" value="${esc(n.ringkasan)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tema Warna Kad</label>
          <select id="mn-warna" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${NEWS_CARD_THEMES.map(t => `<option value="${t.value}" ${n.warna_kad === t.value ? 'selected' : ''}>${t.label}</option>`).join('')}
          </select>
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Kandungan Penuh *</label>
        <textarea id="mn-kandungan" required rows="5" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs leading-relaxed">${esc(n.kandungan)}</textarea>
      </div>
      <div class="grid sm:grid-cols-2 gap-2.5">
        <label class="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950 cursor-pointer">
          <input id="mn-ticker" type="checkbox" ${n.papar_ticker_led ? 'checked' : ''} class="accent-[#111318]" />
          <span>Papar pada News Ticker Skrin LED</span>
        </label>
        <label class="flex items-center gap-2 p-3 rounded-xl bg-[#F8F7F4] border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer">
          <input id="mn-pinned" type="checkbox" ${n.pinned ? 'checked' : ''} class="accent-[#111318]" />
          <span>Sematkan di Atas (Pinned)</span>
        </label>
      </div>
      <div class="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <span class="text-[11px] text-slate-500">Asal: ${esc(n.tarikh)}</span>
        <div class="flex gap-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
          <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">Simpan Perubahan Berita</button>
        </div>
      </div>
    </form>
  `);
}

function saveEditNewsModal(e, newsId) {
  e.preventDefault();
  if (!hasRole('PUBLISITI', 'SUPER_ADMIN')) return;
  const n = state.news.find(i => i.news_id === newsId);
  if (!n) return;
  n.tajuk = document.getElementById('mn-tajuk').value.trim();
  n.kategori = document.getElementById('mn-kat').value;
  n.ringkasan = document.getElementById('mn-ringkas').value.trim();
  n.kandungan = document.getElementById('mn-kandungan').value.trim();
  n.warna_kad = document.getElementById('mn-warna').value;
  n.papar_ticker_led = document.getElementById('mn-ticker').checked;
  n.pinned = document.getElementById('mn-pinned').checked;
  n.dikemaskini_pada = formatNowTime();
  recordAudit('PUBLISITI', 'EDIT_NEWS', `Menyunting berita ${n.news_id}: "${n.tajuk}" (LED Ticker: ${n.papar_ticker_led ? 'ON' : 'OFF'}).`);
  closeModal();
  renderCurrentPage();
  showToast(`Berita "${n.tajuk}" berjaya dikemaskini ke Portal Awam & News Ticker LED!`);
}

function toggleNewsLedTicker(newsId) {
  if (!hasRole('PUBLISITI', 'SUPER_ADMIN')) return;
  const n = state.news.find(i => i.news_id === newsId);
  if (!n) return;
  n.papar_ticker_led = !n.papar_ticker_led;
  n.dikemaskini_pada = formatNowTime();
  recordAudit('PUBLISITI', 'TOGGLE_LED_NEWS', `Menukar status News Ticker LED bagi ${n.news_id} kepada ${n.papar_ticker_led ? 'ON' : 'OFF'}.`);
  renderCurrentPage();
  showToast(`News Ticker LED bagi "${n.tajuk}" kini ${n.papar_ticker_led ? 'DIAKTIFKAN (ON)' : 'DIMATIKAN (OFF)'}.`);
}

function confirmDeleteNews(newsId) {
  if (!hasRole('PUBLISITI', 'SUPER_ADMIN')) return;
  const n = state.news.find(i => i.news_id === newsId);
  if (!n) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Padam Berita Ini?</h3>
      <p class="text-xs text-slate-600 leading-relaxed">
        Berita <strong>"${esc(n.tajuk)}"</strong> (<span class="font-mono-code">${esc(n.news_id)}</span>) akan dikeluarkan serta-merta daripada Portal Awam dan Jalur Berita LED Dewan Besar.
      </p>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button onclick="deleteNewsNow('${n.news_id}')" class="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold">Ya, Padam Berita</button>
      </div>
    </div>
  `);
}

function deleteNewsNow(newsId) {
  if (!hasRole('PUBLISITI', 'SUPER_ADMIN')) return;
  const idx = state.news.findIndex(i => i.news_id === newsId);
  if (idx < 0) return;
  const removed = state.news.splice(idx, 1)[0];
  recordAudit('PUBLISITI', 'PADAM_NEWS', `Memadam berita ${removed.news_id}: "${removed.tajuk}".`);
  closeModal();
  renderCurrentPage();
  showToast(`Berita "${removed.tajuk}" telah dipadam.`, 'warn');
}

function openNewsModal(newsId) {
  const n = state.news.find(i => i.news_id === newsId);
  if (!n) return;
  const canManage = hasRole('PUBLISITI', 'SUPER_ADMIN');
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="bg-gradient-to-br ${n.warna_kad} text-white p-6 relative overflow-hidden">
      <div class="flex items-center justify-between mb-2">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-amber-400 text-[#111318]">${esc(n.kategori)}</span>
          ${n.papar_ticker_led ? `<span class="text-[11px] text-amber-200 font-mono-code">● LED Ticker</span>` : ''}
        </div>
        <button onclick="closeModal()" class="p-1 text-white">✕</button>
      </div>
      <h3 class="font-heading font-extrabold text-xl leading-snug">${esc(n.tajuk)}</h3>
      <div class="text-xs text-white/80 mt-2 font-mono-code">${esc(n.tarikh)} · Oleh ${esc(n.penulis)}${n.dikemaskini_pada ? ` · Dikemaskini ${esc(n.dikemaskini_pada)}` : ''}</div>
    </div>
    <div class="p-6 space-y-4 text-sm text-slate-700 leading-relaxed">
      <p class="font-semibold text-[#111318]">${esc(n.ringkasan)}</p>
      <p>${esc(n.kandungan)}</p>
      <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        ${canManage ? `
          <div class="flex items-center gap-2">
            <button onclick="openEditNewsModal('${n.news_id}')" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold">✎ Edit Berita</button>
            <button onclick="confirmDeleteNews('${n.news_id}')" class="px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold">Padam</button>
          </div>
        ` : '<span></span>'}
        <button onclick="closeModal()" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-bold">Tutup</button>
      </div>
    </div>
  `);
}

// ==========================================================================
// MODUL 7: CHATBOT KOLOKIUM (GEMINI API + KERTAS KONSEP + ESKALASI PEGAWAI)
// ==========================================================================
function renderChatbotPage() {
  return `
  <div class="grid lg:grid-cols-12 gap-6 view-enter">
    <div class="lg:col-span-8 academic-card overflow-hidden flex flex-col h-[620px]">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          ${KALUMPANG_SVG(30, '#FACC15')}
          <div>
            <h2 class="font-heading font-extrabold text-base">ChatBot ${esc(state.edisiAktif.nama_program)}</h2>
            <p class="text-xs text-amber-300">Dijanakan oleh Gemini API · Berpandukan Kertas Konsep Rasmi</p>
          </div>
        </div>
        <span class="text-[11px] font-mono-code px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">● Online</span>
      </div>
      <div id="chatbot-page-messages" class="flex-1 overflow-y-auto p-5 space-y-4 bg-[#F8F7F4]"></div>
      <div class="px-4 py-2.5 bg-white border-t border-slate-200 flex gap-2 overflow-x-auto">
        ${[
          'Apakah format pemarkahan 50/50 pusingan akhir?',
          'Di mana lokasi Venue Inovasi & Kajian Tindakan?',
          'Bagaimana cara tonton YouTube Live venue?',
          'Boleh tukar ahli kumpulan selepas tarikh tutup?'
        ].map(q => `<button onclick="sendChatbotMessage('${q}', false)" class="text-xs px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300/70 whitespace-nowrap font-medium">${q}</button>`).join('')}
      </div>
      <form onsubmit="handlePageChatSubmit(event)" class="p-3.5 bg-white border-t border-slate-200 flex gap-2">
        <input id="chatbot-page-input" type="text" placeholder="Taip soalan anda..." class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400" />
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] text-amber-300 font-bold text-sm">Hantar</button>
      </form>
    </div>

    <div class="lg:col-span-4 academic-card p-5 space-y-3 h-fit">
      <div class="flex items-center gap-2 text-[#A16207] text-xs font-bold uppercase tracking-wider">
        ${KALUMPANG_SVG(18, '#A16207')}
        <span>Direktori Pegawai Bertanggungjawab</span>
      </div>
      <div class="space-y-2.5">
        ${state.pegawai.map(pg => `
          <div class="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-1.5">
            <div class="text-[11px] font-bold text-[#A16207]">${esc(pg.skop)}</div>
            <div class="font-heading font-bold text-xs text-[#111318]">${esc(pg.nama)}</div>
            <div class="text-[11px] text-slate-500">${esc(pg.jawatan)}</div>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <a href="https://wa.me/${pg.whatsapp}?text=${encodeURIComponent('Salam Tuan/Puan, saya ada pertanyaan mengenai Kolokium.')}" target="_blank" rel="noopener" class="py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold text-center">💬 WhatsApp</a>
              <a href="mailto:${pg.email}" class="py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-bold text-center">✉️ E-mel</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>`;
}

function toggleChatbotDrawer(force) {
  ui.chatbotDrawerOpen = typeof force === 'boolean' ? force : !ui.chatbotDrawerOpen;
  const drawer = document.getElementById('chatbot-drawer');
  if (ui.chatbotDrawerOpen) { drawer.classList.remove('hidden'); renderChatMessages(); }
  else drawer.classList.add('hidden');
  refreshIcons();
}

function handleDrawerChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById('chatbot-drawer-input');
  if (!inp || !inp.value.trim()) return;
  const t = inp.value.trim(); inp.value = '';
  sendChatbotMessage(t, true);
}

function handlePageChatSubmit(e) {
  e.preventDefault();
  const inp = document.getElementById('chatbot-page-input');
  if (!inp || !inp.value.trim()) return;
  const t = inp.value.trim(); inp.value = '';
  sendChatbotMessage(t, false);
}

function generateGeminiMockReply(question) {
  const q = question.toLowerCase();

  // Semak Pangkalan Pengetahuan FAQ Dinamik (diurus oleh Super Admin) terlebih dahulu!
  if (Array.isArray(state.chatbotFaq)) {
    for (const faq of state.chatbotFaq) {
      const kws = String(faq.kata_kunci || '').toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
      if (kws.length && kws.some(kw => q.includes(kw))) {
        return {
          text: faq.jawapan,
          source: faq.rujukan || 'Kertas Konsep (FAQ Super Admin)',
          pegawai: null
        };
      }
    }
  }

  if (q.includes('50') || q.includes('markah') || q.includes('penjurian') || q.includes('akhir') || q.includes('rubrik')) {
    return {
      text: `Berdasarkan **Kertas Konsep (Seksyen 6: Format Penjurian)**:\n• Setiap peserta dinilai secara purata oleh panel juri (**Ketua Juri, Juri 2, Juri 3** & seterusnya).\n• Peserta **Top-K setiap kategori** mara ke Pusingan Akhir.\n• Markah muktamad dikira **${state.edisiAktif.berat_awal_pct}% Pusingan Awal + ${state.edisiAktif.berat_akhir_pct}% Pusingan Akhir**.`,
      source: 'Kertas Konsep · Seksyen 6',
      pegawai: null
    };
  }
  if (q.includes('venue') || q.includes('lokasi') || q.includes('dewan') || q.includes('youtube') || q.includes('live') || q.includes('tonton')) {
    return {
      text: `Berdasarkan **Kertas Konsep (Seksyen 4: Venue & Siaran Langsung)**:\n• **Venue 6 (Inovasi):** Dewan Besar.\n• **Venue 1–5 (Kajian Tindakan):** Bilik Seminar Kalumpang 1–5.\n• Semua sesi disiarkan melalui **YouTube Live (Unlisted)** di halaman **Live Kolokium**. Pengunjung awam cuma perlu klik venue & isi **popup kehadiran ringkas** untuk menonton dengan audio.`,
      source: 'Kertas Konsep · Seksyen 4',
      pegawai: null
    };
  }
  if ((q.includes('daftar') || q.includes('syarat') || q.includes('had') || q.includes('tarikh')) && !q.includes('tukar') && !q.includes('selepas')) {
    return {
      text: `Berdasarkan **Kertas Konsep (Seksyen 3: Penyertaan)**:\n• Pendaftaran dibuka sehingga **${state.edisiAktif.tarikh_tutup_daftar}** dengan had maksimum **${state.edisiAktif.maks_ahli} orang ahli kumpulan**.`,
      source: 'Kertas Konsep · Seksyen 3',
      pegawai: null
    };
  }
  const findPegawai = (keywords, fallbackIdx) => {
    const found = state.pegawai.find(pg => {
      const hay = `${pg.skop} ${pg.jawatan} ${pg.nama}`.toLowerCase();
      return keywords.some(kw => hay.includes(kw));
    });
    return found || state.pegawai[fallbackIdx] || state.pegawai[state.pegawai.length - 1] || state.pegawai[0] || null;
  };
  let peg = findPegawai(['umum', 'surat', 'sijil', 'kewangan'], 3);
  if (q.includes('tukar') || q.includes('ahli') || q.includes('pendaftaran') || q.includes('daftar')) peg = findPegawai(['pendaftaran', 'ahli', 'bahan'], 0);
  else if (q.includes('juri') || q.includes('rayuan') || q.includes('markah')) peg = findPegawai(['penjurian', 'juri', 'rubrik'], 1);
  else if (q.includes('teknikal') || q.includes('suara') || q.includes('video') || q.includes('youtube') || q.includes('live')) peg = findPegawai(['teknikal', 'youtube', 'venue', 'siaran'], 2);

  return {
    text: `Perkara ini di luar maklumat standard dalam **Kertas Konsep Program**. Sila berhubung terus dengan pegawai berkenaan di bawah melalui **WhatsApp** atau **E-mel**:`,
    source: 'Eskalasi Pegawai Rasmi (Gemini Guardrail)',
    pegawai: peg
  };
}

function sendChatbotMessage(text) {
  ui.chatHistory.push({ sender: 'user', text, time: formatNowTime() });
  renderChatMessages();
  setTimeout(() => {
    const reply = generateGeminiMockReply(text);
    ui.chatHistory.push({ sender: 'bot', text: reply.text, source: reply.source, pegawai: reply.pegawai, time: formatNowTime() });
    renderChatMessages();
  }, 350);
}

function formatChatMarkdown(text) {
  return esc(text).replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#111318]">$1</strong>').replace(/\n/g, '<br/>');
}

function renderChatMessages() {
  const html = ui.chatHistory.map(m => {
    if (m.sender === 'user') {
      return `<div class="flex justify-end"><div class="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#111318] text-white px-3.5 py-2.5 text-xs sm:text-sm shadow-sm"><div>${esc(m.text)}</div><div class="text-[10px] text-amber-300/80 text-right mt-1 font-mono-code">${esc(m.time)}</div></div></div>`;
    }
    const pg = m.pegawai;
    return `
      <div class="flex justify-start">
        <div class="max-w-[92%] rounded-2xl rounded-tl-sm bg-white border border-[#E5E2DA] px-4 py-3 text-xs sm:text-sm text-slate-700 shadow-sm space-y-2.5">
          <div class="leading-relaxed">${formatChatMarkdown(m.text)}</div>
          ${pg ? `
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-300 space-y-2">
              <div class="text-[10px] font-bold uppercase tracking-wider text-amber-900">Pegawai Disyorkan · ${esc(pg.skop)}</div>
              <div>
                <div class="font-heading font-bold text-xs text-[#111318]">${esc(pg.nama)}</div>
                <div class="text-[11px] text-slate-600">${esc(pg.jawatan)}</div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <a href="https://wa.me/${pg.whatsapp}?text=${encodeURIComponent('Salam Tuan/Puan, saya ingin bertanya lanjut mengenai Kolokium.')}" target="_blank" rel="noopener" class="py-2 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold flex items-center justify-center whitespace-nowrap">💬 WhatsApp</a>
                <a href="mailto:${pg.email}" class="py-2 px-2 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-bold flex items-center justify-center whitespace-nowrap">✉️ E-mel</a>
              </div>
            </div>
          ` : ''}
          <div class="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-100">
            <span>✦ ${esc(m.source || 'Gemini API')}</span>
            <span class="font-mono-code">${esc(m.time)}</span>
          </div>
        </div>
      </div>`;
  }).join('');

  ['chatbot-drawer-messages', 'chatbot-page-messages'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.innerHTML = html; el.scrollTop = el.scrollHeight; }
  });
}

// ==========================================================================
// PANEL KETUA URUSETIA (STATISTIK · PEMBETULAN PENDAFTARAN · KEPUTUSAN & PROGRESS JURI)
// ==========================================================================
function renderKetuaUrusetiaWorkspace(embeddedInAdmin = false) {
  if (!hasRole('KETUA_URUSETIA', 'SUPER_ADMIN')) {
    return renderSsoGate(
      'Panel Ketua Urusetia Kolokium',
      'Ruang khas Ketua Urusetia untuk memantau statistik pendaftaran, membuat pembetulan rekod peserta, menyemak progress juri dan memperoleh keputusan rasmi.',
      ['ketua_urusetia', 'admin']
    );
  }

  const kuPendingMc = getKetuaUrusetiaPendingMcCount();
  const kuQueuedEmail = (state.emailLogs || []).filter(l => l.status === 'BARIS_GILIR').length;
  const effectiveTab = embeddedInAdmin && (ui.kuTab === 'tindakan' || ui.kuTab === 'keputusan' || ui.kuTab === 'emel') ? 'stats' : ui.kuTab;

  return `
  <div class="space-y-6 view-enter">
    ${!embeddedInAdmin ? `
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Ruang Khas Ketua Urusetia · Fokus Operasi, Data &amp; Serahan MC</span>
            <span class="text-[11px] font-mono-code px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 font-bold">KETUA URUSETIA</span>
          </div>
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-1">
            ${effectiveTab === 'tindakan'
              ? 'Dashboard Tindakan &amp; Cetakan Keputusan Rasmi untuk MC'
              : effectiveTab === 'stats'
                ? 'Statistik Dashboard Program'
                : effectiveTab === 'peserta'
                  ? 'Senarai Pendaftaran &amp; Pembetulan Peserta'
                  : effectiveTab === 'emel'
                    ? 'Log &amp; Pusat Notifikasi E-mel Rasmi'
                    : 'Progress Penjurian &amp; Keputusan Rasmi (50/50)'}
          </h2>
        </div>
        <div class="inline-flex flex-wrap rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
          <button onclick="ui.kuTab='tindakan'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${effectiveTab === 'tindakan' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
            <span>Tindakan &amp; Cetak MC</span>
            ${kuPendingMc > 0 ? `<span class="balloon-badge">${kuPendingMc}</span>` : ''}
          </button>
          <button onclick="ui.kuTab='stats'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${effectiveTab === 'stats' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Statistik</button>
          <button onclick="ui.kuTab='peserta'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${effectiveTab === 'peserta' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Pendaftaran (${state.peserta.length})</button>
          <button onclick="ui.kuTab='keputusan'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${effectiveTab === 'keputusan' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Keputusan &amp; Progress Juri</button>
          <button onclick="ui.kuTab='emel'; renderChrome(); renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${effectiveTab === 'emel' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
            <span>Log E-mel (${(state.emailLogs || []).length})</span>
            ${kuQueuedEmail > 0 ? `<span class="balloon-badge">${kuQueuedEmail}</span>` : ''}
          </button>
        </div>
      </div>
    ` : `
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Akses Penuh Super Admin · Modul Ketua Urusetia</span>
          <h3 class="font-heading text-xl font-extrabold text-[#111318]">Statistik Dashboard &amp; Pembetulan Pendaftaran Peserta</h3>
        </div>
        <div class="inline-flex rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
          <button onclick="ui.kuTab='stats'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-lg text-xs font-bold ${effectiveTab === 'stats' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Statistik Dashboard</button>
          <button onclick="ui.kuTab='peserta'; renderCurrentPage();" class="px-3.5 py-1.5 rounded-lg text-xs font-bold ${effectiveTab === 'peserta' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">Senarai &amp; Pembetulan (${state.peserta.length})</button>
        </div>
      </div>
    `}

    ${effectiveTab === 'tindakan' && !embeddedInAdmin ? renderKetuaUrusetiaActionDashboard() : ''}
    ${effectiveTab === 'stats' ? renderKuStatsTab() : ''}
    ${effectiveTab === 'peserta' ? renderKuPesertaTab() : ''}
    ${effectiveTab === 'keputusan' && !embeddedInAdmin ? renderKuKeputusanTab() : ''}
    ${effectiveTab === 'emel' && !embeddedInAdmin ? renderEmailNotificationCenter(true) : ''}
  </div>`;
}

function renderKuStatsTab() {
  const totalP = state.peserta.length;
  const lulusP = state.peserta.filter(p => p.status_semakan === 'DILULUSKAN').length;
  const tungguP = state.peserta.filter(p => p.status_semakan !== 'DILULUSKAN').length;
  const finalisTotal = state.peserta.filter(p => p.layak_akhir).length;
  const finalisHadir = state.peserta.filter(p => p.layak_akhir && p.hadir_akhir).length;
  const judges = getAppointedJudges();
  const totalSlots = totalP * Math.max(1, judges.length);
  const doneSlots = state.peserta.reduce((s, p) => s + p.markah_awal_juri.length, 0);
  const judgePct = totalSlots ? Math.min(100, Math.round((doneSlots / totalSlots) * 100)) : 0;

  // Pecahan kehadiran pengunjung mengikut Negeri (Satu Malaysia)
  const negeriCounts = {};
  state.kehadiranVenue.forEach(k => {
    const n = k.negeri || 'TIDAK DINYATAKAN';
    negeriCounts[n] = (negeriCounts[n] || 0) + 1;
  });

  return `
  <div class="space-y-6">
    <!-- 4 Kad KPI Utama -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="academic-card p-5 border-t-4 border-[#111318]">
        <div class="text-[11px] font-bold uppercase text-[#A16207]">Jumlah Pendaftaran</div>
        <div class="font-mono-code text-3xl font-extrabold text-[#111318] mt-1">${totalP}</div>
        <div class="text-xs text-slate-600 mt-1"><span class="text-emerald-700 font-bold">${lulusP} Diluluskan</span> · <span class="text-amber-700 font-bold">${tungguP} Semakan</span></div>
      </div>
      <div class="academic-card p-5 border-t-4 border-amber-400">
        <div class="text-[11px] font-bold uppercase text-[#A16207]">Progress Penjurian Awal</div>
        <div class="font-mono-code text-3xl font-extrabold text-[#111318] mt-1">${judgePct}%</div>
        <div class="w-full h-2 rounded-full bg-slate-200 mt-2 overflow-hidden"><div class="h-full bg-amber-400" style="width:${judgePct}%"></div></div>
      </div>
      <div class="academic-card p-5 border-t-4 border-emerald-600">
        <div class="text-[11px] font-bold uppercase text-emerald-700">Kehadiran Finalis (Akhir)</div>
        <div class="font-mono-code text-3xl font-extrabold text-[#111318] mt-1">${finalisHadir}<span class="text-base text-slate-400"> / ${finalisTotal}</span></div>
        <div class="text-xs text-slate-600 mt-1">Telah lapor diri hari kejadian</div>
      </div>
      <div class="academic-card p-5 border-t-4 border-sky-600">
        <div class="text-[11px] font-bold uppercase text-sky-800">Kehadiran Pengunjung Live</div>
        <div class="font-mono-code text-3xl font-extrabold text-[#111318] mt-1">${state.kehadiranVenue.length}</div>
        <div class="text-xs text-slate-600 mt-1">Sedia e-Sijil (${Object.keys(negeriCounts).length} Negeri)</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-12 gap-6">
      <!-- Pecahan Mengikut Kategori -->
      <div class="lg:col-span-6 academic-card p-5 space-y-4">
        <div class="flex items-center justify-between">
          <h3 class="font-heading font-bold text-base text-[#111318]">Pecahan Penyertaan Mengikut Kategori</h3>
          <button onclick="ui.kuTab='peserta'; renderCurrentPage();" class="text-xs font-bold text-[#A16207] hover:underline">Lihat Senarai →</button>
        </div>
        <div class="space-y-3">
          ${state.kategori.map(k => {
            const cnt = state.peserta.filter(p => p.kategori_id === k.kategori_id).length;
            const pct = totalP ? Math.round((cnt / totalP) * 100) : 0;
            const fin = state.peserta.filter(p => p.kategori_id === k.kategori_id && p.layak_akhir).length;
            return `
              <div class="space-y-1">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-[#111318]"><span class="font-mono-code text-[#A16207]">${esc(k.kod)}</span> · ${esc(k.nama)}</span>
                  <span class="font-mono-code font-bold">${cnt} penyertaan (${pct}%) · ${fin} Finalis</span>
                </div>
                <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div class="h-full rounded-full bg-[#111318]" style="width:${pct}%"></div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>

      <!-- Pecahan Mengikut Venue & Pengunjung Mengikut Negeri -->
      <div class="lg:col-span-6 academic-card p-5 space-y-4">
        <h3 class="font-heading font-bold text-base text-[#111318]">Agihan Peserta Mengikut Venue</h3>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          ${state.venues.map(v => {
            const cnt = state.peserta.filter(p => p.venue_awal_id === v.venue_id).length;
            return `
              <div class="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
                <div class="font-mono-code text-[11px] font-extrabold text-[#A16207]">${esc(v.kod)}</div>
                <div class="font-mono-code text-xl font-extrabold text-[#111318]">${cnt} <span class="text-[11px] font-normal text-slate-500">peserta</span></div>
                <div class="text-[10px] text-slate-500 truncate">${esc(v.lokasi)}</div>
              </div>`;
          }).join('')}
        </div>

        <div class="pt-3 border-t border-slate-100">
          <div class="text-xs font-bold text-[#111318] mb-2">Kehadiran Pengunjung Awam Mengikut Negeri (Satu Malaysia):</div>
          <div class="flex flex-wrap gap-1.5">
            ${Object.entries(negeriCounts).map(([neg, cnt]) => `
              <span class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-950">${esc(neg)}: ${cnt}</span>
            `).join('')}
          </div>
        </div>
      </div>
    </div>

  </div>`;
}

function getKuFilteredPeserta() {
  return state.peserta.filter(p => {
    if (ui.kuFilterKat !== 'ALL' && p.kategori_id !== ui.kuFilterKat) return false;
    if (ui.kuFilterStatus !== 'ALL' && p.status_semakan !== ui.kuFilterStatus) return false;
    if (ui.kuQuery) {
      const q = ui.kuQuery.toLowerCase();
      if (!`${p.peserta_id} ${p.nama_ketua} ${p.organisasi} ${p.tajuk}`.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function renderKuPesertaRowsHtml() {
  const list = getKuFilteredPeserta();
  if (!list.length) {
    return `<tr><td colspan="6" class="px-4 py-8 text-center text-slate-500">Tiada rekod peserta sepadan.</td></tr>`;
  }
  return list.map(p => {
    const kat = getKategori(p.kategori_id);
    const v = getVenue(p.venue_awal_id);
    const stMeta = getStatusSemakanMeta(p.status_semakan);

    return `
      <tr class="${p.status_semakan === 'DIBATALKAN' ? 'bg-red-50/40' : 'bg-white'} hover:bg-amber-50/40 transition">
        <td data-label="ID & Kategori" class="px-4 py-3 whitespace-nowrap">
          <div class="font-mono-code text-xs font-extrabold text-[#A16207]">${esc(p.peserta_id)}</div>
          <span class="inline-block mt-0.5 px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code text-[10px] font-bold">${esc(kat.kod)}</span>
        </td>
        <td data-label="Pembentang & Sekolah" class="px-4 py-3">
          <div class="font-bold ${p.status_semakan === 'DIBATALKAN' || p.status_semakan === 'TARIK_DIRI' ? 'line-through text-slate-500' : 'text-[#111318]'}">${esc(p.nama_ketua)}</div>
          <div class="text-[11px] text-slate-500">${esc(p.organisasi)}</div>
          ${p.ahli && p.ahli.length ? `<div class="text-[10px] text-slate-400">Ahli: ${esc(p.ahli.join(', '))}</div>` : ''}
        </td>
        <td data-label="Tajuk Pembentangan" class="px-4 py-3 max-w-xs">
          <div class="font-semibold text-[#111318] line-clamp-2">${esc(p.tajuk)}</div>
        </td>
        <td data-label="Venue & Giliran" class="px-4 py-3 whitespace-nowrap">
          <div class="font-mono-code font-bold text-xs text-[#111318]">${esc(v ? v.kod : p.venue_awal_id)}</div>
          <div class="text-[10px] text-slate-500">Giliran #${p.giliran_awal || '-'}</div>
        </td>
        <td data-label="Status Semakan" class="px-4 py-3 max-w-[230px]">
          <span class="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold whitespace-nowrap ${stMeta.badge}">${stMeta.icon} ${esc(stMeta.label)}</span>
          ${p.layak_akhir ? `<div class="text-[10px] font-bold text-amber-800 mt-0.5">★ Finalis ${p.hadir_akhir ? '(✔ Hadir)' : ''}</div>` : ''}
          ${p.catatan_status ? `<div class="text-[10px] mt-1 leading-snug ${p.status_semakan === 'DIBATALKAN' ? 'text-red-700 font-semibold' : p.status_semakan === 'PERLU_KEMASKINI' ? 'text-sky-800 font-semibold' : 'text-slate-600'} line-clamp-2">${esc(p.catatan_status)}</div>` : ''}
        </td>
        <td data-label="Tindakan" class="px-4 py-3 whitespace-nowrap text-right">
          <button onclick="openKuEditPesertaModal('${p.peserta_id}')" class="px-3 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold transition">
            ✎ Pembetulan
          </button>
        </td>
      </tr>`;
  }).join('');
}

function updateKuPesertaTableOnly() {
  const tbody = document.getElementById('ku-peserta-tbody');
  if (tbody) tbody.innerHTML = renderKuPesertaRowsHtml();
}

function renderKuPesertaTab() {
  return `
  <div class="space-y-4">
    <!-- Bar Carian & Penapis -->
    <div class="academic-card p-4 grid sm:grid-cols-2 lg:grid-cols-12 gap-3">
      <div class="lg:col-span-5 relative">
        <input type="text" value="${esc(ui.kuQuery)}" oninput="ui.kuQuery=this.value; updateKuPesertaTableOnly();" placeholder="Cari ID, nama peserta, sekolah atau tajuk..." class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400" />
        <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-2.5"></i>
      </div>
      <select onchange="ui.kuFilterKat=this.value; updateKuPesertaTableOnly();" class="lg:col-span-3 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
        <option value="ALL">Semua Kategori</option>
        ${state.kategori.map(k => `<option value="${k.kategori_id}" ${ui.kuFilterKat === k.kategori_id ? 'selected' : ''}>${esc(k.nama)}</option>`).join('')}
      </select>
      <select onchange="ui.kuFilterStatus=this.value; updateKuPesertaTableOnly();" class="lg:col-span-2 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold bg-white">
        <option value="ALL">Semua Status</option>
        <option value="DILULUSKAN" ${ui.kuFilterStatus === 'DILULUSKAN' ? 'selected' : ''}>Diluluskan</option>
        <option value="MENUNGGU" ${ui.kuFilterStatus === 'MENUNGGU' ? 'selected' : ''}>Menunggu</option>
        <option value="PERLU_KEMASKINI" ${ui.kuFilterStatus === 'PERLU_KEMASKINI' ? 'selected' : ''}>Perlu Dikemaskini</option>
        <option value="TARIK_DIRI" ${ui.kuFilterStatus === 'TARIK_DIRI' ? 'selected' : ''}>Tarik Diri</option>
        <option value="DIBATALKAN" ${ui.kuFilterStatus === 'DIBATALKAN' ? 'selected' : ''}>Dibatalkan Penyertaan</option>
      </select>
      <button type="button" onclick="exportPesertaCsv()" class="lg:col-span-2 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold transition">⬇ Eksport CSV</button>
    </div>

    <!-- Jadual Senarai & Pembetulan Pendaftaran -->
    <div class="academic-card overflow-hidden">
      <div class="px-5 py-3.5 bg-[#111318] text-white flex items-center justify-between">
        <h3 class="font-heading font-bold text-sm">Senarai Pendaftaran Peserta Kolokium (${state.peserta.length} Penyertaan)</h3>
        <span class="text-xs text-amber-300">Klik ✎ Pembetulan untuk sunting maklumat, status atau agihan venue</span>
      </div>
      <div class="overflow-x-auto">
        <table class="mobile-stacked-table w-full text-left text-xs">
          <thead class="bg-[#F8F7F4] text-slate-600 uppercase text-[11px] border-b border-slate-200">
            <tr>
              <th class="px-4 py-3">ID &amp; Kat</th>
              <th class="px-4 py-3">Pembentang &amp; Sekolah</th>
              <th class="px-4 py-3">Tajuk Pembentangan</th>
              <th class="px-4 py-3">Venue &amp; Giliran</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-right">Tindakan</th>
            </tr>
          </thead>
          <tbody id="ku-peserta-tbody" class="divide-y divide-slate-100">
            ${renderKuPesertaRowsHtml()}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function openKuEditPesertaModal(pesertaId) {
  const p = getPeserta(pesertaId);
  if (!p) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Pembetulan Rekod Pendaftaran · Ketua Urusetia</div>
        <h3 class="font-heading font-extrabold text-base">Sunting Peserta ${esc(p.peserta_id)}</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveKuEditPeserta(event, '${p.peserta_id}')" class="p-5 space-y-3.5">
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Nama Penuh Ketua Pembentang *</label>
          <input id="ku-e-nama" required type="text" value="${esc(p.nama_ketua)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Sekolah / Organisasi *</label>
          <input id="ku-e-org" required type="text" value="${esc(p.organisasi)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Ahli Kumpulan (pisahkan dengan koma)</label>
        <input id="ku-e-ahli" type="text" value="${esc((p.ahli || []).join(', '))}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Tajuk Pembentangan *</label>
        <input id="ku-e-tajuk" required type="text" value="${esc(p.tajuk)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
      </div>
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kategori</label>
          <select id="ku-e-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${state.kategori.map(k => `<option value="${k.kategori_id}" ${p.kategori_id === k.kategori_id ? 'selected' : ''}>${esc(k.nama)}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Agihan Venue Awal</label>
          <select id="ku-e-venue" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${state.venues.map(v => `<option value="${v.venue_id}" ${p.venue_awal_id === v.venue_id ? 'selected' : ''}>${esc(v.kod)} (${esc(v.lokasi)})</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Status Semakan</label>
          <select id="ku-e-status" onchange="onStatusSemakanSelectChange('ku-e', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-bold">
            ${Object.keys(STATUS_SEMAKAN_META).map(st => `<option value="${st}" ${p.status_semakan === st ? 'selected' : ''}>${STATUS_SEMAKAN_META[st].icon} ${STATUS_SEMAKAN_META[st].label}</option>`).join('')}
          </select>
        </div>
      </div>
      <div id="ku-e-catatan-wrap">
        ${renderStatusReasonFieldsHtml('ku-e', p.status_semakan, p.catatan_status || '')}
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Giliran &amp; Slot Masa</label>
          <input id="ku-e-slot" type="text" value="${esc(p.masa_slot || '')}" placeholder="10:10 – 10:30 AM" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono-code" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Akses Repositari</label>
          <select id="ku-e-repo" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white">
            ${['AWAM', 'TERHAD_SSO', 'EMBARGO_INOVASI'].map(r => `<option value="${r}" ${p.persetujuan_repositari === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">Simpan Pembetulan</button>
      </div>
    </form>
  `);
}

function saveKuEditPeserta(e, pesertaId) {
  e.preventDefault();
  const p = getPeserta(pesertaId);
  if (!p) return;
  const newStatus = document.getElementById('ku-e-status').value;
  const catatan = (document.getElementById('ku-e-catatan')?.value || '').trim();
  const meta = getStatusSemakanMeta(newStatus);
  if (meta.needsReason && !catatan) {
    showToast(`Catatan adalah WAJIB diisi bagi status "${meta.label}". Sila nyatakan sebab atau perkara yang perlu dikemaskini.`, 'error');
    document.getElementById('ku-e-catatan')?.focus();
    return;
  }

  const user = getSsoUser();
  const oldStatus = p.status_semakan;
  const oldCatatan = p.catatan_status || '';
  p.nama_ketua = document.getElementById('ku-e-nama').value.trim();
  p.organisasi = document.getElementById('ku-e-org').value.trim();
  const nextAhliNames = document.getElementById('ku-e-ahli').value.split(',').map(s => s.trim()).filter(Boolean);
  const existingMap = {};
  (p.ahli_detail || []).forEach(a => {
    if (a && a.nama) existingMap[a.nama.trim().toLowerCase()] = a;
  });
  p.ahli = nextAhliNames;
  p.ahli_detail = nextAhliNames.map(nm => {
    const prev = existingMap[nm.toLowerCase()];
    return prev ? { nama: nm, email: prev.email || '', gambar_url: prev.gambar_url || '' } : { nama: nm, email: '', gambar_url: '' };
  });
  p.tajuk = document.getElementById('ku-e-tajuk').value.trim();
  p.kategori_id = document.getElementById('ku-e-kat').value;
  p.venue_awal_id = document.getElementById('ku-e-venue').value;
  p.status_semakan = newStatus;
  p.catatan_status = catatan;
  p.status_dikemaskini_oleh = `${user.nama} (${hasRole('SUPER_ADMIN') ? 'Super Admin' : 'Ketua Urusetia'})`;
  p.status_dikemaskini_masa = `12 Ogos ${state.edisiAktif.tahun} · ${formatNowTime()}`;
  if (newStatus === 'DIBATALKAN' || newStatus === 'TARIK_DIRI') {
    p.layak_akhir = false;
    p.hadir_akhir = false;
  }
  p.masa_slot = document.getElementById('ku-e-slot').value.trim();
  p.persetujuan_repositari = document.getElementById('ku-e-repo').value;

  syncParticipantSsoAccounts(p);
  recordAudit('KETUA_URUSETIA', 'PEMBETULAN_PENDAFTARAN', `Membetulkan rekod ${p.peserta_id} (${p.nama_ketua} · ${meta.label}${catatan ? ` · Catatan: ${catatan}` : ''}).`);
  if (oldStatus !== newStatus || (catatan && catatan !== oldCatatan)) {
    notifyEmailStatusChanged(p, oldStatus, p.status_dikemaskini_oleh);
  }
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Rekod ${p.peserta_id} (${meta.label}) berjaya disimpan & direkod dalam Audit Log!`, newStatus === 'DIBATALKAN' || newStatus === 'TARIK_DIRI' ? 'warn' : 'ok');
}

function renderKuKeputusanTab() {
  return `
  <div class="space-y-4">
    <div class="p-4 rounded-xl bg-amber-50 border border-amber-300 flex flex-wrap items-center justify-between gap-3">
      <div class="text-xs text-amber-950">
        <strong>Paparan Langsung Keputusan &amp; Progress Penjurian:</strong> Ketua Urusetia menerima keputusan penjurian dan status kemajuan semua juri secara masa nyata untuk persediaan majlis penutupan &amp; hadiah.
      </div>
      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button type="button" onclick="exportKeputusan5050Csv()" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition">
          ⬇ Eksport Keputusan 50/50 (CSV)
        </button>
        <button type="button" onclick="exportKehadiranVenueCsv('')" class="px-3.5 py-2 rounded-xl bg-white hover:bg-amber-100 border border-[#111318] text-[#111318] text-xs font-extrabold transition">
          ⬇ Eksport Semua Kehadiran (CSV)
        </button>
      </div>
    </div>
    ${renderKetuaJuriProgressPanel()}
  </div>`;
}

// ==========================================================================
// PAKEJ C: ENJIN EKSPORT CSV SEBENAR (UTF-8 BOM MESRA EXCEL & DATA E-SIJIL)
// ==========================================================================
// Kalis CSV Formula Injection (SEC-03: neutralkan sel bermula dengan =, +, -, @, Tab, CR)
function csvEscapeCell(val) {
  let s = String(val ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  return /[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

function downloadCsvFile(filename, headers, rows) {
  const lines = [
    headers.map(csvEscapeCell).join(','),
    ...rows.map(r => r.map(csvEscapeCell).join(','))
  ];
  const csvContent = '\uFEFF' + lines.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function exportPesertaCsv() {
  const list = getKuFilteredPeserta();
  if (!list.length) {
    showToast('Tiada rekod peserta sepadan dengan penapis semasa untuk dieksport.', 'warn');
    return;
  }
  const headers = [
    'ID Peserta', 'Kategori', 'Status Semakan', 'Nama Ketua', 'Emel Ketua', 'No Telefon',
    'Ahli Kumpulan', 'Jenis Organisasi', 'Kod Organisasi', 'Sekolah / Organisasi',
    'Daerah / PPD', 'Negeri', 'Venue Awal', 'Giliran', 'Slot Masa',
    'Tajuk Pembentangan', 'Akses Repositari', 'Status Finalis', 'Disahkan Hadir Akhir',
    'Purata Awal (%)', 'Purata Akhir (%)', 'Markah Muktamad 50/50 (%)'
  ];
  const rows = list.map(p => {
    const avgA = calcAvg(p.markah_awal_juri);
    const avgF = calcAvg(p.markah_akhir_juri);
    const fin = calcFinalScore(p);
    return [
      p.peserta_id,
      getKategori(p.kategori_id).nama,
      getStatusSemakanMeta(p.status_semakan).label,
      p.nama_ketua,
      p.email_ketua || '',
      p.no_tel || '',
      (p.ahli || []).join('; '),
      p.jenis_org || '',
      p.kod_org || '',
      p.organisasi || '',
      p.daerah || '',
      p.negeri || '',
      getVenue(p.venue_awal_id)?.kod || p.venue_awal_id,
      p.giliran_awal || '',
      p.masa_slot || '',
      p.tajuk || '',
      p.persetujuan_repositari || '',
      isPesertaFinalist(p) ? 'YA (FINALIS SAH)' : 'TIDAK',
      p.hadir_akhir ? `YA (${p.masa_hadir_akhir || ''})` : 'BELUM',
      avgA !== null ? avgA.toFixed(2) : '',
      avgF !== null ? avgF.toFixed(2) : '',
      fin !== null ? fin.toFixed(2) : ''
    ];
  });
  const filename = `Senarai_Peserta_${getEditionShortPrefix()}.csv`;
  downloadCsvFile(filename, headers, rows);
  recordAudit('EKSPORT_CSV', 'EKSPORT_PESERTA', `Mengeksport ${rows.length} rekod peserta ke fail ${filename}.`);
  showToast(`⬇ Fail "${filename}" (${rows.length} peserta) berjaya dimuat turun!`);
}

function exportKeputusan5050Csv() {
  const wA = state.edisiAktif.berat_awal_pct || 50;
  const wF = state.edisiAktif.berat_akhir_pct || 50;
  const headers = [
    'Kategori', 'Kedudukan', 'ID Peserta', 'Nama Ketua', 'Organisasi', 'Negeri',
    'Tajuk Pembentangan', 'Bil Juri Awal', 'Purata Awal (100%)', `Wajaran Awal (${wA}%)`,
    'Status Finalis', 'Bil Juri Akhir', 'Purata Akhir (100%)', `Wajaran Akhir (${wF}%)`,
    'Markah Muktamad (50/50)', 'Status Pengesahan Ketua Juri'
  ];
  const rows = [];
  state.kategori.forEach(kat => {
    const confirmedFin = isKategoriFinalisConfirmed(kat.kategori_id);
    const items = state.peserta
      .filter(p => p.kategori_id === kat.kategori_id && p.status_semakan !== 'TARIK_DIRI' && p.status_semakan !== 'DIBATALKAN')
      .map(p => ({
        p,
        avgA: calcAvg(p.markah_awal_juri),
        avgF: calcAvg(p.markah_akhir_juri),
        fin: calcFinalScore(p)
      }))
      .sort((a, b) => (b.fin ?? b.avgA ?? -1) - (a.fin ?? a.avgA ?? -1));

    items.forEach((it, idx) => {
      const p = it.p;
      const wAwalVal = it.avgA !== null ? (it.avgA * (wA / 100)).toFixed(2) : '';
      const wAkhirVal = it.avgF !== null ? (it.avgF * (wF / 100)).toFixed(2) : '';
      rows.push([
        kat.nama,
        idx + 1,
        p.peserta_id,
        p.nama_ketua,
        p.organisasi,
        p.negeri || '',
        p.tajuk,
        (p.markah_awal_juri || []).length,
        it.avgA !== null ? it.avgA.toFixed(2) : '',
        wAwalVal,
        isPesertaFinalist(p) ? 'FINALIS SAH' : (p.layak_akhir ? 'CALON FINALIS' : 'PESERTA'),
        (p.markah_akhir_juri || []).length,
        it.avgF !== null ? it.avgF.toFixed(2) : '',
        wAkhirVal,
        it.fin !== null ? it.fin.toFixed(2) : '',
        confirmedFin ? 'DISAHKAN KETUA JURI' : 'MENUNGGU PENGESAHAN'
      ]);
    });
  });

  const filename = `Keputusan_50_50_${getEditionShortPrefix()}.csv`;
  downloadCsvFile(filename, headers, rows);
  recordAudit('EKSPORT_CSV', 'EKSPORT_KEPUTUSAN', `Mengeksport laporan keputusan 50/50 (${rows.length} rekod) ke fail ${filename}.`);
  showToast(`⬇ Fail "${filename}" (${rows.length} rekod penjurian 50/50) berjaya dimuat turun!`);
}

function exportKehadiranVenueCsv(venueId) {
  const list = venueId
    ? state.kehadiranVenue.filter(k => k.venue_id === venueId)
    : state.kehadiranVenue;
  if (!list.length) {
    showToast('Tiada rekod kehadiran pengunjung untuk dieksport buat masa ini.', 'warn');
    return;
  }
  const headers = [
    'ID Rekod', 'Kod Venue', 'Nama Venue', 'Masa Daftar', 'Nama Penuh Pengunjung',
    'Emel', 'Kategori Pengunjung', 'Kod Organisasi', 'Sekolah / PPD / JPN / Organisasi',
    'Daerah / PPD', 'Negeri', 'No Siri e-Sijil'
  ];
  const prefix = getEditionShortPrefix();
  const rows = list.map(k => {
    const v = getVenue(k.venue_id);
    const serial = `SIJ-${prefix}-${String(k.id || '001').replace(/\D/g, '').padStart(3, '0')}`;
    return [
      k.id || '',
      v?.kod || k.venue_id,
      v?.nama || k.venue_id,
      k.masa || '',
      k.nama || '',
      k.email || '',
      k.kategori || '',
      k.kod_org || '',
      k.organisasi || 'Orang Awam / Ibu Bapa',
      k.daerah || '',
      k.negeri || '',
      serial
    ];
  });
  const tag = venueId ? (getVenue(venueId)?.kod || venueId).replace(/\s+/g, '_') : 'SEMUA_VENUE';
  const filename = `Kehadiran_${tag}_${prefix}.csv`;
  downloadCsvFile(filename, headers, rows);
  recordAudit('EKSPORT_CSV', 'EKSPORT_KEHADIRAN', `Mengeksport ${rows.length} rekod kehadiran (${tag}) ke fail ${filename} untuk penjanaan e-Sijil.`);
  showToast(`⬇ Fail "${filename}" (${rows.length} rekod kehadiran e-Sijil) berjaya dimuat turun!`);
}

// ==========================================================================
// PANEL SUPER ADMIN (AKSES PENUH SEMUA MODUL + LANTIK JURI, KETUA URUSETIA, URUSETIA VENUE, PUBLISITI)
// ==========================================================================
const ROLE_META = {
  KETUA_JURI: { label: 'Ketua Juri', badge: 'bg-[#111318] text-amber-300 border-[#111318]' },
  JURI: { label: 'Juri Penilai', badge: 'bg-amber-100 text-amber-950 border-amber-300' },
  KETUA_URUSETIA: { label: 'Ketua Urusetia', badge: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  URUSETIA_VENUE: { label: 'Urusetia Venue', badge: 'bg-sky-100 text-sky-900 border-sky-300' },
  PUBLISITI: { label: 'Unit Publisiti', badge: 'bg-purple-100 text-purple-900 border-purple-300' },
  OPERATOR_LED: { label: 'Operator LED', badge: 'bg-amber-400 text-[#111318] border-[#111318]' },
  SUPER_ADMIN: { label: 'Super Admin', badge: 'bg-neutral-800 text-white border-neutral-700' }
};

function renderSuperAdmin() {
  if (!hasRole('SUPER_ADMIN')) {
    return renderSsoGate(
      'Panel Pengurusan Super Admin',
      'Akses penuh pentadbiran untuk melantik Panel Juri, Ketua Urusetia, Urusetia Venue, Unit Publisiti, statistik pendaftaran, keputusan 50/50 dan Mod LED.',
      ['admin']
    );
  }

  const staffUsers = state.ssoProfiles.filter(u => u.id !== 'guest' && !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
  const judgesCount = getAppointedJudges().length;
  const kuCount = staffUsers.filter(u => u.peranan.includes('KETUA_URUSETIA') && u.status_aktif !== false).length;
  const urusetiaCount = staffUsers.filter(u => u.peranan.includes('URUSETIA_VENUE') && u.status_aktif !== false).length;
  const pubCount = staffUsers.filter(u => u.peranan.includes('PUBLISITI') && u.status_aktif !== false).length;

  return `
  <div class="space-y-6 view-enter">
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <span class="text-xs font-bold uppercase tracking-wider text-[#A16207]">Pusat Kawalan Super Admin · Akses Penuh Semua Modul</span>
        <h2 class="font-heading text-2xl sm:text-3xl font-extrabold text-[#111318] mt-0.5">Panel Pengurusan Super Admin</h2>
      </div>
      <div class="grid grid-cols-4 gap-2 text-center">
        <div class="academic-card px-3 py-2"><div class="font-mono-code text-lg font-extrabold text-[#111318]">${judgesCount}</div><div class="text-[9px] font-bold text-[#A16207] uppercase">Panel Juri</div></div>
        <div class="academic-card px-3 py-2"><div class="font-mono-code text-lg font-extrabold text-[#111318]">${kuCount}</div><div class="text-[9px] font-bold text-emerald-800 uppercase">K. Urusetia</div></div>
        <div class="academic-card px-3 py-2"><div class="font-mono-code text-lg font-extrabold text-[#111318]">${urusetiaCount}</div><div class="text-[9px] font-bold text-sky-800 uppercase">U. Venue</div></div>
        <div class="academic-card px-3 py-2"><div class="font-mono-code text-lg font-extrabold text-[#111318]">${pubCount}</div><div class="text-[9px] font-bold text-purple-800 uppercase">Publisiti</div></div>
      </div>
    </div>

    <!-- BAR PINTASAN PANTAS PENGURUSAN DATA & KITARAN TAHUNAN SUPER ADMIN -->
    <div class="academic-card p-3 sm:p-3.5 bg-[#111318] text-white border border-amber-400/35 flex flex-wrap items-center justify-between gap-2.5">
      <div class="flex items-center gap-2 text-xs">
        <span class="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono-code font-bold text-[11px]">${esc(state.edisiAktif.edisi_id)}</span>
        <span class="text-slate-300 font-medium hidden sm:inline">Kawalan Data &amp; Edisi Tahunan:</span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="openGenerateNewYearModal()" class="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs transition flex items-center gap-1.5 shadow-sm">
          <span>✨</span>
          <span>Generate New Year (${Number(state.edisiAktif.tahun) + 1})</span>
        </button>
        <button type="button" onclick="exportAllSystemData()" class="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 font-bold text-xs transition flex items-center gap-1.5">
          <span>⬇</span>
          <span>Export All Data</span>
        </button>
        <button type="button" onclick="openImportAllDataModal()" class="px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-200 font-bold text-xs transition flex items-center gap-1.5">
          <span>⬆</span>
          <span>Import All Data</span>
        </button>
        <button type="button" onclick="openSelectiveResetModal()" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-amber-200 font-bold text-xs transition flex items-center gap-1.5">
          <span>⚙</span>
          <span>Reset Bahagian</span>
        </button>
        <button type="button" onclick="openResetAllModal()" class="px-3 py-1.5 rounded-lg bg-red-600/85 hover:bg-red-600 border border-red-400 text-white font-extrabold text-xs transition flex items-center gap-1.5 shadow-sm">
          <span>⚠</span>
          <span>Reset All</span>
        </button>
      </div>
    </div>

    <!-- SEMAKAN KESEDIAAN PRA-MAJLIS SUPER ADMIN (PAKEJ C · PRE-FLIGHT CHECKLIST) -->
    ${renderPreFlightReadinessCard()}

    ${ui.adminPanelTab === 'users' ? renderAdminUsersAndJuryTab(staffUsers) : ''}
    ${ui.adminPanelTab === 'venues' ? renderAdminVenuesKategoriTab() : ''}
    ${ui.adminPanelTab === 'operasi' ? renderUrusetiaWorkspace() : ''}
    ${ui.adminPanelTab === 'led' ? renderOperatorLedConsole(true) : ''}
    ${ui.adminPanelTab === 'urusetia' ? renderKetuaUrusetiaWorkspace(true) : ''}
    ${ui.adminPanelTab === 'moderasi' ? renderAdminModerasiAndActionsTab() : ''}
    ${ui.adminPanelTab === 'news' ? renderNews(true) : ''}
    ${ui.adminPanelTab === 'emel' ? renderEmailNotificationCenter(false) : ''}
    ${ui.adminPanelTab === 'edisi' ? renderAdminEdisiAndAuditTab() : ''}
  </div>`;
}

// ==========================================================================
// PUSAT NOTIFIKASI & LOG E-MEL RASMI (SUPER ADMIN & KETUA URUSETIA)
// ==========================================================================
function renderEmailNotificationCenter(readOnlyConfig = false) {
  const cfg = state.emailConfig || {};
  const logs = state.emailLogs || [];
  const sentToday = getTodaySentEmailCount();
  const quotaMax = Number(cfg.kuota_harian || 1500);
  const quotaPct = Math.min(100, Math.round((sentToday / Math.max(1, quotaMax)) * 100));
  const queuedCount = logs.filter(l => l.status === 'BARIS_GILIR').length;
  const activeTriggersCount = EMAIL_TRIGGERS_CATALOG.filter(t => cfg.triggers?.[t.code] !== false).length;

  const q = (ui.emailSearchQuery || '').trim().toLowerCase();
  const filteredLogs = logs.filter(l => {
    if (ui.emailFilterTrigger !== 'ALL' && l.trigger_code !== ui.emailFilterTrigger) return false;
    if (ui.emailFilterStatus !== 'ALL' && l.status !== ui.emailFilterStatus) return false;
    if (q) {
      const hay = `${l.ref_no} ${l.to} ${l.cc} ${l.recipient_name} ${l.subject} ${l.trigger_short} ${l.trigger_label}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const quotaBarColor = quotaPct >= 85 ? 'bg-red-500' : quotaPct >= 60 ? 'bg-amber-400' : 'bg-emerald-500';
  const groupLabels = {
    PESERTA: 'Aliran Peserta & Finalis (T01–T05)',
    AWAM: 'Aliran Pengunjung Awam Live (T07)',
    STAF_JURI: 'Aliran Staf, Juri & Keputusan MC (T08–T12, T15)',
    PUKAL: 'Hantaran Pukal 1-Klik (T06, T13, T14)'
  };

  return `
  <div class="space-y-6">
    <!-- HEADER & METER KUOTA HARIAN GAS -->
    <div class="academic-card overflow-hidden">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white p-5 sm:p-6">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1.5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">Dwiformat: HTML Rasmi + Teks Biasa Copy-Paste</span>
              <span class="px-2.5 py-0.5 rounded-full ${cfg.aktif !== false ? 'bg-emerald-500/25 border border-emerald-400/50 text-emerald-200' : 'bg-red-500/25 border border-red-400/50 text-red-200'} text-[10px] font-extrabold">
                ${cfg.aktif !== false ? '● SISTEM NOTIFIKASI AKTIF' : '○ SISTEM DIMATIKAN'}
              </span>
            </div>
            <h3 class="font-heading text-xl sm:text-2xl font-extrabold">Pusat Notifikasi &amp; Log E-mel Rasmi</h3>
            <p class="text-xs sm:text-sm text-slate-300 max-w-2xl">
              Setiap tindakan rasmi menjana e-mel berformat surat rasmi KPM/JPN Perak beserta pautan klik terus <strong>dan</strong> kotak pautan alternatif <em>Copy-Paste</em> (serta versi Teks Biasa <code class="text-amber-300">multipart/alternative</code>) — sedia 100% untuk <code class="text-amber-300">MailApp.sendEmail()</code> Google Apps Script.
            </p>
          </div>

          <div class="bg-white/5 border border-white/15 rounded-2xl p-4 min-w-0 sm:min-w-[270px] space-y-2">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-amber-300">Kuota Harian GAS</span>
              <span class="font-mono-code font-extrabold text-white">${sentToday} / ${quotaMax.toLocaleString('en-US')}</span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div class="h-full rounded-full ${quotaBarColor} transition-all" style="width:${Math.max(quotaPct, sentToday > 0 ? 3 : 0)}%"></div>
            </div>
            <div class="flex items-center justify-between text-[11px] text-slate-300">
              <span>${cfg.akaun_jenis === 'GMAIL_BIASA' ? 'Akaun @gmail.com (100/hari)' : 'Google Workspace / DELIMa (1,500/hari)'}</span>
              <span class="font-mono-code font-bold ${quotaPct >= 80 ? 'text-red-300' : 'text-emerald-300'}">${quotaPct}%</span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          <div class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
            <div class="text-[10px] font-bold uppercase text-slate-300">Jumlah Log E-mel</div>
            <div class="font-mono-code text-xl font-extrabold text-white mt-0.5">${logs.length}</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
            <div class="text-[10px] font-bold uppercase text-emerald-300">Dihantar Hari Ini</div>
            <div class="font-mono-code text-xl font-extrabold text-emerald-300 mt-0.5">${sentToday}</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
            <div class="text-[10px] font-bold uppercase text-amber-300">Baris Gilir (Digest)</div>
            <div class="font-mono-code text-xl font-extrabold text-amber-300 mt-0.5">${queuedCount}</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
            <div class="text-[10px] font-bold uppercase text-sky-300">Pencetus Aktif</div>
            <div class="font-mono-code text-xl font-extrabold text-sky-300 mt-0.5">${activeTriggersCount} / ${EMAIL_TRIGGERS_CATALOG.length}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- HANTARAN PUKAL 1-KLIK RASMI (BULK BLAST) -->
    <div class="academic-card p-5 space-y-3.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Tindakan Hantaran Pukal Rasmi (1-Klik)</span>
          <h4 class="font-heading font-extrabold text-base text-[#111318]">Edaran e-Sijil, Peringatan H-1 &amp; Ringkasan Berkala</h4>
        </div>
        <button type="button" onclick="sendTestSampleEmail()" class="px-3.5 py-2 rounded-xl border border-[#111318] bg-white hover:bg-[#F8F7F4] text-[#111318] text-xs font-extrabold transition flex items-center gap-1.5">
          <span>✉</span><span>Uji Jana E-mel Contoh</span>
        </button>
      </div>
      <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <button type="button" onclick="sendBulkEsijilPesertaEmails()" class="p-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-left transition space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-lg">🎓</span>
            <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-700 text-white">T06 · PUKAL</span>
          </div>
          <div class="font-heading font-extrabold text-xs text-emerald-950">e-Sijil Peserta &amp; Finalis</div>
          <div class="text-[11px] text-emerald-800">Hantar pautan muat turun A4 PDF kepada semua peserta diluluskan (CC Ahli).</div>
        </button>

        <button type="button" onclick="sendBulkEsijilStafEmails()" class="p-3.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-left transition space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-lg">🏆</span>
            <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">T13 · PUKAL</span>
          </div>
          <div class="font-heading font-extrabold text-xs text-amber-950">e-Sijil Juri, Urusetia &amp; Staf</div>
          <div class="text-[11px] text-amber-900">Hantar e-Sijil penghargaan rasmi kepada semua Panel Juri, Urusetia, Publisiti &amp; Op. LED.</div>
        </button>

        <button type="button" onclick="sendBulkH1ReminderEmails()" class="p-3.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-300 text-left transition space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-lg">⏰</span>
            <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-sky-700 text-white">T14 · H-1</span>
          </div>
          <div class="font-heading font-extrabold text-xs text-sky-950">Peringatan Rasmi H-1</div>
          <div class="text-[11px] text-sky-900">Hantar peringatan jadual, lokasi venue &amp; senarai semak kepada pembentang &amp; panel juri.</div>
        </button>

        <button type="button" onclick="sendKetuaUrusetiaDigestEmail()" class="p-3.5 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-300 text-left transition space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-lg">📋</span>
            <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-purple-800 text-white">T09 · DIGEST</span>
          </div>
          <div class="font-heading font-extrabold text-xs text-purple-950">Ringkasan ke Ketua Urusetia</div>
          <div class="text-[11px] text-purple-900">Gabungkan pendaftaran MENUNGGU${queuedCount ? ` &amp; ${queuedCount} baris gilir` : ''} ke 1 e-mel ringkas.</div>
        </button>
      </div>
    </div>

    <!-- KOTAK KELUAR & LOG PENGHANTARAN (LOG_EMEL) -->
    <div class="academic-card p-5 space-y-4">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Kotak Keluar Rasmi · Log_Emel</span>
          <h4 class="font-heading font-extrabold text-lg text-[#111318]">Rekod E-mel Terjana (${filteredLogs.length}${filteredLogs.length !== logs.length ? ` / ${logs.length}` : ''})</h4>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" onclick="exportEmailLogsCsv()" class="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition flex items-center gap-1.5">
            <span>⬇</span><span>Eksport Log CSV</span>
          </button>
        </div>
      </div>

      <div class="grid sm:grid-cols-12 gap-2.5">
        <div class="sm:col-span-5">
          <label for="eml-search" class="sr-only">Cari Log E-mel</label>
          <input id="eml-search" type="search" value="${esc(ui.emailSearchQuery || '')}"
            oninput="ui.emailSearchQuery=this.value; updateEmailLogListOnly();"
            placeholder="Cari e-mel penerima, subjek, nama atau no. rujukan..."
            class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-[#111318]" />
        </div>
        <div class="sm:col-span-4">
          <label for="eml-filter-trig" class="sr-only">Tapis Pencetus</label>
          <select id="eml-filter-trig" onchange="ui.emailFilterTrigger=this.value; renderCurrentPage();"
            class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            <option value="ALL" ${ui.emailFilterTrigger === 'ALL' ? 'selected' : ''}>Semua 15 Pencetus E-mel</option>
            ${EMAIL_TRIGGERS_CATALOG.map(t => `<option value="${t.code}" ${ui.emailFilterTrigger === t.code ? 'selected' : ''}>${t.short} · ${esc(t.label)}</option>`).join('')}
          </select>
        </div>
        <div class="sm:col-span-3">
          <label for="eml-filter-st" class="sr-only">Tapis Status</label>
          <select id="eml-filter-st" onchange="ui.emailFilterStatus=this.value; renderCurrentPage();"
            class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            <option value="ALL" ${ui.emailFilterStatus === 'ALL' ? 'selected' : ''}>Semua Status</option>
            <option value="DIHANTAR" ${ui.emailFilterStatus === 'DIHANTAR' ? 'selected' : ''}>✔ DIHANTAR</option>
            <option value="BARIS_GILIR" ${ui.emailFilterStatus === 'BARIS_GILIR' ? 'selected' : ''}>📥 BARIS GILIR</option>
          </select>
        </div>
      </div>

      <div id="email-logs-list-box" class="space-y-2.5">
        ${renderEmailLogRowsHtml(filteredLogs)}
      </div>
    </div>

    ${!readOnlyConfig ? `
    <!-- TETAPAN PENGIRIM & KAWALAN 15 PENCETUS (SUPER ADMIN SAHAJA) -->
    <div class="grid lg:grid-cols-12 gap-5">
      <div class="lg:col-span-5 academic-card p-5 space-y-4">
        <div class="flex items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Tetapan Penghantaran (Fasa 1 GAS)</span>
            <h4 class="font-heading font-extrabold text-base text-[#111318]">Profil Pengirim &amp; Dasar Kuota</h4>
          </div>
          <button type="button" onclick="toggleEmailMasterSwitch()"
            class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold border transition ${cfg.aktif !== false ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-red-100 text-red-800 border-red-300'}">
            ${cfg.aktif !== false ? '✔ AKTIF' : '✕ DIMATIKAN'}
          </button>
        </div>

        <form onsubmit="saveEmailConfigForm(event)" class="space-y-3 text-xs">
          <div>
            <label for="ec-sender-name" class="block font-bold text-slate-700 mb-1">Nama Pengirim Rasmi (Display Name) *</label>
            <input id="ec-sender-name" type="text" required value="${esc(cfg.sender_name || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-medium" />
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <div>
              <label for="ec-sender-email" class="block font-bold text-slate-700 mb-1">E-mel Pengirim (DELIMa / GAS) *</label>
              <input id="ec-sender-email" type="email" required value="${esc(cfg.sender_email || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code" />
            </div>
            <div>
              <label for="ec-reply-to" class="block font-bold text-slate-700 mb-1">Alamat Reply-To Rasmi *</label>
              <input id="ec-reply-to" type="email" required value="${esc(cfg.reply_to || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code" />
            </div>
          </div>
          <div>
            <label for="ec-portal-url" class="block font-bold text-slate-700 mb-1">URL Portal Rasmi (untuk Butang &amp; Pautan Copy-Paste) *</label>
            <input id="ec-portal-url" type="url" required value="${esc(cfg.portal_base_url || getEmailPortalBaseUrl())}" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code" />
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <div>
              <label for="ec-akaun-jenis" class="block font-bold text-slate-700 mb-1">Jenis Akaun Google Apps Script</label>
              <select id="ec-akaun-jenis" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="DELIMA_WORKSPACE" ${cfg.akaun_jenis !== 'GMAIL_BIASA' ? 'selected' : ''}>Google Workspace / DELIMa (1,500/hari)</option>
                <option value="GMAIL_BIASA" ${cfg.akaun_jenis === 'GMAIL_BIASA' ? 'selected' : ''}>Akaun @gmail.com Biasa (100/hari)</option>
              </select>
            </div>
            <div>
              <label for="ec-mod-ku" class="block font-bold text-slate-700 mb-1">Notifikasi Ketua Urusetia (T09)</label>
              <select id="ec-mod-ku" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-semibold">
                <option value="SERTA_MERTA" ${cfg.mod_notifikasi_ku !== 'RINGKASAN_BERKALA' ? 'selected' : ''}>Serta-Merta (Setiap Daftar)</option>
                <option value="RINGKASAN_BERKALA" ${cfg.mod_notifikasi_ku === 'RINGKASAN_BERKALA' ? 'selected' : ''}>Ringkasan Berkala (Digest · Jimat Kuota)</option>
              </select>
            </div>
          </div>
          <label class="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] cursor-pointer">
            <input id="ec-pdf-gas" type="checkbox" ${cfg.lampiran_pdf_gas !== false ? 'checked' : ''} class="w-4 h-4 mt-0.5 accent-[#111318]" />
            <span>
              <strong class="text-[#111318]">Sertakan Lampiran PDF Automatik (Fasa 1 GAS)</strong>
              <span class="block text-[11px] text-slate-600 mt-0.5">Menandakan Slip QR Finalis (T04) dan e-Sijil Rasmi (T06/T13) untuk dilampirkan terus sebagai PDF dalam <code class="font-mono-code">MailApp.sendEmail()</code>.</span>
            </span>
          </label>
          <button type="submit" class="w-full py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs transition shadow-md">
            💾 Simpan Tetapan Penghantaran E-mel
          </button>
        </form>
      </div>

      <div class="lg:col-span-7 academic-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#A16207]">Kawalan Pencetus Automatik &amp; Pukal</span>
            <h4 class="font-heading font-extrabold text-base text-[#111318]">Suis ON/OFF 15 Pencetus E-mel Rasmi</h4>
          </div>
          <span class="text-[11px] font-mono-code font-bold px-2.5 py-1 rounded-lg bg-[#F8F7F4] border border-[#E5E2DA] text-[#111318]">${activeTriggersCount} / ${EMAIL_TRIGGERS_CATALOG.length} Aktif</span>
        </div>

        <div class="space-y-4 max-h-[540px] overflow-y-auto pr-1">
          ${['PESERTA', 'AWAM', 'STAF_JURI', 'PUKAL'].map(grp => `
            <div class="space-y-2">
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 border-b border-[#E5E2DA] pb-1">${groupLabels[grp]}</div>
              ${EMAIL_TRIGGERS_CATALOG.filter(t => t.group === grp).map(t => {
                const isOn = cfg.triggers?.[t.code] !== false;
                return `
                <div class="p-3 rounded-xl border ${isOn ? 'bg-white border-[#E5E2DA]' : 'bg-slate-50 border-slate-200 opacity-75'} flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-1.5">
                      <span class="font-mono-code text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#111318] text-amber-300">${t.short}</span>
                      <span class="font-heading font-bold text-xs text-[#111318]">${esc(t.label)}</span>
                      <span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded ${t.auto ? 'bg-emerald-100 text-emerald-900' : 'bg-sky-100 text-sky-900'}">${t.auto ? 'AUTO' : '1-KLIK'}</span>
                    </div>
                    <div class="text-[11px] text-slate-600 mt-0.5">${esc(t.desc)}</div>
                    <div class="text-[10px] font-semibold text-[#A16207] mt-0.5">Penerima: ${esc(t.penerima)}</div>
                  </div>
                  <button type="button" onclick="toggleEmailTrigger('${escJsAttr(t.code)}')"
                    aria-pressed="${isOn ? 'true' : 'false'}"
                    class="shrink-0 px-2.5 py-1.5 rounded-lg text-[10px] font-extrabold border transition ${isOn ? 'bg-emerald-600 text-white border-emerald-700 hover:bg-emerald-700' : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-100'}">
                    ${isOn ? 'ON' : 'OFF'}
                  </button>
                </div>`;
              }).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    ` : `
    <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
      <div>
        <strong>Pengirim Aktif:</strong> ${esc(cfg.sender_name)} (<span class="font-mono-code">${esc(cfg.sender_email)}</span>) ·
        <strong>Mod T09:</strong> ${cfg.mod_notifikasi_ku === 'RINGKASAN_BERKALA' ? 'Ringkasan Berkala (Digest)' : 'Serta-Merta'}
      </div>
      <span class="text-[11px] text-slate-500">Tetapan pengirim &amp; suis pencetus diuruskan oleh Super Admin.</span>
    </div>
    `}
  </div>`;
}

function renderEmailLogRowsHtml(filteredLogs) {
  if (!filteredLogs.length) {
    return `
      <div class="p-8 text-center rounded-xl bg-[#F8F7F4] border border-dashed border-[#D5D0C3] text-xs text-slate-600">
        Tiada rekod e-mel rasmi sepadan dengan penapis semasa. Cuba daftar peserta, sahkan status, atau klik <strong>Uji Jana E-mel Contoh</strong> di atas.
      </div>`;
  }
  return filteredLogs.map(l => {
    const isQueue = l.status === 'BARIS_GILIR';
    return `
    <div class="p-3.5 sm:p-4 rounded-xl border border-[#E5E2DA] bg-white hover:border-amber-400 transition flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div class="min-w-0 flex-1 space-y-1">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${esc(l.trigger_short || l.trigger_code)}</span>
          <span class="font-mono-code text-[10px] font-bold px-2 py-0.5 rounded bg-[#F8F7F4] border border-[#E5E2DA] text-slate-700">${esc(l.ref_no)}</span>
          <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full ${isQueue ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-emerald-100 text-emerald-900 border border-emerald-300'}">
            ${isQueue ? '📥 BARIS GILIR' : '✔ DIHANTAR'}
          </span>
          <span class="text-[11px] text-slate-500 font-mono-code">${esc(l.masa)} · ${esc(l.tarikh_iso || '')}</span>
          ${l.attachment_note ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200">📎 PDF GAS</span>` : ''}
        </div>
        <div class="font-heading font-extrabold text-sm text-[#111318] leading-snug break-words">${esc(l.subject)}</div>
        <div class="text-xs text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span class="break-all"><strong>Kepada:</strong> ${esc(l.recipient_name)} &lt;<span class="font-mono-code text-[#111318]">${esc(l.to)}</span>&gt;</span>
          ${l.cc ? `<span class="break-all text-[11px] text-slate-500"><strong>CC:</strong> <span class="font-mono-code">${esc(l.cc)}</span></span>` : ''}
        </div>
        <div class="text-[11px] text-slate-500 truncate">
          🔗 Pautan Copy-Paste: <span class="font-mono-code text-slate-700">${esc(l.cta_url)}</span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2 shrink-0">
        <button type="button" onclick="openEmailPreviewModal('${escJsAttr(l.log_id)}')" class="px-3.5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold transition flex items-center gap-1.5 shadow-sm">
          <span>👁</span><span>Pratonton E-mel</span>
        </button>
        <button type="button" onclick="resendEmailLog('${escJsAttr(l.log_id)}')" class="px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition flex items-center gap-1">
          <span>↻</span><span>Hantar Semula</span>
        </button>
      </div>
    </div>`;
  }).join('');
}

function updateEmailLogListOnly() {
  const box = document.getElementById('email-logs-list-box');
  if (!box) return;
  const q = (ui.emailSearchQuery || '').trim().toLowerCase();
  const filteredLogs = (state.emailLogs || []).filter(l => {
    if (ui.emailFilterTrigger !== 'ALL' && l.trigger_code !== ui.emailFilterTrigger) return false;
    if (ui.emailFilterStatus !== 'ALL' && l.status !== ui.emailFilterStatus) return false;
    if (q) {
      const hay = `${l.ref_no} ${l.to} ${l.cc} ${l.recipient_name} ${l.subject} ${l.trigger_short} ${l.trigger_label}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  box.innerHTML = renderEmailLogRowsHtml(filteredLogs);
}

function toggleEmailMasterSwitch() {
  if (!hasRole('SUPER_ADMIN')) return;
  state.emailConfig.aktif = state.emailConfig.aktif === false ? true : false;
  recordAudit('NOTIFIKASI_EMEL', state.emailConfig.aktif ? 'AKTIF_SISTEM_EMEL' : 'MATI_SISTEM_EMEL', `Sistem notifikasi e-mel ditetapkan kepada ${state.emailConfig.aktif ? 'AKTIF' : 'DIMATIKAN'}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`Sistem Notifikasi E-mel kini ${state.emailConfig.aktif ? 'AKTIF' : 'DIMATIKAN'}.`, state.emailConfig.aktif ? 'success' : 'warn');
}

function toggleEmailTrigger(triggerCode) {
  if (!hasRole('SUPER_ADMIN')) return;
  if (!state.emailConfig.triggers) state.emailConfig.triggers = {};
  const nextVal = state.emailConfig.triggers[triggerCode] === false ? true : false;
  state.emailConfig.triggers[triggerCode] = nextVal;
  const meta = getEmailTriggerMeta(triggerCode);
  recordAudit('NOTIFIKASI_EMEL', 'TOGGLE_PENCETUS', `Pencetus ${meta.short} (${meta.label}) ditetapkan kepada ${nextVal ? 'ON' : 'OFF'}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`Pencetus ${meta.short} kini ${nextVal ? 'DIAKTIFKAN (ON)' : 'DIMATIKAN (OFF)'}.`, nextVal ? 'success' : 'warn');
}

function saveEmailConfigForm(e) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  const akaunJenis = document.getElementById('ec-akaun-jenis').value;
  state.emailConfig.sender_name = document.getElementById('ec-sender-name').value.trim();
  state.emailConfig.sender_email = document.getElementById('ec-sender-email').value.trim().toLowerCase();
  state.emailConfig.reply_to = document.getElementById('ec-reply-to').value.trim().toLowerCase();
  state.emailConfig.portal_base_url = sanitizeHttpUrl(document.getElementById('ec-portal-url').value.trim()) || getEmailPortalBaseUrl();
  state.emailConfig.akaun_jenis = akaunJenis;
  state.emailConfig.kuota_harian = akaunJenis === 'GMAIL_BIASA' ? 100 : 1500;
  state.emailConfig.mod_notifikasi_ku = document.getElementById('ec-mod-ku').value;
  state.emailConfig.lampiran_pdf_gas = document.getElementById('ec-pdf-gas').checked;
  recordAudit('NOTIFIKASI_EMEL', 'SIMPAN_TETAPAN_EMEL', `Tetapan pengirim dikemaskini (${state.emailConfig.sender_email} · Kuota ${state.emailConfig.kuota_harian}/hari · Mod KU: ${state.emailConfig.mod_notifikasi_ku}).`);
  renderChrome();
  renderCurrentPage();
  showToast(`✔ Tetapan penghantaran e-mel rasmi berjaya disimpan (Kuota: ${state.emailConfig.kuota_harian}/hari)!`);
}

function sendTestSampleEmail() {
  const user = getSsoUser();
  const targetEmail = user.email || state.emailConfig?.sender_email || 'admin.kolokium@moe-dl.edu.my';
  const res = queueOfficialEmail({
    triggerCode: 'T01_DAFTAR_PESERTA',
    to: targetEmail,
    recipientName: user.nama || 'Pentadbir Sistem',
    subjectCore: `E-mel Ujian Rasmi Dwiformat HTML & Teks Biasa (${state.edisiAktif.edisi_id})`,
    badgeText: 'UJIAN PENGHANTARAN DWIFORMAT',
    badgeTone: 'gold',
    introParagraph: `Ini ialah e-mel ujian rasmi untuk mengesahkan format kepala surat Negeri Perak, pautan boleh klik serta kotak pautan alternatif Copy-Paste (dan versi Teks Biasa bagi klien e-mel tanpa sokongan HTML).`,
    summaryRows: [
      { label: 'Program Aktif', value: `${state.edisiAktif.nama_program} (${state.edisiAktif.tahun})` },
      { label: 'Pengirim Rasmi', value: `${state.emailConfig.sender_name} <${state.emailConfig.sender_email}>` },
      { label: 'Akaun & Kuota GAS', value: `${state.emailConfig.akaun_jenis === 'GMAIL_BIASA' ? 'Gmail Biasa' : 'Google Workspace / DELIMa'} (${state.emailConfig.kuota_harian}/hari)` },
      { label: 'Format Penghantaran', value: 'multipart/alternative (HTML Rasmi + Teks Biasa Fallback)' }
    ],
    highlightTitle: 'Sedia Migrasi Fasa 1 Google Apps Script',
    highlightNote: 'Buka tab "Kod Siap GAS (MailApp.sendEmail)" di dalam tetingkap Pratonton untuk menyalin terus skrip penghantaran rasmi.',
    highlightTone: 'emerald',
    ctaLabel: 'Buka Portal Rasmi Kolokium',
    ctaUrl: buildPortalDeepLink('tab=utama'),
    refNo: `UJI-${getEditionShortPrefix()}-${String(Date.now()).slice(-4)}`,
    silent: true
  });
  renderChrome();
  renderCurrentPage();
  if (res.sent) {
    openEmailPreviewModal(res.log.log_id);
    showToast('✉ E-mel ujian rasmi dijana — pratonton dwiformat dibuka!');
  } else {
    showToast('⚠ Sistem notifikasi atau pencetus T01 sedang dimatikan. Aktifkan dahulu untuk menjana e-mel ujian.', 'warn');
  }
}

function openEmailPreviewModal(logId, tab = 'html') {
  const log = (state.emailLogs || []).find(l => l.log_id === logId);
  if (!log) {
    showToast('Rekod e-mel tidak ditemui.', 'warn');
    return;
  }
  ui.emailPreviewId = log.log_id;
  ui.emailPreviewTab = tab;
  renderEmailPreviewModalBody();
}

function renderEmailPreviewModalBody() {
  const log = (state.emailLogs || []).find(l => l.log_id === ui.emailPreviewId);
  if (!log) return;
  const cfg = state.emailConfig || {};
  const tab = ui.emailPreviewTab || 'html';
  const gasCode = buildGasMailAppSnippet(log);

  openModal(`
    <div class="perak-tristripe shrink-0"></div>
    <div class="kalumpang-pattern-dark text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
          <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-400 text-[#111318]">${esc(log.trigger_short || log.trigger_code)}</span>
          <span class="font-mono-code text-[10px] text-amber-300">${esc(log.ref_no)}</span>
          <span class="text-[10px] text-slate-300">· ${esc(log.masa)}</span>
        </div>
        <h3 class="font-heading font-extrabold text-sm sm:text-base truncate">${esc(log.subject)}</h3>
      </div>
      <button type="button" onclick="closeModal()" aria-label="Tutup pratonton e-mel" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 shrink-0">✕</button>
    </div>

    <!-- METADATA SAMPUL E-MEL -->
    <div class="bg-[#F8F7F4] border-b border-[#E5E2DA] px-5 py-3 text-xs space-y-1 shrink-0">
      <div class="grid sm:grid-cols-2 gap-x-4 gap-y-1">
        <div class="truncate"><strong>Daripada:</strong> ${esc(cfg.sender_name || 'Urusetia Induk')} &lt;<span class="font-mono-code">${esc(cfg.sender_email || '')}</span>&gt;</div>
        <div class="truncate"><strong>Reply-To:</strong> <span class="font-mono-code">${esc(cfg.reply_to || cfg.sender_email || '')}</span></div>
        <div class="break-all"><strong>Kepada (To):</strong> <span class="font-mono-code text-[#111318] font-bold">${esc(log.to)}</span></div>
        <div class="break-all"><strong>CC:</strong> <span class="font-mono-code">${log.cc ? esc(log.cc) : '—'}</span></div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2 pt-2">
        <div class="inline-flex flex-wrap rounded-xl bg-white p-1 border border-[#E5E2DA] gap-1">
          <button type="button" onclick="ui.emailPreviewTab='html'; renderEmailPreviewModalBody();" class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition ${tab === 'html' ? 'bg-[#111318] text-amber-300' : 'text-slate-600 hover:bg-slate-50'}">
            🎨 Paparan HTML Rasmi
          </button>
          <button type="button" onclick="ui.emailPreviewTab='text'; renderEmailPreviewModalBody();" class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition ${tab === 'text' ? 'bg-[#111318] text-amber-300' : 'text-slate-600 hover:bg-slate-50'}">
            📝 Teks Biasa (Plain Text &amp; Copy-Paste)
          </button>
          <button type="button" onclick="ui.emailPreviewTab='gas'; renderEmailPreviewModalBody();" class="px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition ${tab === 'gas' ? 'bg-[#111318] text-amber-300' : 'text-slate-600 hover:bg-slate-50'}">
            ⚙ Kod GAS MailApp
          </button>
        </div>
        <button type="button" onclick="copyEmailPreviewContent('url')" class="px-3 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-[11px] font-extrabold transition">
          🔗 Salin Pautan Rasmi
        </button>
      </div>
    </div>

    <!-- KANDUNGAN PRATONTON -->
    <div class="p-4 sm:p-5 overflow-y-auto flex-1 bg-white">
      ${tab === 'html' ? `
        <div class="mb-2.5 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-950 flex flex-wrap items-center justify-between gap-2">
          <span><strong>✔ Mod HTML Rasmi:</strong> Mengandungi kepala surat Perak, jadual ringkasan, butang CTA <strong>dan</strong> kotak pautan alternatif salin-tampal di bawah butang.</span>
          ${log.attachment_note ? `<span class="font-mono-code text-[10px] px-2 py-0.5 rounded bg-sky-100 text-sky-900">📎 ${esc(log.attachment_note)}</span>` : ''}
        </div>
        <iframe title="Pratonton E-mel HTML Rasmi" sandbox="allow-popups allow-popups-to-escape-sandbox" srcdoc="${esc(log.html_body)}" class="w-full h-[460px] sm:h-[520px] rounded-xl border border-[#E5E2DA] bg-[#F3F1EB]"></iframe>
      ` : tab === 'text' ? `
        <div class="space-y-3">
          <div class="px-3.5 py-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-950 flex flex-wrap items-center justify-between gap-2">
            <span><strong>📝 Fallback Teks Biasa (Plain Text):</strong> Dipaparkan automatik sekiranya klien e-mel penerima tidak menyokong HTML. Pautan rasmi diletakkan sebaris penuh supaya mudah disalin (copy &amp; paste).</span>
            <button type="button" onclick="copyEmailPreviewContent('text')" class="px-3 py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold shrink-0">📋 Salin Teks Biasa</button>
          </div>
          <pre class="p-4 rounded-xl bg-[#0F172A] text-slate-100 font-mono-code text-[11.5px] leading-relaxed overflow-x-auto whitespace-pre-wrap break-words border border-slate-700">${esc(log.text_body)}</pre>
        </div>
      ` : `
        <div class="space-y-3">
          <div class="px-3.5 py-2.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
            <span><strong>⚙ Sedia Fasa 1 Google Apps Script:</strong> Menggunakan <code class="font-mono-code">MailApp.sendEmail()</code> dengan semakan kuota harian + dwiformat <code class="font-mono-code">body</code> &amp; <code class="font-mono-code">htmlBody</code>.</span>
            <button type="button" onclick="copyEmailPreviewContent('gas')" class="px-3 py-1.5 rounded-lg bg-[#111318] text-amber-300 text-[11px] font-extrabold shrink-0">📋 Salin Kod GAS</button>
          </div>
          <pre class="p-4 rounded-xl bg-[#0F172A] text-emerald-200 font-mono-code text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap break-words border border-slate-700">${esc(gasCode)}</pre>
        </div>
      `}
    </div>

    <!-- FOOTER MODAL -->
    <div class="px-5 py-3 bg-[#F8F7F4] border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-2 shrink-0">
      <div class="text-[11px] text-slate-600">${esc(log.status_note || '')}</div>
      <div class="flex items-center gap-2">
        ${hasRole('SUPER_ADMIN', 'KETUA_URUSETIA') ? `
          <button type="button" onclick="resendEmailLog('${escJsAttr(log.log_id)}')" class="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800">
            ↻ Hantar Semula
          </button>` : ''}
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
          Tutup
        </button>
      </div>
    </div>
  `, 'max-w-4xl', true);
}

function copyEmailPreviewContent(kind) {
  const log = (state.emailLogs || []).find(l => l.log_id === ui.emailPreviewId);
  if (!log) return;
  let txt = log.cta_url || '';
  let label = 'Pautan rasmi';
  if (kind === 'text') { txt = log.text_body || ''; label = 'Versi Teks Biasa (Plain Text)'; }
  else if (kind === 'gas') { txt = buildGasMailAppSnippet(log); label = 'Kod Google Apps Script (MailApp)'; }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(txt).catch(() => {});
  }
  showToast(`📋 ${label} berjaya disalin ke papan keratan!`);
}

function evaluatePreFlightChecklist() {
  const ed = state.edisiAktif || {};
  const totalVenues = state.venues.length;
  const ytReady = state.venues.filter(v => (v.youtube_live_id || '').trim() && (v.youtube_live_url || '').trim()).length;

  const panelMap = state.panelJuriVenue || {};
  const venuesWithMinJudges = state.venues.filter(v => (panelMap[`AWAL_${v.venue_id}`] || []).length >= 2).length;
  const finalPanelCount = Object.keys(panelMap).filter(k => k.startsWith('AKHIR_') && (panelMap[k] || []).length >= 2).length;

  const pendingReg = state.peserta.filter(p => p.status_semakan === 'MENUNGGU' || p.status_semakan === 'PERLU_KEMASKINI').length;

  const activeKats = state.kategori.filter(k => state.peserta.some(p => p.kategori_id === k.kategori_id));
  const confirmedFinKats = activeKats.filter(k => isKategoriFinalisConfirmed(k.kategori_id)).length;

  const hasCountdown = Boolean((ed.tarikh_mula_iso || ed.tarikh_tutup_iso || ed.tarikh_hari_akhir_iso || '').trim());
  const fasaCnt = (ed.garis_masa || []).length;
  const docsCnt = (state.dokumenRasmi || []).length;
  const scheduleOk = hasCountdown && fasaCnt >= 3 && docsCnt >= 2;

  return [
    {
      id: 'yt',
      title: 'Pautan YouTube Live (Unlisted) Semua Venue',
      ok: totalVenues > 0 && ytReady === totalVenues,
      detail: `${ytReady} / ${totalVenues} venue mempunyai URL YouTube Live sah`,
      actionLabel: 'Semak Venue →',
      actionJs: "navigate('admin_venues')"
    },
    {
      id: 'juri',
      title: 'Pelantikan Panel Juri (Min. 2 Juri/Venue)',
      ok: venuesWithMinJudges >= Math.min(2, totalVenues) && finalPanelCount >= 1,
      detail: `${venuesWithMinJudges}/${totalVenues} panel Awal (≥2 juri) · ${finalPanelCount} panel Akhir aktif`,
      actionLabel: 'Urus Panel Juri →',
      actionJs: "ui.adminRegTab='juri'; navigate('admin_users')"
    },
    {
      id: 'reg',
      title: 'Semakan Pendaftaran Peserta Tertangguh',
      ok: pendingReg === 0,
      detail: pendingReg === 0
        ? `Semua ${state.peserta.length} penyertaan telah disemak`
        : `${pendingReg} peserta masih berstatus Menunggu / Perlu Dikemaskini`,
      actionLabel: 'Semak Peserta →',
      actionJs: "ui.kuTab='peserta'; ui.kuFilterStatus='MENUNGGU'; navigate('admin_urusetia')"
    },
    {
      id: 'finalis',
      title: 'Pengesahan Keputusan Finalis (Ketua Juri)',
      ok: activeKats.length > 0 && confirmedFinKats === activeKats.length,
      detail: `${confirmedFinKats} / ${activeKats.length} kategori aktif telah disahkan senarai finalis`,
      actionLabel: 'Buka Moderasi →',
      actionJs: "ui.adminModerasiSubTab='tindakan'; navigate('admin_moderasi')"
    },
    {
      id: 'schedule',
      title: 'Jadual Countdown, Garis Masa & Dokumen Rasmi',
      ok: scheduleOk,
      detail: `Countdown: ${hasCountdown ? 'Aktif' : 'Belum Set'} · ${fasaCnt} Fasa · ${docsCnt} Dokumen Rasmi`,
      actionLabel: 'Urus Jadual & Dok →',
      actionJs: "navigate('admin_edisi')"
    }
  ];
}

function renderPreFlightReadinessCard() {
  const checks = evaluatePreFlightChecklist();
  const passed = checks.filter(c => c.ok).length;
  const total = checks.length;
  const pct = Math.round((passed / total) * 100);
  const allGood = passed === total;

  return `
  <section id="admin-preflight-card" class="academic-card overflow-hidden border-2 ${allGood ? 'border-emerald-400' : 'border-amber-400/80'}">
    <div class="px-4 sm:px-5 py-3 bg-[#F8F7F4] border-b border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
      <div class="flex items-center gap-3 min-w-0">
        <span class="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 ${allGood ? 'bg-emerald-600 text-white' : 'bg-[#111318] text-amber-300'}">${allGood ? '✔' : '🚦'}</span>
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="font-heading font-extrabold text-sm text-[#111318]">Semakan Kesediaan Pra-Majlis (Pre-Flight Checklist)</h3>
            <span class="px-2.5 py-0.5 rounded-full font-mono-code text-[11px] font-extrabold ${allGood ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-950'}">
              ${passed}/${total} SEDIA (${pct}%)
            </span>
          </div>
          <div class="w-44 sm:w-64 h-1.5 rounded-full bg-slate-200 overflow-hidden mt-1">
            <div class="h-full rounded-full transition-all duration-300 ${allGood ? 'bg-emerald-500' : 'bg-amber-500'}" style="width:${pct}%"></div>
          </div>
        </div>
      </div>
      <button type="button" onclick="ui.adminPreFlightOpen=!ui.adminPreFlightOpen; renderCurrentPage();" class="px-3 py-1.5 rounded-lg bg-white hover:bg-amber-50 border border-slate-300 text-xs font-bold text-[#111318] shrink-0">
        ${ui.adminPreFlightOpen ? '▲ Sembunyi Checklist' : '▼ Buka Checklist'}
      </button>
    </div>

    ${ui.adminPreFlightOpen ? `
      <div class="p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5 bg-white">
        ${checks.map(c => `
          <div class="p-3 rounded-xl border flex flex-col justify-between gap-2.5 ${c.ok ? 'border-emerald-200 bg-emerald-50/45' : 'border-amber-300 bg-amber-50/60'}">
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-1.5">
                <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${c.ok ? 'bg-emerald-600 text-white' : 'bg-amber-400 text-[#111318]'}">
                  ${c.ok ? '✔ SEDIA' : '⚠ TINDAKAN'}
                </span>
              </div>
              <div class="font-heading font-bold text-xs text-[#111318] leading-snug">${esc(c.title)}</div>
              <div class="text-[11px] text-slate-600 leading-snug">${esc(c.detail)}</div>
            </div>
            <button type="button" onclick="${c.actionJs}" class="w-full py-1.5 px-2.5 rounded-lg text-[11px] font-extrabold text-center transition ${c.ok ? 'bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-200' : 'bg-[#111318] hover:bg-neutral-800 text-amber-300'}">
              ${esc(c.actionLabel)}
            </button>
          </div>
        `).join('')}
      </div>
    ` : ''}
  </section>`;
}

function renderAdminModerasiAndActionsTab() {
  const kjCnt = getKetuaJuriPendingApprovalCount();
  const kuCnt = getKetuaUrusetiaPendingMcCount();
  return `
  <div class="space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="inline-flex flex-wrap rounded-xl bg-white p-1 border border-[#E5E2DA] shadow-sm gap-1">
        <button onclick="ui.adminModerasiSubTab='tindakan'; renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${ui.adminModerasiSubTab === 'tindakan' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
          <span>Pengesahan Ketua Juri</span>
          ${kjCnt > 0 ? `<span class="balloon-badge">${kjCnt}</span>` : ''}
        </button>
        <button onclick="ui.adminModerasiSubTab='mc'; renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${ui.adminModerasiSubTab === 'mc' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
          <span>Serahan &amp; Cetak MC</span>
          ${kuCnt > 0 ? `<span class="balloon-badge">${kuCnt}</span>` : ''}
        </button>
        <button onclick="ui.adminModerasiSubTab='matriks'; renderCurrentPage();" class="px-3.5 py-2 rounded-lg text-xs font-bold transition ${ui.adminModerasiSubTab === 'matriks' ? 'bg-[#111318] text-amber-300' : 'text-slate-600'}">
          Matriks Semua Juri &amp; 50/50
        </button>
      </div>
    </div>
    ${ui.adminModerasiSubTab === 'tindakan' ? renderKetuaJuriActionDashboard(true) : ''}
    ${ui.adminModerasiSubTab === 'mc' ? renderKetuaUrusetiaActionDashboard() : ''}
    ${ui.adminModerasiSubTab === 'matriks' ? renderKetuaJuriProgressPanel() : ''}
  </div>`;
}

function renderAdminUsersAndJuryTab(staffUsers) {
  const filtered = staffUsers.filter(u => {
    if (ui.adminUserRoleFilter === 'ALL') return true;
    if (ui.adminUserRoleFilter === 'JURI_ALL') return u.peranan.includes('KETUA_JURI') || u.peranan.includes('JURI');
    return u.peranan.includes(ui.adminUserRoleFilter);
  });

  return `
  <div class="grid lg:grid-cols-12 gap-6">
    <!-- KIRI: BORANG LANTIKAN PANEL JURI (KETUA JURI, JURI 2, JURI 3 + TAMBAH), URUSETIA & PUBLISITI -->
    <div class="lg:col-span-6 academic-card overflow-hidden h-fit">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white p-4">
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300 mb-2">Pilih Jenis Lantikan / Pendaftaran SSO</div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
          <button type="button" onclick="ui.adminRegTab='juri'; renderCurrentPage();" class="py-2 px-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.adminRegTab === 'juri' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">🏆 Panel Juri</button>
          <button type="button" onclick="ui.adminRegTab='ketua_urusetia'; renderCurrentPage();" class="py-2 px-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.adminRegTab === 'ketua_urusetia' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">📋 K. Urusetia</button>
          <button type="button" onclick="ui.adminRegTab='urusetia'; renderCurrentPage();" class="py-2 px-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.adminRegTab === 'urusetia' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">🎙️ U. Venue</button>
          <button type="button" onclick="ui.adminRegTab='publisiti'; renderCurrentPage();" class="py-2 px-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.adminRegTab === 'publisiti' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">📰 Publisiti</button>
          <button type="button" onclick="ui.adminRegTab='operator_led'; renderCurrentPage();" class="col-span-2 sm:col-span-1 py-2 px-1.5 rounded-lg text-[11px] font-extrabold transition ${ui.adminRegTab === 'operator_led' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">📺 Op. LED</button>
        </div>
      </div>

      <div class="p-5">
        ${ui.adminRegTab === 'juri' ? `
          <form onsubmit="handleSaveJuryPanel(event)" class="space-y-4">
            <div>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Penetapan Panel Juri Mengikut Venue &amp; Pusingan</h3>
              <p class="text-xs text-slate-500 mt-0.5">Tetapkan <strong>3 juri (atau lebih)</strong> bagi setiap venue untuk <strong>Pusingan Awal</strong> mahupun <strong>Pusingan Akhir (Finalis)</strong>. Klik <strong>+ Tambah Juri</strong> untuk menambah Juri 4, 5 dan seterusnya.</p>
            </div>

            <!-- Pemilih Pusingan (Awal vs Finalis Akhir) & Venue -->
            <div class="p-3.5 rounded-xl bg-[#111318] text-white grid sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">1. Pilih Pusingan Penjurian</label>
                <div class="grid grid-cols-2 gap-1.5">
                  <button type="button" onclick="selectAdminJuryScope('AWAL', ui.adminJuryVenueId)" class="py-1.5 px-2 rounded-lg text-xs font-extrabold transition ${ui.adminJuryPusingan === 'AWAL' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200'}">Pusingan Awal</button>
                  <button type="button" onclick="selectAdminJuryScope('AKHIR', ui.adminJuryVenueId)" class="py-1.5 px-2 rounded-lg text-xs font-extrabold transition ${ui.adminJuryPusingan === 'AKHIR' ? 'bg-amber-400 text-[#111318]' : 'bg-white/10 text-slate-200'}">★ Akhir (Finalis)</button>
                </div>
              </div>
              <div>
                <label for="adm-jury-venue-select" class="block text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">2. Pilih Venue</label>
                <select id="adm-jury-venue-select" aria-label="Pilih Venue Penjurian" onchange="selectAdminJuryScope(ui.adminJuryPusingan, this.value)" class="w-full px-2.5 py-1.5 rounded-lg bg-[#1E222B] border border-amber-400/40 text-amber-200 text-xs font-bold">
                  ${state.venues.map(v => `<option value="${v.venue_id}" ${ui.adminJuryVenueId === v.venue_id ? 'selected' : ''}>${esc(v.kod)} — ${esc(v.lokasi)}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span class="text-slate-500 font-semibold">Panel Ditetapkan:</span>
              ${Object.keys(state.panelJuriVenue || {}).map(k => {
                const [pus, vid] = k.split('_');
                const cnt = (state.panelJuriVenue[k] || []).length;
                const isCur = pus === ui.adminJuryPusingan && vid === ui.adminJuryVenueId;
                return `<button type="button" onclick="selectAdminJuryScope('${pus}', '${vid}')" class="px-2 py-0.5 rounded font-mono-code font-bold border ${isCur ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-amber-50 text-amber-950 border-amber-200'}">${pus === 'AKHIR' ? '★ AKHIR' : 'AWAL'}·${vid} (${cnt})</button>`;
              }).join('')}
            </div>

            <div id="jury-slots-container" class="space-y-3">
              ${ui.juryBuilderSlots.map((slot, idx) => `
                <div class="p-3.5 rounded-xl border-2 ${idx === 0 ? 'border-[#111318] bg-amber-50/70' : 'border-slate-200 bg-[#F8F7F4]'} space-y-2.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${idx === 0 ? 'bg-[#111318] text-amber-300' : 'bg-amber-200 text-amber-950'}">
                      ${idx === 0 ? `★ KETUA JURI ${ui.adminJuryPusingan} (${ui.adminJuryVenueId})` : `JURI ${ui.adminJuryPusingan} #${idx + 1} (${ui.adminJuryVenueId})`}
                    </span>
                    ${idx >= 3 ? `<button type="button" onclick="removeJuryBuilderSlot(${idx})" class="text-xs px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold">✕ Buang</button>` : ''}
                  </div>
                  <div class="grid sm:grid-cols-2 gap-2">
                    <input type="text" required aria-label="Nama Penuh ${idx === 0 ? 'Ketua Juri' : 'Juri ' + (idx + 1)}" data-jfield="nama" data-jidx="${idx}" value="${esc(slot.nama)}" placeholder="Nama Penuh ${idx === 0 ? 'Ketua Juri' : 'Juri ' + (idx + 1)}" class="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white" />
                    <input type="email" required aria-label="E-mel Google SSO ${idx === 0 ? 'Ketua Juri' : 'Juri ' + (idx + 1)}" data-jfield="email" data-jidx="${idx}" value="${esc(slot.email)}" placeholder="emel@gmail.com / moe-dl" class="px-3 py-2 rounded-lg border border-slate-300 text-xs font-mono-code bg-white" />
                  </div>
                  <input type="text" required aria-label="Organisasi ${idx === 0 ? 'Ketua Juri' : 'Juri ' + (idx + 1)}" data-jfield="organisasi" data-jidx="${idx}" value="${esc(slot.organisasi)}" placeholder="Organisasi / IPT / PPD" class="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white" />
                </div>
              `).join('')}
            </div>

            <button type="button" onclick="addJuryBuilderSlot()" class="w-full py-2.5 rounded-xl border-2 border-dashed border-amber-500 hover:bg-amber-50 text-amber-950 font-extrabold text-xs transition flex items-center justify-center gap-1.5">
              <span>+ Tambah Juri Seterusnya untuk ${esc(ui.adminJuryVenueId)} (Juri ${ui.juryBuilderSlots.length + 1})</span>
            </button>

            <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm shadow-lg transition">
              Simpan ${ui.juryBuilderSlots.length} Juri bagi ${ui.adminJuryPusingan === 'AKHIR' ? 'Pusingan Akhir (Finalis)' : 'Pusingan Awal'} · ${esc(ui.adminJuryVenueId)}
            </button>
          </form>
        ` : ui.adminRegTab === 'ketua_urusetia' ? `
          <form onsubmit="handleAdminRegisterSimple(event, 'KETUA_URUSETIA')" class="space-y-4">
            <div>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Daftar Ketua Urusetia Kolokium</h3>
              <p class="text-xs text-slate-500">Apabila log masuk, Ketua Urusetia hanya melihat Statistik Dashboard, Senarai &amp; Pembetulan Pendaftaran, serta Progress &amp; Keputusan Penjurian.</p>
            </div>
            <input id="reg-nama" required type="text" placeholder="Nama Penuh Ketua Urusetia *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
            <input id="reg-email" required type="email" placeholder="E-mel Google SSO (@gmail.com / @moe-dl.edu.my) *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
            <input id="reg-org" required type="text" placeholder="Sektor / PPD / Organisasi *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
            <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm">Daftar Ketua Urusetia (Aktifkan SSO)</button>
          </form>
        ` : ui.adminRegTab === 'urusetia' ? `
          <form onsubmit="handleAdminRegisterSimple(event, 'URUSETIA_VENUE')" class="space-y-4">
            <div>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Daftar Urusetia Venue (Akses Khas Venue)</h3>
              <p class="text-xs text-slate-500">Apabila log masuk, Urusetia ini hanya melihat paparan pengurusan venue jagaannya (YouTube Live, Aturcara, Pembentang &amp; Gambar).</p>
            </div>
            <input id="reg-nama" required type="text" placeholder="Nama Penuh Urusetia Venue *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
            <input id="reg-email" required type="email" placeholder="E-mel Google SSO (@gmail.com / @moe-dl.edu.my) *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
            <input id="reg-org" required type="text" placeholder="Organisasi / PPD *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1.5">Agihkan Venue Jagaan *</label>
              <div class="flex flex-wrap gap-1.5">
                ${state.venues.map(v => `
                  <label class="cursor-pointer px-2.5 py-1.5 rounded-lg border border-slate-300 bg-[#F8F7F4] hover:bg-amber-50 text-xs font-bold flex items-center gap-1.5">
                    <input type="checkbox" name="reg_venue" value="${v.venue_id}" class="accent-[#111318]" />
                    <span>${esc(v.kod)} ${v.isDewanBesar ? '(Dewan)' : ''}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm">Daftar Urusetia Venue (Aktifkan SSO)</button>
          </form>
        ` : ui.adminRegTab === 'operator_led' ? `
          <form onsubmit="handleAdminRegisterSimple(event, 'OPERATOR_LED')" class="space-y-4">
            <div>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Daftar Operator Skrin LED Dewan Besar</h3>
              <p class="text-xs text-slate-500">Khusus untuk PC bilik kawalan AV Dewan Besar. Apabila log masuk SSO, akaun ini <strong>hanya nampak Kawalan LED &amp; Banner Majlis sahaja</strong> — selamat daripada akses markah juri, keputusan sulit dan tetapan pentadbir.</p>
            </div>
            <input id="reg-nama" required type="text" placeholder="Nama Penuh Operator LED / Juruteknik AV *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
            <input id="reg-email" required type="email" placeholder="E-mel Google SSO khas LED (@moe-dl.edu.my / @gmail.com) *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
            <input id="reg-org" required type="text" placeholder="Unit Teknikal / PPD / Sekolah *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
            <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm">📺 Daftar Operator LED (Aktifkan SSO Khas LED)</button>
          </form>
        ` : `
          <form onsubmit="handleAdminRegisterSimple(event, 'PUBLISITI')" class="space-y-4">
            <div>
              <h3 class="font-heading font-extrabold text-base text-[#111318]">Daftar Ahli Unit Publisiti</h3>
              <p class="text-xs text-slate-500">Apabila log masuk, ahli Unit Publisiti hanya melihat Mini CMS News Harian &amp; suapan Ticker LED.</p>
            </div>
            <input id="reg-nama" required type="text" placeholder="Nama Penuh Ahli Publisiti *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
            <input id="reg-email" required type="email" placeholder="E-mel Google SSO (@gmail.com / @moe-dl.edu.my) *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
            <input id="reg-org" required type="text" placeholder="Unit / PPD / Sekolah *" class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
            <button type="submit" class="w-full py-3 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-sm">Daftar Ahli Unit Publisiti (Aktifkan SSO)</button>
          </form>
        `}
      </div>
    </div>

    <!-- KANAN: SENARAI PENGGUNA BERDAFTAR + UJI LOGIN KHAS PERANAN -->
    <div class="lg:col-span-6 academic-card overflow-hidden flex flex-col">
      <div class="px-5 py-4 bg-[#111318] text-white">
        <h3 class="font-heading font-bold text-sm">Senarai Panel Juri, Urusetia Venue &amp; Unit Publisiti (${filtered.length})</h3>
        <p class="text-[11px] text-slate-300">Klik <strong>"Uji Login"</strong> untuk melihat sendiri bagaimana setiap peranan hanya nampak ruang tugasnya sahaja.</p>
      </div>

      <div class="px-4 py-2.5 bg-[#F8F7F4] border-b border-[#E5E2DA] flex flex-wrap gap-1.5">
        ${[
          { id: 'ALL', label: `Semua (${staffUsers.length})` },
          { id: 'JURI_ALL', label: 'Panel Juri' },
          { id: 'KETUA_URUSETIA', label: 'Ketua Urusetia' },
          { id: 'URUSETIA_VENUE', label: 'Urusetia Venue' },
          { id: 'PUBLISITI', label: 'Unit Publisiti' },
          { id: 'OPERATOR_LED', label: '📺 Operator LED' }
        ].map(f => `
          <button onclick="ui.adminUserRoleFilter='${f.id}'; renderCurrentPage();" class="px-3 py-1 rounded-full text-xs font-bold border transition ${ui.adminUserRoleFilter === f.id ? 'bg-[#111318] text-amber-300 border-[#111318]' : 'bg-white text-slate-600 border-slate-300'}">${f.label}</button>
        `).join('')}
      </div>

      <div class="divide-y divide-slate-100 flex-1 max-h-[600px] overflow-y-auto">
        ${filtered.map(u => {
          const isSuspended = u.status_aktif === false;
          const isSelf = u.id === ui.currentSsoId;
          return `
            <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${isSuspended ? 'bg-red-50/50 opacity-75' : 'bg-white'}">
              <div class="space-y-1 min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${u.juri_gelaran ? `<span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 text-[10px] font-extrabold">${esc(u.juri_gelaran)}</span>` : ''}
                  <span class="font-heading font-bold text-sm text-[#111318]">${esc(u.nama)}</span>
                </div>
                <div class="text-xs text-slate-600 font-mono-code break-all">${esc(u.email)}</div>
                <div class="flex flex-wrap items-center gap-1.5 pt-0.5">
                  ${u.peranan.map(r => {
                    const meta = ROLE_META[r] || { label: r, badge: 'bg-slate-100 text-slate-700 border-slate-200' };
                    return `<span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${meta.badge}">${meta.label}</span>`;
                  }).join('')}
                  ${(u.assignedVenues && u.assignedVenues.length && u.peranan.includes('URUSETIA_VENUE')) ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono-code text-[10px] font-bold">Venue: ${esc(u.assignedVenues.join(', '))}</span>` : ''}
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${!isSuspended && !isSelf ? `<button onclick="switchSsoProfile('${u.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111318] text-[11px] font-extrabold">Uji Login</button>` : ''}
                ${!isSelf ? `
                  <button onclick="toggleAdminUserStatus('${u.id}')" class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold">${isSuspended ? 'Aktif' : 'Gantung'}</button>
                  <button type="button" onclick="deleteAdminUser('${u.id}')" aria-label="Padam akaun ${esc(u.nama)}" title="Padam akaun ${esc(u.nama)}" class="px-2 py-1.5 rounded-lg bg-red-50 text-red-700 text-[11px] font-bold">✕</button>
                ` : '<span class="text-[11px] font-bold text-emerald-700">Aktif</span>'}
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

function syncJurySlotsFromDom() {
  document.querySelectorAll('#jury-slots-container [data-jidx]').forEach(inp => {
    const idx = Number(inp.dataset.jidx);
    const field = inp.dataset.jfield;
    if (ui.juryBuilderSlots[idx]) ui.juryBuilderSlots[idx][field] = inp.value;
  });
}

function addJuryBuilderSlot() {
  syncJurySlotsFromDom();
  const nextNum = ui.juryBuilderSlots.length + 1;
  ui.juryBuilderSlots.push({
    gelaran: `Juri ${nextNum}`,
    nama: '',
    email: '',
    organisasi: ''
  });
  renderCurrentPage();
}

function removeJuryBuilderSlot(idx) {
  syncJurySlotsFromDom();
  ui.juryBuilderSlots.splice(idx, 1);
  ui.juryBuilderSlots.forEach((s, i) => {
    s.gelaran = i === 0 ? 'Ketua Juri' : `Juri ${i + 1}`;
  });
  renderCurrentPage();
}

function selectAdminJuryScope(pusingan, venueId) {
  ui.adminJuryPusingan = pusingan;
  ui.adminJuryVenueId = venueId;
  const key = `${pusingan}_${venueId}`;
  const saved = (state.panelJuriVenue || {})[key];
  if (saved && saved.length) {
    ui.juryBuilderSlots = JSON.parse(JSON.stringify(saved));
  } else {
    ui.juryBuilderSlots = [
      { gelaran: 'Ketua Juri', nama: '', email: '', organisasi: '' },
      { gelaran: 'Juri 2', nama: '', email: '', organisasi: '' },
      { gelaran: 'Juri 3', nama: '', email: '', organisasi: '' }
    ];
  }
  renderCurrentPage();
}

function handleSaveJuryPanel(e) {
  e.preventDefault();
  syncJurySlotsFromDom();

  const pusingan = ui.adminJuryPusingan;
  const venueId = ui.adminJuryVenueId;
  const scopeKey = `${pusingan}_${venueId}`;
  if (!state.panelJuriVenue) state.panelJuriVenue = {};

  const savedPanel = [];
  ui.juryBuilderSlots.forEach((slot, idx) => {
    const email = slot.email.trim().toLowerCase();
    const nama = slot.nama.trim();
    const organisasi = slot.organisasi.trim();
    const isKetua = idx === 0;
    const gelaran = isKetua
      ? (pusingan === 'AKHIR' ? `Ketua Juri Akhir (${venueId})` : `Ketua Juri (${venueId})`)
      : (pusingan === 'AKHIR' ? `Juri Akhir ${idx + 1} (${venueId})` : `Juri ${idx + 1} (${venueId})`);
    const roleCode = isKetua ? 'KETUA_JURI' : 'JURI';

    let existing = state.ssoProfiles.find(u => u.email && u.email.toLowerCase() === email);
    let uid;
    if (existing) {
      uid = existing.id;
      existing.nama = nama;
      existing.organisasi = organisasi;
      if (isKetua && !existing.peranan.includes('KETUA_JURI')) existing.peranan = ['KETUA_JURI'];
      if (!existing.assignedVenues) existing.assignedVenues = [];
      if (!existing.assignedVenues.includes(venueId)) existing.assignedVenues.push(venueId);
      if (!existing.assignedPusingan) existing.assignedPusingan = [];
      if (!existing.assignedPusingan.includes(pusingan)) existing.assignedPusingan.push(pusingan);
      existing.status_aktif = true;
    } else {
      uid = `juri_${pusingan.toLowerCase()}_${venueId.toLowerCase()}_${idx + 1}_${Date.now()}`;
      state.ssoProfiles.push({
        id: uid,
        nama,
        email,
        organisasi,
        no_tel: '',
        peranan: [roleCode],
        juri_gelaran: gelaran,
        label: `${gelaran} · ${nama.split(' ').slice(0, 2).join(' ')}`,
        assignedVenues: [venueId],
        assignedPusingan: [pusingan],
        assignedKategori: state.kategori.map(k => k.kategori_id),
        status_aktif: true
      });
    }
    savedPanel.push({ user_id: uid, gelaran, nama, email, organisasi });
  });

  state.panelJuriVenue[scopeKey] = savedPanel;
  recordAudit('SUPER_ADMIN', 'LANTIK_PANEL_JURI_VENUE', `Melantik ${savedPanel.length} juri bagi ${pusingan} · ${venueId}.`);
  const venueObj = getVenue(venueId);
  savedPanel.forEach((j, idx) => {
    if (!j.email) return;
    queueOfficialEmail({
      triggerCode: 'T08_LANTIKAN_STAF',
      to: j.email,
      recipientName: j.nama,
      subjectCore: `Lantikan Rasmi ${j.gelaran} (${pusingan === 'AKHIR' ? 'Pusingan Akhir' : 'Pusingan Awal'})`,
      badgeText: 'LANTIKAN PANEL JURI & AKSES SSO',
      badgeTone: 'gold',
      introParagraph: `Sukacita dimaklumkan bahawa Tuan/Puan telah dilantik sebagai ${j.gelaran} bagi ${pusingan === 'AKHIR' ? 'Pusingan Akhir (Finalis)' : 'Pusingan Awal'} ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}).`,
      summaryRows: [
        { label: 'Nama Panel', value: j.nama },
        { label: 'Gelaran / Peranan', value: j.gelaran },
        { label: 'Peringkat Penjurian', value: pusingan === 'AKHIR' ? 'Pusingan Akhir (Finalis)' : 'Pusingan Awal' },
        { label: 'Venue Jagaan', value: venueObj ? `${venueObj.kod} — ${venueObj.nama}` : venueId },
        { label: 'E-mel Google SSO', value: j.email }
      ],
      highlightTitle: 'Ruang Kerja Khas Panel Juri',
      highlightNote: 'Log masuk menggunakan akaun Google SSO di atas untuk mengakses borang pemarkahan (termasuk mod luar talian auto-sync).',
      highlightTone: 'amber',
      ctaLabel: 'Log Masuk Portal Penjurian (SSO)',
      ctaUrl: buildPortalDeepLink('tab=utama'),
      refNo: `JRI-${venueId}-${idx + 1}`,
      silent: idx > 0
    });
  });
  renderChrome();
  renderCurrentPage();
  showToast(`Panel ${savedPanel.length} juri bagi ${pusingan === 'AKHIR' ? 'Pusingan Akhir (Finalis)' : 'Pusingan Awal'} · ${venueId} berjaya disimpan & diaktifkan!`);
}

function handleAdminRegisterSimple(e, roleCode) {
  e.preventDefault();
  const nama = document.getElementById('reg-nama').value.trim();
  const email = document.getElementById('reg-email').value.trim().toLowerCase();
  const organisasi = document.getElementById('reg-org').value.trim();
  const assignedVenues = roleCode === 'URUSETIA_VENUE'
    ? Array.from(document.querySelectorAll('input[name="reg_venue"]:checked')).map(i => i.value)
    : [];

  if (roleCode === 'URUSETIA_VENUE' && !assignedVenues.length) {
    showToast('Sila pilih sekurang-kurangnya satu venue jagaan untuk Urusetia Venue.', 'warn');
    return;
  }

  const metaLabel = ROLE_META[roleCode]?.label || roleCode;
  state.ssoProfiles.push({
    id: `usr_${Date.now()}`,
    nama,
    email,
    organisasi,
    no_tel: '',
    peranan: [roleCode],
    juri_gelaran: '',
    label: `${metaLabel} · ${nama.split(' ').slice(0, 2).join(' ')}${assignedVenues.length ? ' (' + assignedVenues.join(',') + ')' : ''}`,
    assignedVenues,
    assignedKategori: [],
    status_aktif: true
  });

  recordAudit('SUPER_ADMIN', `DAFTAR_${roleCode}`, `Mendaftar ${nama} (${email}) sebagai ${metaLabel}${assignedVenues.length ? ' · ' + assignedVenues.join(',') : ''}.`);
  notifyEmailStaffAppointed({
    nama,
    email,
    roleLabel: metaLabel,
    skopDetail: assignedVenues.length ? `Venue Jagaan: ${assignedVenues.join(', ')}` : (organisasi || 'Peringkat Program'),
    venueList: assignedVenues
  });
  renderChrome();
  renderCurrentPage();
  showToast(`${nama} berjaya didaftarkan sebagai ${metaLabel}! Klik "Uji Login" untuk cuba paparannya.`);
}

function toggleAdminUserStatus(userId) {
  const u = state.ssoProfiles.find(item => item.id === userId);
  if (!u) return;
  u.status_aktif = u.status_aktif === false ? true : false;
  recordAudit('SUPER_ADMIN', u.status_aktif ? 'AKTIF_STAF' : 'GANTUNG_STAF', `${u.nama} (${u.email})`);
  renderChrome();
  renderCurrentPage();
  showToast(`Status ${u.nama}: ${u.status_aktif ? 'AKTIF' : 'DIGANTUNG'}.`, u.status_aktif ? 'success' : 'warn');
}

function deleteAdminUser(userId) {
  const idx = state.ssoProfiles.findIndex(item => item.id === userId);
  if (idx < 0) return;
  const removed = state.ssoProfiles.splice(idx, 1)[0];
  recordAudit('SUPER_ADMIN', 'PADAM_STAF', `Memadam akses SSO bagi ${removed.nama}.`);
  renderChrome();
  renderCurrentPage();
  showToast(`Akaun ${removed.nama} dipadam.`, 'warn');
}

function renderAdminVenuesKategoriTab() {
  const editV = ui.adminEditingVenueId ? getVenue(ui.adminEditingVenueId) : null;
  const editK = ui.adminEditingKategoriId ? state.kategori.find(k => k.kategori_id === ui.adminEditingKategoriId) : null;

  return `
  <div class="grid lg:grid-cols-2 gap-6">
    <!-- PENGURUSAN VENUE (TAMBAH · SUNTING · PADAM) -->
    <div class="academic-card overflow-hidden h-fit">
      <div class="perak-tristripe"></div>
      <div class="px-5 py-4 bg-[#111318] text-white flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Config_Venue (${state.venues.length} Venue Aktif)</span>
          <h3 class="font-heading font-extrabold text-sm">${editV ? `Sunting Venue (${esc(editV.kod)})` : 'Tambah &amp; Urus Venue'}</h3>
        </div>
        ${editV ? `<button type="button" onclick="ui.adminEditingVenueId=null; renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold">Batal Edit</button>` : ''}
      </div>

      <div class="p-5 space-y-4">
        <form onsubmit="handleAdminSaveVenue(event)" class="space-y-3 p-4 rounded-xl ${editV ? 'bg-amber-50 border-2 border-[#111318]' : 'bg-[#F8F7F4] border border-[#E5E2DA]'}">
          <div class="grid sm:grid-cols-3 gap-2.5">
            <input id="adm-v-kod" required type="text" value="${esc(editV ? editV.kod : `VENUE ${state.venues.length + 1}`)}" placeholder="Kod (cth: VENUE 7)" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono-code uppercase font-bold" />
            <input id="adm-v-nama" required type="text" value="${esc(editV ? editV.nama : '')}" placeholder="Nama Venue (cth: Venue 7 — Inovasi)" class="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input id="adm-v-lokasi" required type="text" value="${esc(editV ? editV.lokasi : '')}" placeholder="Lokasi Fizikal (cth: Bilik Seminar 6)" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
            <select id="adm-v-kat" class="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
              ${state.kategori.map(k => `<option value="${k.kategori_id}" ${editV && editV.kategori_id === k.kategori_id ? 'selected' : ''}>${esc(k.nama)}</option>`).join('')}
            </select>
          </div>
          <input id="adm-v-yt" type="text" value="${esc(editV ? (editV.youtube_live_url || '') : '')}" placeholder="Pautan YouTube Live (Unlisted) — pilihan" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono-code" />
          <label class="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
            <input id="adm-v-dewan" type="checkbox" ${editV && editV.isDewanBesar ? 'checked' : ''} class="accent-[#111318]" />
            <span>Tandakan sebagai Venue Utama / Spotlight Dewan Besar (Mod LED)</span>
          </label>
          <div class="flex gap-2">
            <button type="submit" class="px-4 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">
              ${editV ? 'Simpan Kemaskini Venue' : '+ Tambah Venue'}
            </button>
            ${editV ? `<button type="button" onclick="ui.adminEditingVenueId=null; renderCurrentPage();" class="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold">Batal</button>` : ''}
          </div>
        </form>

        <div class="divide-y divide-slate-100 border-t border-slate-200">
          ${state.venues.map(v => `
            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${ui.adminEditingVenueId === v.venue_id ? 'bg-amber-50/70 -mx-2 px-2 rounded-lg' : ''}">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <strong class="text-[#A16207] font-mono-code">${esc(v.kod)}</strong>
                  ${v.isDewanBesar ? `<span class="px-1.5 py-0.5 rounded bg-amber-400 text-[#111318] text-[9px] font-extrabold">★ DEWAN BESAR</span>` : ''}
                  <span class="font-bold text-[#111318]">${esc(v.nama)}</span>
                </div>
                <div class="text-[11px] text-slate-500 mt-0.5">${esc(v.lokasi)} · <span class="font-semibold text-slate-700">${esc(v.kategori_nama)}</span></div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="openEditVenueModal('${v.venue_id}')" class="px-2.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-bold transition">✎ Edit</button>
                <button type="button" onclick="ui.urusetiaSelectedVenueId='${v.venue_id}'; ui.adminPanelTab='operasi'; renderChrome(); renderCurrentPage();" class="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold transition">⚙ Urus</button>
                <button type="button" onclick="confirmDeleteVenue('${v.venue_id}')" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold transition">Padam</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- PENGURUSAN KATEGORI (TAMBAH · SUNTING · PADAM) -->
    <div class="academic-card overflow-hidden h-fit">
      <div class="perak-tristripe"></div>
      <div class="px-5 py-4 bg-[#111318] text-white flex items-center justify-between gap-2">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Config_Kategori (${state.kategori.length} Kategori Dinamik)</span>
          <h3 class="font-heading font-extrabold text-sm">${editK ? `Sunting Kategori (${esc(editK.kod)})` : 'Tambah &amp; Urus Kategori'}</h3>
        </div>
        ${editK ? `<button type="button" onclick="ui.adminEditingKategoriId=null; renderCurrentPage();" class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold">Batal Edit</button>` : ''}
      </div>

      <div class="p-5 space-y-4">
        <form onsubmit="handleAdminSaveKategori(event)" class="space-y-3 p-4 rounded-xl ${editK ? 'bg-amber-50 border-2 border-[#111318]' : 'bg-[#F8F7F4] border border-[#E5E2DA]'}">
          <div class="grid sm:grid-cols-3 gap-2.5">
            <input id="adm-k-kod" required maxlength="5" type="text" value="${esc(editK ? editK.kod : '')}" placeholder="Kod (cth: PD)" class="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono-code uppercase font-bold" />
            <input id="adm-k-nama" required type="text" value="${esc(editK ? editK.nama : '')}" placeholder="Nama Kategori Pertandingan" class="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
          </div>
          <input id="adm-k-desc" type="text" value="${esc(editK ? (editK.penerangan || '') : '')}" placeholder="Penerangan ringkas kategori (pilihan)" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs" />
          <div class="grid sm:grid-cols-3 gap-2.5 items-end">
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Mod Penyertaan *</label>
              <select id="adm-k-jenis" onchange="const mx=document.getElementById('adm-k-maks'); if(this.value==='INDIVIDU'){mx.value=1;mx.disabled=true;}else{mx.disabled=false;if(Number(mx.value)<2)mx.value=3;}" class="w-full px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-bold">
                <option value="BERKUMPULAN" ${!editK || editK.jenis_penyertaan !== 'INDIVIDU' ? 'selected' : ''}>👥 Berkumpulan</option>
                <option value="INDIVIDU" ${editK && editK.jenis_penyertaan === 'INDIVIDU' ? 'selected' : ''}>👤 Individu Sahaja</option>
              </select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Maks Ahli (Termasuk Ketua)</label>
              <input id="adm-k-maks" required type="number" min="1" max="10" ${editK && editK.jenis_penyertaan === 'INDIVIDU' ? 'disabled' : ''} value="${editK ? getKategoriMaxMembers(editK) : 3}" class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-mono-code font-bold disabled:bg-slate-100" />
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-700 mb-1">Kuota Finalis Top-K</label>
              <input id="adm-k-topk" required type="number" min="1" max="20" value="${editK ? editK.kuota_finalis_top_k : 3}" class="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-mono-code font-bold" />
            </div>
          </div>
          <div class="flex flex-wrap gap-3 text-[11px] font-bold text-slate-700">
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="adm-k-w-kertas" type="checkbox" ${!editK || editK.wajib_kertas ? 'checked' : ''} class="accent-[#111318]" /> Wajib Kertas PDF</label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="adm-k-w-slaid" type="checkbox" ${!editK || editK.wajib_slaid ? 'checked' : ''} class="accent-[#111318]" /> Wajib Slaid</label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="adm-k-w-poster" type="checkbox" ${editK && editK.wajib_poster ? 'checked' : ''} class="accent-[#111318]" /> Wajib Poster</label>
            <label class="flex items-center gap-1.5 cursor-pointer"><input id="adm-k-w-video" type="checkbox" ${editK && editK.wajib_video ? 'checked' : ''} class="accent-[#111318]" /> Wajib Video</label>
          </div>
          <div class="flex gap-2 pt-1">
            <button type="submit" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold">
              ${editK ? 'Simpan Kemaskini Kategori' : '+ Tambah Kategori'}
            </button>
            ${editK ? `<button type="button" onclick="ui.adminEditingKategoriId=null; renderCurrentPage();" class="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold">Batal</button>` : ''}
          </div>
        </form>

        <div class="divide-y divide-slate-100 border-t border-slate-200">
          ${state.kategori.map(k => {
            const km = getKategoriModeBadge(k);
            return `
            <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${ui.adminEditingKategoriId === k.kategori_id ? 'bg-amber-50/70 -mx-2 px-2 rounded-lg' : ''}">
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code font-bold text-[10px]">${esc(k.kod)}</span>
                  <strong class="text-[#111318]">${esc(k.nama)}</strong>
                  <span class="px-2 py-0.5 rounded text-[10px] font-bold ${km.isIndividu ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-950'}">${km.label}</span>
                  <span class="font-mono-code font-bold text-[#A16207] text-[11px]">· Top ${k.kuota_finalis_top_k}</span>
                </div>
                <div class="text-[11px] text-slate-500 mt-0.5">
                  Wajib: ${[k.wajib_kertas && 'Kertas', k.wajib_slaid && 'Slaid', k.wajib_poster && 'Poster', k.wajib_video && 'Video'].filter(Boolean).join(', ') || 'Tiada'}
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="openEditKategoriModal('${k.kategori_id}')" class="px-2.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-bold transition">✎ Edit</button>
                <button type="button" onclick="confirmDeleteKategori('${k.kategori_id}')" class="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-[11px] font-bold transition">Padam</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <!-- PENGURUSAN RUBRIK PEMARKAHAN DINAMIK (PAKEJ E · BOLEH UBAH SETIAP TAHUN) -->
    <div class="lg:col-span-2">
      ${renderAdminRubrikEditorCard()}
    </div>
  </div>`;
}

// ==========================================================================
// PAKEJ E: EDITOR RUBRIK PEMARKAHAN DINAMIK (SUPER ADMIN · AWAL & AKHIR)
// ==========================================================================
function ensureRubrikBucket(katId, pusingan) {
  if (!state.rubrik || typeof state.rubrik !== 'object') state.rubrik = {};
  if (!state.rubrik[katId]) {
    state.rubrik[katId] = deepClone(INITIAL_STATE.rubrik.CAT_KT);
  }
  if (!Array.isArray(state.rubrik[katId][pusingan])) {
    state.rubrik[katId][pusingan] = deepClone(INITIAL_STATE.rubrik.CAT_KT[pusingan] || []);
  }
  return state.rubrik[katId][pusingan];
}

function renderAdminRubrikEditorCard() {
  const katId = state.kategori.some(k => k.kategori_id === ui.adminRubrikKatId) ? ui.adminRubrikKatId : (state.kategori[0]?.kategori_id || 'CAT_IN');
  ui.adminRubrikKatId = katId;
  const pus = ui.adminRubrikPusingan === 'AKHIR' ? 'AKHIR' : 'AWAL';
  const list = ensureRubrikBucket(katId, pus);
  const totalW = list.reduce((s, r) => s + Number(r.berat ?? r.wajaran ?? 0), 0);
  const katObj = getKategori(katId);

  return `
  <section id="admin-rubrik-editor" class="academic-card overflow-hidden border-2 border-[#111318]">
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Config_Rubrik · Pemarkahan Dinamik Multi-Tahun</div>
        <h3 class="font-heading font-extrabold text-base">Editor Rubrik Pemarkahan Juri (${esc(katObj?.nama || katId)} · ${pus === 'AKHIR' ? 'Pusingan Akhir' : 'Pusingan Awal'})</h3>
        <p class="text-[11px] text-slate-300 mt-0.5">Ubah kriteria, panduan skala dan wajaran (jumlah mesti 100%) — terus dikemaskini dalam borang pemarkahan semua Panel Juri.</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <select aria-label="Pilih Kategori Rubrik" onchange="ui.adminRubrikKatId=this.value; renderCurrentPage();" class="px-3 py-1.5 rounded-lg bg-[#1E222B] border border-amber-400/40 text-amber-200 text-xs font-bold">
          ${state.kategori.map(k => `<option value="${k.kategori_id}" ${k.kategori_id === katId ? 'selected' : ''}>${esc(k.kod)} — ${esc(k.nama)}</option>`).join('')}
        </select>
        <div class="inline-flex rounded-lg bg-white/10 p-0.5">
          <button type="button" onclick="ui.adminRubrikPusingan='AWAL'; renderCurrentPage();" class="px-3 py-1 rounded-md text-xs font-extrabold ${pus === 'AWAL' ? 'bg-amber-400 text-[#111318]' : 'text-slate-200'}">Pusingan Awal</button>
          <button type="button" onclick="ui.adminRubrikPusingan='AKHIR'; renderCurrentPage();" class="px-3 py-1 rounded-md text-xs font-extrabold ${pus === 'AKHIR' ? 'bg-amber-400 text-[#111318]' : 'text-slate-200'}">★ Akhir</button>
        </div>
      </div>
    </div>

    <form onsubmit="saveAdminRubrik(event, '${katId}', '${pus}')" class="p-5 space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span class="font-bold text-slate-700">Senarai Kriteria Rubrik (${list.length} Kriteria · Skala 0–10 setiap kriteria):</span>
        <span id="rubrik-total-badge" class="px-3 py-1 rounded-full font-mono-code font-extrabold ${totalW === 100 ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-red-100 text-red-800 border border-red-300'}">
          Jumlah Wajaran: ${totalW}% ${totalW === 100 ? '✔ SAH' : '⚠ MESTI 100%'}
        </span>
      </div>

      <div id="admin-rubrik-rows" class="space-y-2.5">
        ${list.map((r, idx) => `
          <div class="rubrik-edit-row grid sm:grid-cols-12 gap-2 items-center p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA]">
            <span class="sm:col-span-1 font-mono-code text-xs font-extrabold text-[#A16207]">#${idx + 1}</span>
            <div class="sm:col-span-8 space-y-1.5">
              <input type="text" required name="rub_kriteria" aria-label="Nama Kriteria ${idx + 1}" value="${esc(r.nama || r.kriteria || '')}" placeholder="Nama kriteria pemarkahan..." class="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold" />
              <input type="text" name="rub_skala" aria-label="Panduan Skala Kriteria ${idx + 1}" value="${esc(r.skala || '')}" placeholder="Panduan penilaian / deskriptor rubrik (pilihan)..." class="w-full px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] text-slate-600" />
            </div>
            <div class="sm:col-span-2 flex items-center gap-1">
              <input type="number" required min="5" max="100" name="rub_wajaran" aria-label="Wajaran Peratus Kriteria ${idx + 1}" value="${Number(r.berat ?? r.wajaran ?? 0)}" oninput="recalcRubrikWeightBadge()" class="w-full px-2.5 py-2 rounded-lg border border-slate-300 bg-white font-mono-code text-xs font-extrabold text-right" />
              <span class="text-xs font-bold text-slate-600">%</span>
            </div>
            <div class="sm:col-span-1 text-right">
              <button type="button" onclick="deleteAdminRubrikCriterion('${katId}', '${pus}', ${idx})" aria-label="Padam kriteria ${idx + 1}" title="Padam kriteria" class="px-2.5 py-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold">✕</button>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="addAdminRubrikCriterion('${katId}', '${pus}')" class="px-4 py-2 rounded-xl border-2 border-dashed border-amber-500 hover:bg-amber-50 text-amber-950 font-extrabold text-xs transition">
          + Tambah Kriteria Baharu
        </button>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow transition">
          ✔ Simpan Rubrik ${esc(katObj?.kod || katId)} (${pus})
        </button>
      </div>
    </form>
  </section>`;
}

function recalcRubrikWeightBadge() {
  const sum = Array.from(document.querySelectorAll('#admin-rubrik-rows input[name="rub_wajaran"]'))
    .reduce((s, el) => s + (Number(el.value) || 0), 0);
  const badge = document.getElementById('rubrik-total-badge');
  if (badge) {
    badge.className = `px-3 py-1 rounded-full font-mono-code font-extrabold ${sum === 100 ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-red-100 text-red-800 border border-red-300'}`;
    badge.textContent = `Jumlah Wajaran: ${sum}% ${sum === 100 ? '✔ SAH' : '⚠ MESTI 100%'}`;
  }
}

function addAdminRubrikCriterion(katId, pusingan) {
  const list = ensureRubrikBucket(katId, pusingan);
  list.push({
    id: `R_${katId}_${pusingan}_${Date.now().toString().slice(-4)}`,
    nama: 'Kriteria Pemarkahan Baharu',
    skala: '1-3: Asas | 4-6: Baik | 7-8: Tinggi | 9-10: Cemerlang',
    maks: 10,
    berat: 10
  });
  renderCurrentPage();
}

function deleteAdminRubrikCriterion(katId, pusingan, idx) {
  const list = ensureRubrikBucket(katId, pusingan);
  if (list.length <= 1) {
    showToast('Sekurang-kurangnya 1 kriteria rubrik mesti dikekalkan.', 'warn');
    return;
  }
  list.splice(idx, 1);
  renderCurrentPage();
}

function saveAdminRubrik(e, katId, pusingan) {
  e.preventDefault();
  const rows = Array.from(document.querySelectorAll('#admin-rubrik-rows .rubrik-edit-row'));
  const oldList = ensureRubrikBucket(katId, pusingan);
  const nextList = [];
  let sum = 0;
  rows.forEach((row, i) => {
    const nama = (row.querySelector('input[name="rub_kriteria"]')?.value || '').trim();
    const skala = (row.querySelector('input[name="rub_skala"]')?.value || '').trim() || '1-3: Asas | 4-6: Baik | 7-8: Tinggi | 9-10: Cemerlang';
    const berat = Number(row.querySelector('input[name="rub_wajaran"]')?.value || 0);
    sum += berat;
    nextList.push({
      id: oldList[i]?.id || `R_${katId}_${pusingan}_${i + 1}`,
      nama: nama || `Kriteria ${i + 1}`,
      skala,
      maks: 10,
      berat
    });
  });
  if (sum !== 100) {
    showToast(`⚠ Jumlah wajaran mestilah tepat 100% (jumlah semasa: ${sum}%). Sila laraskan sebelum simpan.`, 'error');
    return;
  }
  ensureRubrikBucket(katId, pusingan);
  state.rubrik[katId][pusingan] = nextList;
  recordAudit('SUPER_ADMIN', 'KEMASKINI_RUBRIK', `Mengemaskini rubrik ${getKategori(katId).nama} (${pusingan}) — ${nextList.length} kriteria (100%).`);
  renderCurrentPage();
  showToast(`✔ Rubrik ${getKategori(katId).nama} (${pusingan}) berjaya disimpan & dikemaskini kepada semua Panel Juri!`);
}

// ==========================================================================
// PAKEJ E: E-SIJIL LENGKAP (PESERTA PENYERTAAN / FINALIS / PENGHARGAAN JURI & URUSETIA)
// ==========================================================================
function openRoleCertModal(roleKind, refId) {
  const ed = state.edisiAktif;
  let title = 'SIJIL PENYERTAAN DIGITAL';
  let recipient = '';
  let subRole = '';
  let orgLine = '';
  let descHtml = '';
  let serial = '';

  if (roleKind === 'PESERTA' || roleKind === 'FINALIS') {
    const p = getPeserta(refId);
    if (!p) return;
    const kat = getKategori(p.kategori_id);
    const isFin = roleKind === 'FINALIS' && isPesertaFinalist(p);
    title = isFin ? 'SIJIL PENGIKTIRAFAN FINALIS' : 'SIJIL PENYERTAAN DIGITAL';
    recipient = p.nama_ketua;
    subRole = isFin ? `Finalis Pusingan Akhir · Kategori ${kat.nama}` : `Pembentang Rasmi · Kategori ${kat.nama}`;
    orgLine = [p.organisasi, p.daerah, p.negeri].filter(Boolean).join(', ');
    descHtml = `telah ${isFin ? 'terpilih sebagai <strong>FINALIS PUSINGAN AKHIR</strong> dan membentangkan karya' : 'menyertai serta membentangkan karya bertajuk'}<div class="font-heading font-bold text-sm text-[#111318] mt-1.5">"${esc(p.tajuk)}"</div>`;
    serial = `SIJ-${isFin ? 'FIN' : 'PST'}-${p.peserta_id}`;
  } else {
    const u = state.ssoProfiles.find(x => x.id === refId) || getSsoUser();
    if (!u) return;
    const isJuri = roleKind === 'JURI';
    title = 'SIJIL PENGHARGAAN DIGITAL';
    recipient = u.nama;
    subRole = isJuri ? (u.juri_gelaran || 'Ahli Panel Juri Penilai') : (hasRole('KETUA_URUSETIA') ? 'Ketua Urusetia Kolokium' : 'Urusetia Venue Rasmi');
    orgLine = u.organisasi || 'Jabatan Pendidikan Negeri Perak';
    descHtml = `atas sumbangan bakti, dedikasi dan kepakaran sebagai <strong>${esc(subRole)}</strong> dalam menjayakan`;
    serial = `SIJ-${isJuri ? 'JUR' : 'URU'}-${getEditionShortPrefix()}-${String(u.id).replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 6)}`;
  }

  const certHtml = `
  <div class="bg-white text-[#111318] rounded-2xl border-4 border-[#111318] overflow-hidden shadow-xl">
    <div class="perak-tristripe"></div>
    <div class="p-6 sm:p-9">
      <div class="border-2 border-amber-400/80 rounded-xl p-6 sm:p-8 text-center space-y-4">
        <div class="flex flex-col items-center gap-2">
          <div class="w-16 h-16 rounded-2xl bg-[#111318] border-2 border-amber-400 flex items-center justify-center shadow">
            ${KALUMPANG_SVG(44, '#FACC15')}
          </div>
          <div class="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#A16207]">${esc(ed.anjuran)}</div>
          <div class="text-[11px] font-semibold text-slate-600">${esc(ed.dikuasakan_oleh)}</div>
        </div>
        <div class="space-y-1">
          <h2 class="font-heading text-2xl sm:text-3xl font-extrabold tracking-wide text-[#111318]">${esc(title)}</h2>
          <div class="w-24 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p class="text-xs text-slate-600 pt-2">Dengan ini diperakui dan dirakamkan setinggi-tinggi penghargaan kepada</p>
        </div>
        <div class="space-y-1 py-1">
          <div class="font-heading text-xl sm:text-2xl font-extrabold text-[#111318] uppercase tracking-tight">${esc(recipient)}</div>
          <div class="text-xs font-bold text-[#A16207]">${esc(subRole)}</div>
          ${orgLine ? `<div class="text-xs text-slate-700 font-medium">${esc(orgLine)}</div>` : ''}
        </div>
        <div class="max-w-xl mx-auto space-y-2 text-xs text-slate-700 leading-relaxed">
          <div>${descHtml}</div>
          <div class="font-heading font-extrabold text-base sm:text-lg text-[#111318] pt-1">${esc(ed.nama_program)} (${esc(ed.tahun)})</div>
          <p class="italic text-slate-600">"${esc(ed.tema)}"</p>
          <div class="text-[11px] font-bold text-slate-700">Tarikh: ${esc(ed.tarikh)} · Lokasi: ${esc(ed.lokasi_utama)}</div>
        </div>
        <div class="pt-5 mt-3 border-t border-slate-200 grid grid-cols-3 gap-4 items-end">
          <div class="text-center space-y-1">
            <div class="h-10 border-b border-slate-400 w-32 mx-auto"></div>
            <div class="font-heading font-bold text-[11px] text-[#111318]">Pengarah Pendidikan</div>
            <div class="text-[10px] text-slate-600">Jabatan Pendidikan Negeri Perak</div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="p-1 bg-white border border-slate-200 rounded-lg scale-90">${MOCK_QR_SVG(serial)}</div>
            <div class="font-mono-code text-[10px] font-extrabold text-[#A16207]">${esc(serial)}</div>
            <div class="text-[9px] text-slate-600">Sijil Dijana Komputer · Sah Disemak</div>
          </div>
          <div class="text-center space-y-1">
            <div class="h-10 border-b border-slate-400 w-32 mx-auto"></div>
            <div class="font-heading font-bold text-[11px] text-[#111318]">Pegawai Pendidikan Daerah</div>
            <div class="text-[10px] text-slate-600">PPD Perak Tengah</div>
          </div>
        </div>
      </div>
    </div>
    <div class="perak-tristripe"></div>
  </div>`;

  window.__activeRoleCertHtml = certHtml;
  const filename = `eSijil_${serial}.pdf`;

  openModal(`
    <div class="shrink-0">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-3.5 flex items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">e-Sijil Rasmi 1 Muka Surat A4 · ${esc(serial)}</div>
          <h3 class="font-heading font-extrabold text-base">${esc(title)} — ${esc(recipient)}</h3>
        </div>
        <button type="button" aria-label="Tutup dialog" onclick="closeModal()" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-300">✕</button>
      </div>
    </div>
    <div class="flex-1 overflow-y-auto p-5 bg-slate-200/70">
      <div id="role-cert-preview-box">${certHtml}</div>
    </div>
    <div class="shrink-0 px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
      <span class="text-[11px] text-slate-600">Sijil digital bertema Warisan Bunga Kalumpang Perak sedia dimuat turun (1 muka surat A4).</span>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Tutup</button>
        <button id="btn-role-cert-pdf" type="button" onclick="downloadRoleCertPdf('${escJsAttr(filename)}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] text-xs font-extrabold flex items-center gap-1.5 shadow-md">
          <i data-lucide="file-down" class="w-4 h-4"></i>
          <span>Download PDF e-Sijil (A4)</span>
        </button>
        <button type="button" onclick="printRoleCert()" class="px-4 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak A4</span>
        </button>
      </div>
    </div>
  `, 'max-w-4xl', true);
}

function downloadRoleCertPdf(filename) {
  const sourceEl = document.getElementById('role-cert-preview-box');
  const btn = document.getElementById('btn-role-cert-pdf');
  recordAudit('ESIJIL', 'MUAT_TURUN_ESIJIL_PERANAN', `Memuat turun e-Sijil rasmi ${filename}.`);
  if (typeof window.html2pdf === 'function' && sourceEl) {
    if (btn) { btn.disabled = true; btn.innerHTML = '<span>⏳ Menjana PDF e-Sijil (A4)...</span>'; }
    exportSinglePageA4Pdf(sourceEl, filename, 10)
      .then(() => showToast(`🎓 e-Sijil "${filename}" (1 muka surat A4) berjaya dimuat turun!`))
      .catch(() => showToast('Gunakan butang Cetak A4 → Save as PDF untuk menyimpan sijil.', 'warn'))
      .finally(() => {
        if (btn) { btn.disabled = false; btn.innerHTML = '<i data-lucide="file-down" class="w-4 h-4"></i><span>Download PDF e-Sijil (A4)</span>'; refreshIcons(); }
      });
  } else {
    printRoleCert();
  }
}

function printRoleCert() {
  const printHost = document.getElementById('print-mc-sheet');
  if (printHost && window.__activeRoleCertHtml) printHost.innerHTML = window.__activeRoleCertHtml;
  showToast('🖨 Menghantar e-Sijil rasmi ke pencetak A4!');
  setTimeout(() => { try { window.print(); } catch (e) {} }, 120);
}

function openEditVenueModal(venueId) {
  const v = getVenue(venueId);
  if (!v) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Sunting Maklumat Venue · Super Admin</div>
        <h3 class="font-heading font-extrabold text-base">Edit ${esc(v.kod)} (${esc(v.nama)})</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveEditVenueModal(event, '${v.venue_id}')" class="p-5 space-y-3.5">
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kod Venue *</label>
          <input id="mv-kod" required type="text" value="${esc(v.kod)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs uppercase font-bold" />
        </div>
        <div class="sm:col-span-2">
          <label class="block text-xs font-bold text-slate-700 mb-1">Nama Venue *</label>
          <input id="mv-nama" required type="text" value="${esc(v.nama)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Lokasi Fizikal *</label>
          <input id="mv-lokasi" required type="text" value="${esc(v.lokasi)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kategori Venue *</label>
          <select id="mv-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-semibold">
            ${state.kategori.map(k => `<option value="${k.kategori_id}" ${v.kategori_id === k.kategori_id ? 'selected' : ''}>${esc(k.nama)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Pautan YouTube Live (Unlisted)</label>
          <input id="mv-yt" type="text" value="${esc(v.youtube_live_url || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kod Kehadiran Finalis (Hari Ini)</label>
          <input id="mv-finkod" type="text" value="${esc(v.kod_finalis_hari_ini || `FIN-${v.venue_id}-27`)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs uppercase font-bold" />
        </div>
      </div>
      <label class="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-950 cursor-pointer">
        <input id="mv-dewan" type="checkbox" ${v.isDewanBesar ? 'checked' : ''} class="accent-[#111318]" />
        <span>Jadikan Venue Utama / Spotlight Dewan Besar (Mod LED)</span>
      </label>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">Simpan Perubahan Venue</button>
      </div>
    </form>
  `);
}

function saveEditVenueModal(e, venueId) {
  e.preventDefault();
  const v = getVenue(venueId);
  if (!v) return;
  const isDewan = document.getElementById('mv-dewan').checked;
  if (isDewan) state.venues.forEach(item => { item.isDewanBesar = false; });

  const kat = getKategori(document.getElementById('mv-kat').value);
  const ytUrl = document.getElementById('mv-yt').value.trim();
  v.kod = document.getElementById('mv-kod').value.trim().toUpperCase();
  v.nama = document.getElementById('mv-nama').value.trim();
  v.lokasi = document.getElementById('mv-lokasi').value.trim();
  v.kategori_id = kat.kategori_id;
  v.kategori_nama = kat.nama;
  v.youtube_live_url = ytUrl;
  v.youtube_live_id = extractYoutubeId(ytUrl);
  v.kod_finalis_hari_ini = document.getElementById('mv-finkod').value.trim().toUpperCase();
  v.isDewanBesar = isDewan;
  v.kemaskini = formatNowTime();

  recordAudit('SUPER_ADMIN', 'EDIT_VENUE', `Menyunting ${v.kod} — ${v.nama} (${v.lokasi}).`);
  closeModal();
  renderCurrentPage();
  showToast(`${v.kod} (${v.nama}) berjaya dikemaskini ke seluruh sistem!`);
}

function openEditKategoriModal(katId) {
  const k = state.kategori.find(item => item.kategori_id === katId);
  if (!k) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Sunting Kategori · Super Admin</div>
        <h3 class="font-heading font-extrabold text-base">Edit Kategori ${esc(k.kod)} — ${esc(k.nama)}</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveEditKategoriModal(event, '${k.kategori_id}')" class="p-5 space-y-3.5">
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kod Kategori *</label>
          <input id="mk-kod" required maxlength="5" type="text" value="${esc(k.kod)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs uppercase font-bold" />
        </div>
        <div class="sm:col-span-2">
          <label class="block text-xs font-bold text-slate-700 mb-1">Nama Kategori *</label>
          <input id="mk-nama" required type="text" value="${esc(k.nama)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Penerangan</label>
        <input id="mk-desc" type="text" value="${esc(k.penerangan || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
      </div>
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Mod Penyertaan *</label>
          <select id="mk-jenis" onchange="const mx=document.getElementById('mk-maks'); if(this.value==='INDIVIDU'){mx.value=1;mx.disabled=true;}else{mx.disabled=false;if(Number(mx.value)<2)mx.value=3;}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white font-bold">
            <option value="BERKUMPULAN" ${k.jenis_penyertaan !== 'INDIVIDU' ? 'selected' : ''}>👥 Berkumpulan</option>
            <option value="INDIVIDU" ${k.jenis_penyertaan === 'INDIVIDU' ? 'selected' : ''}>👤 Individu Sahaja</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Maks Peserta (Termasuk Ketua) *</label>
          <input id="mk-maks" required type="number" min="1" max="10" ${k.jenis_penyertaan === 'INDIVIDU' ? 'disabled' : ''} value="${getKategoriMaxMembers(k)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs font-bold disabled:bg-slate-100" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Kuota Finalis Top-K *</label>
          <input id="mk-topk" required type="number" min="1" max="20" value="${k.kuota_finalis_top_k}" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs font-bold" />
        </div>
      </div>
      <div class="flex flex-wrap gap-3 text-xs font-bold text-slate-700 pt-1">
        <label class="flex items-center gap-1.5 cursor-pointer"><input id="mk-kertas" type="checkbox" ${k.wajib_kertas ? 'checked' : ''} class="accent-[#111318]" /> Wajib Kertas PDF</label>
        <label class="flex items-center gap-1.5 cursor-pointer"><input id="mk-slaid" type="checkbox" ${k.wajib_slaid ? 'checked' : ''} class="accent-[#111318]" /> Wajib Slaid</label>
        <label class="flex items-center gap-1.5 cursor-pointer"><input id="mk-poster" type="checkbox" ${k.wajib_poster ? 'checked' : ''} class="accent-[#111318]" /> Wajib Poster</label>
        <label class="flex items-center gap-1.5 cursor-pointer"><input id="mk-video" type="checkbox" ${k.wajib_video ? 'checked' : ''} class="accent-[#111318]" /> Wajib Video</label>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">Simpan Perubahan Kategori</button>
      </div>
    </form>
  `);
}

function saveEditKategoriModal(e, katId) {
  e.preventDefault();
  const k = state.kategori.find(item => item.kategori_id === katId);
  if (!k) return;
  k.kod = document.getElementById('mk-kod').value.trim().toUpperCase();
  k.nama = document.getElementById('mk-nama').value.trim();
  k.penerangan = document.getElementById('mk-desc').value.trim();
  k.jenis_penyertaan = document.getElementById('mk-jenis').value;
  k.maks_ahli = k.jenis_penyertaan === 'INDIVIDU' ? 1 : Math.max(2, Number(document.getElementById('mk-maks').value) || 3);
  k.kuota_finalis_top_k = Number(document.getElementById('mk-topk').value) || 3;
  k.wajib_kertas = document.getElementById('mk-kertas').checked;
  k.wajib_slaid = document.getElementById('mk-slaid').checked;
  k.wajib_poster = document.getElementById('mk-poster').checked;
  k.wajib_video = document.getElementById('mk-video').checked;
  state.venues.forEach(v => { if (v.kategori_id === k.kategori_id) v.kategori_nama = k.nama; });
  recordAudit('SUPER_ADMIN', 'EDIT_KATEGORI', `Menyunting kategori ${k.kod} — ${k.nama} (${k.jenis_penyertaan === 'INDIVIDU' ? 'Individu' : `Berkumpulan maks ${k.maks_ahli}`}, Top-${k.kuota_finalis_top_k}).`);
  closeModal();
  renderCurrentPage();
  showToast(`Kategori "${k.nama}" (${k.jenis_penyertaan === 'INDIVIDU' ? 'Individu 1 orang' : `Berkumpulan maks ${k.maks_ahli} orang`}) berjaya dikemaskini!`);
}

function handleAdminSaveVenue(e) {
  e.preventDefault();
  const kod = document.getElementById('adm-v-kod').value.trim().toUpperCase();
  const nama = document.getElementById('adm-v-nama').value.trim();
  const lokasi = document.getElementById('adm-v-lokasi').value.trim();
  const kat = getKategori(document.getElementById('adm-v-kat').value);
  const ytUrl = document.getElementById('adm-v-yt').value.trim();
  const isDewan = document.getElementById('adm-v-dewan').checked;

  if (isDewan) state.venues.forEach(v => { v.isDewanBesar = false; });

  if (ui.adminEditingVenueId) {
    const v = getVenue(ui.adminEditingVenueId);
    if (v) {
      v.kod = kod;
      v.nama = nama;
      v.lokasi = lokasi;
      v.kategori_id = kat.kategori_id;
      v.kategori_nama = kat.nama;
      v.youtube_live_url = ytUrl;
      v.youtube_live_id = extractYoutubeId(ytUrl);
      v.isDewanBesar = isDewan;
      v.kemaskini = formatNowTime();
      recordAudit('SUPER_ADMIN', 'SUNTING_VENUE', `Mengemaskini ${v.kod}: ${v.nama} (${v.lokasi}).`);
      showToast(`Venue ${v.kod} berjaya dikemaskini!`);
    }
    ui.adminEditingVenueId = null;
  } else {
    const nextNum = state.venues.length + 1;
    const vid = `V${nextNum}_${String(Date.now()).slice(-2)}`;
    state.venues.push({
      venue_id: vid,
      kod,
      nama,
      lokasi,
      kategori_id: kat.kategori_id,
      kategori_nama: kat.nama,
      isDewanBesar: isDewan,
      status_venue: 'LIVE',
      status_pembentangan: 'REHAT',
      peserta_semasa_id: null,
      peserta_seterusnya_id: null,
      youtube_live_url: ytUrl,
      youtube_live_id: extractYoutubeId(ytUrl),
      kod_finalis_hari_ini: `FIN-${kod.replace(/\s+/g, '')}-27`,
      penonton: 0,
      urusetia: 'Belum Diagih',
      kemaskini: formatNowTime(),
      aturcara: [{ masa: '09:00 AM', perkara: 'Persediaan Pembentangan Venue Baharu', status: 'SEMASA' }]
    });
    recordAudit('SUPER_ADMIN', 'TAMBAH_VENUE', `Menambah ${kod}: ${nama} (${lokasi}).`);
    showToast(`${nama} berjaya ditambah ke sistem!`);
  }
  renderCurrentPage();
}

function confirmDeleteVenue(venueId) {
  if (state.venues.length <= 1) {
    showToast('Sekurang-kurangnya 1 venue mesti dikekalkan dalam sistem.', 'warn');
    return;
  }
  const v = getVenue(venueId);
  if (!v) return;
  const linkedPeserta = state.peserta.filter(p => p.venue_awal_id === venueId).length;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Padam Venue "${esc(v.nama)}"?</h3>
      <p class="text-xs text-slate-600 leading-relaxed">
        Tindakan ini akan membuang <strong>${esc(v.kod)} (${esc(v.lokasi)})</strong> daripada Live Kolokium, Live Dashboard dan senarai pilihan venue.
        ${linkedPeserta ? `<span class="block mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-semibold">⚠ Nota: Terdapat ${linkedPeserta} peserta berdaftar di venue ini (mereka perlu diagihkan semula jika venue dipadam).</span>` : ''}
      </p>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button onclick="deleteVenueNow('${venueId}')" class="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold">Ya, Padam Venue</button>
      </div>
    </div>
  `);
}

function deleteVenueNow(venueId) {
  const idx = state.venues.findIndex(v => v.venue_id === venueId);
  if (idx < 0) return;
  const removed = state.venues.splice(idx, 1)[0];
  const fallbackVenueId = state.venues[0]?.venue_id || '';

  // Bersihkan rujukan yatim (orphan references) pada peserta, panel juri & staf
  if (fallbackVenueId) {
    state.peserta.forEach(p => {
      if (p.venue_awal_id === venueId) p.venue_awal_id = fallbackVenueId;
      if (p.venue_akhir_id === venueId) p.venue_akhir_id = fallbackVenueId;
    });
    state.kategori.forEach(k => {
      if (k.venue_akhir_id === venueId) k.venue_akhir_id = fallbackVenueId;
    });
  }
  Object.keys(state.panelJuriVenue || {}).forEach(k => {
    if (k.endsWith(`_${venueId}`)) delete state.panelJuriVenue[k];
  });
  state.ssoProfiles.forEach(u => {
    if (Array.isArray(u.assignedVenues)) {
      u.assignedVenues = u.assignedVenues.filter(vid => vid !== venueId);
    }
  });

  if (ui.adminEditingVenueId === venueId) ui.adminEditingVenueId = null;
  if (ui.adminJuryVenueId === venueId && fallbackVenueId) ui.adminJuryVenueId = fallbackVenueId;
  if (ui.urusetiaSelectedVenueId === venueId && fallbackVenueId) ui.urusetiaSelectedVenueId = fallbackVenueId;
  if (ui.ledSpotlightVenueId === venueId && fallbackVenueId) ui.ledSpotlightVenueId = fallbackVenueId;
  recordAudit('SUPER_ADMIN', 'PADAM_VENUE', `Memadam venue ${removed.kod} (${removed.nama}) & memindahkan rekod berkaitan ke ${fallbackVenueId || '—'}.`);
  closeModal();
  renderCurrentPage();
  showToast(`Venue ${removed.kod} telah dipadam & rekod berkaitan diselaraskan.`, 'warn');
}

function handleAdminSaveKategori(e) {
  e.preventDefault();
  const kod = document.getElementById('adm-k-kod').value.trim().toUpperCase();
  const nama = document.getElementById('adm-k-nama').value.trim();
  const penerangan = document.getElementById('adm-k-desc').value.trim() || 'Kategori penyertaan kolokium.';
  const jenis_penyertaan = document.getElementById('adm-k-jenis')?.value || 'BERKUMPULAN';
  const maks_ahli = jenis_penyertaan === 'INDIVIDU' ? 1 : Math.max(2, Number(document.getElementById('adm-k-maks')?.value) || 3);
  const topK = Number(document.getElementById('adm-k-topk').value) || 3;
  const wajib_kertas = document.getElementById('adm-k-w-kertas').checked;
  const wajib_slaid = document.getElementById('adm-k-w-slaid').checked;
  const wajib_poster = document.getElementById('adm-k-w-poster').checked;
  const wajib_video = document.getElementById('adm-k-w-video').checked;

  if (ui.adminEditingKategoriId) {
    const k = state.kategori.find(item => item.kategori_id === ui.adminEditingKategoriId);
    if (k) {
      k.kod = kod;
      k.nama = nama;
      k.penerangan = penerangan;
      k.jenis_penyertaan = jenis_penyertaan;
      k.maks_ahli = maks_ahli;
      k.kuota_finalis_top_k = topK;
      k.wajib_kertas = wajib_kertas;
      k.wajib_slaid = wajib_slaid;
      k.wajib_poster = wajib_poster;
      k.wajib_video = wajib_video;
      // Segerakkan nama kategori pada venue yang menggunakannya
      state.venues.forEach(v => { if (v.kategori_id === k.kategori_id) v.kategori_nama = nama; });
      recordAudit('SUPER_ADMIN', 'SUNTING_KATEGORI', `Mengemaskini kategori ${kod} — ${nama} (${jenis_penyertaan === 'INDIVIDU' ? 'Individu' : `Berkumpulan maks ${maks_ahli}`}, Top-${topK}).`);
      showToast(`Kategori "${nama}" berjaya dikemaskini!`);
    }
    ui.adminEditingKategoriId = null;
  } else {
    const kid = `CAT_${kod}_${String(Date.now()).slice(-2)}`;
    state.kategori.push({
      kategori_id: kid,
      kod,
      nama,
      penerangan,
      jenis_penyertaan,
      maks_ahli,
      kuota_finalis_top_k: topK,
      venue_akhir_id: state.venues[0]?.venue_id || 'V6',
      wajib_kertas,
      wajib_slaid,
      wajib_poster,
      wajib_video
    });
    recordAudit('SUPER_ADMIN', 'TAMBAH_KATEGORI', `Menambah kategori baharu ${kod} — ${nama} (${jenis_penyertaan === 'INDIVIDU' ? 'Individu' : `Berkumpulan maks ${maks_ahli}`}, Top-${topK}).`);
    showToast(`Kategori "${nama}" berjaya ditambah!`);
  }
  renderCurrentPage();
}

function confirmDeleteKategori(katId) {
  if (state.kategori.length <= 1) {
    showToast('Sekurang-kurangnya 1 kategori mesti dikekalkan dalam sistem.', 'warn');
    return;
  }
  const k = state.kategori.find(item => item.kategori_id === katId);
  if (!k) return;
  const linkedPeserta = state.peserta.filter(p => p.kategori_id === katId).length;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Padam Kategori "${esc(k.nama)}"?</h3>
      <p class="text-xs text-slate-600 leading-relaxed">
        Kategori <strong>${esc(k.kod)} — ${esc(k.nama)}</strong> akan dibuang daripada Borang Pendaftaran dan pilihan kategori.
        ${linkedPeserta ? `<span class="block mt-2 p-2.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 font-semibold">⚠ Nota: Terdapat ${linkedPeserta} peserta berdaftar di bawah kategori ini.</span>` : ''}
      </p>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button onclick="deleteKategoriNow('${katId}')" class="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold">Ya, Padam Kategori</button>
      </div>
    </div>
  `);
}

function deleteKategoriNow(katId) {
  const idx = state.kategori.findIndex(k => k.kategori_id === katId);
  if (idx < 0) return;
  const removed = state.kategori.splice(idx, 1)[0];
  const fallbackKat = state.kategori[0];

  // Bersihkan rujukan yatim (orphan references) pada peserta, venue & keputusan
  if (fallbackKat) {
    state.peserta.forEach(p => {
      if (p.kategori_id === katId) p.kategori_id = fallbackKat.kategori_id;
    });
    state.venues.forEach(v => {
      if (v.kategori_id === katId) {
        v.kategori_id = fallbackKat.kategori_id;
        v.kategori_nama = fallbackKat.nama;
      }
    });
  }
  if (state.pengesahanFinalisAwal && state.pengesahanFinalisAwal[katId]) delete state.pengesahanFinalisAwal[katId];
  if (state.keputusanRasmi && state.keputusanRasmi[katId]) delete state.keputusanRasmi[katId];

  if (ui.adminEditingKategoriId === katId) ui.adminEditingKategoriId = null;
  if (ui.daftarKategori === katId && fallbackKat) ui.daftarKategori = fallbackKat.kategori_id;
  if (ui.adminFilterKategori === katId && fallbackKat) ui.adminFilterKategori = fallbackKat.kategori_id;
  recordAudit('SUPER_ADMIN', 'PADAM_KATEGORI', `Memadam kategori ${removed.kod} (${removed.nama}) & memindahkan rekod berkaitan ke ${fallbackKat?.nama || '—'}.`);
  closeModal();
  renderCurrentPage();
  showToast(`Kategori "${removed.nama}" telah dipadam & rekod berkaitan diselaraskan.`, 'warn');
}

function getSystemDataStats() {
  const totalScores = state.peserta.reduce((sum, p) => sum + (p.markah_awal_juri?.length || 0) + (p.markah_akhir_juri?.length || 0), 0);
  const staffOnly = state.ssoProfiles.filter(u => u.id !== 'guest' && !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
  const pesertaSso = state.ssoProfiles.filter(u => u.peranan.includes('PESERTA_KETUA') || u.peranan.includes('PESERTA_AHLI'));
  const finalisHadir = state.peserta.filter(p => p.hadir_akhir).length;
  return {
    peserta: state.peserta.length,
    pesertaSso: pesertaSso.length,
    markah: totalScores,
    offlinePending: ui.juriPendingSync.length,
    venues: state.venues.length,
    kategori: state.kategori.length,
    staf: staffOnly.length,
    juri: getAppointedJudges().length,
    kehadiran: state.kehadiranVenue.length,
    finalisHadir,
    news: state.news.length,
    repositari: state.repositari.length,
    pegawai: state.pegawai.length,
    arkib: (state.arkibEdisi || []).length,
    audit: state.auditLogs.length
  };
}

function renderAdminEdisiAndAuditTab() {
  const ed = state.edisiAktif;
  const st = getSystemDataStats();
  const nextYr = Number(ed.tahun) + 1;
  const arkibList = state.arkibEdisi || [];

  return `
  <div class="space-y-6">
    <!-- 1. PUSAT KAWALAN DATA, BACKUP, KITARAN TAHUNAN & ZON RESET -->
    <section class="academic-card overflow-hidden border-2 border-[#111318]">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Super Admin · Kitaran Hayat Data &amp; Edisi Tahunan</div>
          <h3 class="font-heading font-extrabold text-base sm:text-lg">Pusat Kawalan Data, Backup (Export/Import) &amp; Reset Sistem</h3>
          <p class="text-[11px] text-slate-300 mt-0.5">Urus sandaran penuh JSON, penjanaan edisi tahun berikutnya, pemulihan arkib dan tetapan semula data secara selamat.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-3 py-1 rounded-full bg-amber-400 text-[#111318] font-mono-code font-extrabold text-xs">
            Edisi Aktif: ${esc(ed.edisi_id)} (${esc(ed.tahun)})
          </span>
          <button type="button" onclick="openEditionConfigModal()" class="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs transition">
            ✎ Ubah Identiti
          </button>
        </div>
      </div>

      <!-- Ringkasan Rekod Semasa -->
      <div class="px-5 py-3 bg-[#F8F7F4] border-b border-[#E5E2DA] grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-xs">
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-[#111318]">${st.peserta}</div><div class="text-[10px] text-slate-500 font-semibold">Peserta</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-[#A16207]">${st.markah}</div><div class="text-[10px] text-slate-500 font-semibold">Rekod Markah</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-emerald-700">${st.kehadiran}</div><div class="text-[10px] text-slate-500 font-semibold">Kehadiran</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-sky-700">${st.venues} / ${st.kategori}</div><div class="text-[10px] text-slate-500 font-semibold">Venue / Kat.</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-purple-700">${st.news} / ${st.repositari}</div><div class="text-[10px] text-slate-500 font-semibold">News / Repo</div></div>
        <div class="p-2 rounded-lg bg-white border border-slate-200"><div class="font-mono-code font-extrabold text-slate-800">${st.arkib}</div><div class="text-[10px] text-slate-500 font-semibold">Arkib Edisi</div></div>
      </div>

      <div class="p-5 grid lg:grid-cols-3 gap-5">
        <!-- KAD A: JANA EDISI TAHUN BERIKUTNYA (GENERATE NEW YEAR EVENT) -->
        <div class="rounded-2xl border-2 border-amber-400/70 bg-gradient-to-b from-amber-50/70 to-white p-4 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 text-[10px] font-extrabold uppercase tracking-wider">Kitaran Multi-Tahun</span>
              <span class="font-mono-code text-xs font-extrabold text-[#A16207]">${esc(ed.tahun)} → ${nextYr}</span>
            </div>
            <h4 class="font-heading font-extrabold text-base text-[#111318]">Generate New Year Event</h4>
            <p class="text-xs text-slate-600 leading-relaxed">
              Jana edisi tahun baharu (<strong>${nextYr}</strong>) secara berpandu: arkibkan edisi <strong>${esc(ed.edisi_id)}</strong>, pindahkan karya layak ke Repositari, kekalkan struktur Venue/Kategori/Rubrik/Pegawai, dan bersihkan rekod operasi lama.
            </p>
            <div class="p-2.5 rounded-xl bg-white border border-amber-200 text-[11px] space-y-1 text-slate-700">
              <div><strong>Program:</strong> ${esc(ed.nama_program)} (${esc(ed.tahun)})</div>
              <div class="truncate"><strong>Anjuran:</strong> ${esc(ed.anjuran)}</div>
              <div class="truncate"><strong>Dikuasakan:</strong> ${esc(ed.dikuasakan_oleh)}</div>
            </div>
          </div>
          <button type="button" onclick="openGenerateNewYearModal()" class="w-full py-2.5 px-4 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-xs shadow-md transition flex items-center justify-center gap-2">
            <span>✨</span>
            <span>Jana Edisi Tahun Baharu (${nextYr}) →</span>
          </button>
        </div>

        <!-- KAD B: EXPORT ALL DATA & IMPORT ALL DATA (JSON BACKUP / RESTORE) -->
        <div class="rounded-2xl border-2 border-emerald-300/80 bg-gradient-to-b from-emerald-50/50 to-white p-4 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-extrabold uppercase tracking-wider">Sandaran &amp; Pemulihan</span>
              <span class="font-mono-code text-[11px] font-bold text-emerald-800">Format .JSON</span>
            </div>
            <h4 class="font-heading font-extrabold text-base text-[#111318]">Export &amp; Import All Data</h4>
            <p class="text-xs text-slate-600 leading-relaxed">
              Muat turun salinan lengkap <strong>keseluruhan sistem</strong> (konfigurasi edisi, venue, kategori, rubrik, pegawai, staf/juri, peserta, markah, pengesahan, kehadiran, news, repositori, arkib &amp; log audit) atau pulihkan semula daripada fail <code class="font-mono-code bg-slate-100 px-1 rounded">.json</code>.
            </p>
            <div class="p-2.5 rounded-xl bg-white border border-emerald-200 text-[11px] text-emerald-950 space-y-1">
              <div>✔ Pratonton &amp; semakan skema automatik sebelum Import</div>
              <div>✔ Simpanan automatik ke storan pelayar (<code class="font-mono-code">localStorage</code>)</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="exportAllSystemData()" class="py-2.5 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs shadow-sm transition flex items-center justify-center gap-1.5">
              <span>⬇</span>
              <span>Export All Data</span>
            </button>
            <button type="button" onclick="openImportAllDataModal()" class="py-2.5 px-3 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-extrabold text-xs shadow-sm transition flex items-center justify-center gap-1.5">
              <span>⬆</span>
              <span>Import All Data</span>
            </button>
          </div>
        </div>

        <!-- KAD C: ZON BAHAYA — RESET BAHAGIAN TERTENTU & ONE BUTTON RESET ALL -->
        <div class="rounded-2xl border-2 border-red-400/80 bg-gradient-to-b from-red-50/75 to-white p-4 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider">Zon Bahaya · Kawalan Ketat</span>
              <span class="font-mono-code text-[11px] font-extrabold text-red-700">11 Modul</span>
            </div>
            <h4 class="font-heading font-extrabold text-base text-red-950">Reset Bahagian &amp; One Button Reset All</h4>
            <p class="text-xs text-red-900/90 leading-relaxed">
              Pilih sama ada hendak mereset <strong>bahagian tertentu sahaja</strong> (cth: markah juri selepas raptai, kehadiran, berita) atau melaksanakan <strong>One Button Reset All</strong> keseluruhan sistem dengan amaran 2-langkah.
            </p>
            <div class="p-2.5 rounded-xl bg-white border border-red-200 text-[11px] text-red-900 space-y-1">
              <div>🛡 <strong>Anti-Lockout:</strong> Akaun Super Admin aktif sentiasa dilindungi.</div>
              <div>⚠ <strong>Amaran:</strong> Disyorkan klik <strong>Export All Data</strong> sebelum reset.</div>
            </div>
          </div>
          <div class="space-y-2">
            <button type="button" onclick="openSelectiveResetModal()" class="w-full py-2 px-3 rounded-xl bg-white hover:bg-amber-50 border-2 border-[#111318] text-[#111318] font-extrabold text-xs transition flex items-center justify-center gap-1.5">
              <span>⚙</span>
              <span>Reset Bahagian Tertentu (11 Pilihan)</span>
            </button>
            <button type="button" onclick="openResetAllModal()" class="w-full py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition flex items-center justify-center gap-1.5">
              <span>⚠</span>
              <span>One Button Reset All</span>
            </button>
          </div>
        </div>
      </div>

      <!-- SENARAI ARKIB EDISI TERDAHULU (HASIL GENERATE NEW YEAR EVENT) -->
      <div class="px-5 pb-5">
        <div class="rounded-xl border border-[#E5E2DA] bg-[#F8F7F4] p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-widest text-[#A16207]">Arkib Snapshot Edisi Tahunan</div>
              <h4 class="font-heading font-extrabold text-sm text-[#111318]">Arkib Edisi Terdahulu (${arkibList.length})</h4>
            </div>
            <span class="text-[11px] text-slate-500">Dijana secara automatik setiap kali anda menekan <strong>Generate New Year Event</strong>.</span>
          </div>
          ${arkibList.length ? `
            <div class="grid md:grid-cols-2 gap-3">
              ${arkibList.map(ar => `
                <div class="p-3.5 rounded-xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div class="min-w-0 space-y-0.5">
                    <div class="flex items-center gap-2">
                      <span class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 font-mono-code font-bold text-[10px]">${esc(ar.edisi_id)}</span>
                      <span class="font-heading font-bold text-xs text-[#111318] truncate">${esc(ar.nama_program)} (${esc(ar.tahun)})</span>
                    </div>
                    <div class="text-[11px] text-slate-500">
                      Diarkib: ${esc(ar.diarkib_pada)} · <strong>${ar.ringkasan?.peserta || 0}</strong> Peserta · <strong>${ar.ringkasan?.kehadiran || 0}</strong> Kehadiran · <strong>${ar.ringkasan?.news || 0}</strong> Berita
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" onclick="downloadArchivedEdition('${esc(ar.arkib_id)}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 text-[11px] font-bold">
                      ⬇ JSON
                    </button>
                    <button type="button" onclick="confirmRestoreArchivedEdition('${esc(ar.arkib_id)}')" class="px-2.5 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold">
                      ↺ Pulih
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-300 px-4 py-3">
              Belum ada edisi terdahulu diarkibkan. Apabila anda menjana <strong>Edisi ${nextYr}</strong>, salinan penuh <strong>${esc(ed.edisi_id)}</strong> akan disimpan di sini untuk muat turun atau pemulihan pantas.
            </div>
          `}
        </div>
      </div>
    </section>

    <!-- 1B. TETAPAN TARIKH COUNTDOWN, GARIS MASA FASA & DOKUMEN RASMI (LAMAN UTAMA) -->
    <section class="grid lg:grid-cols-12 gap-6">
      <!-- Kiri: Kemaskini Tarikh Countdown & Garis Masa 4 Fasa -->
      <form onsubmit="saveHomeScheduleSettings(event)" class="lg:col-span-7 academic-card overflow-hidden">
        <div class="perak-tristripe"></div>
        <div class="px-5 py-4 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Laman Utama · Kawalan Tarikh &amp; Fasa</div>
            <h3 class="font-heading font-extrabold text-base">Tetapan Countdown &amp; Garis Masa Program</h3>
            <p class="text-[11px] text-slate-300">Tarikh &amp; fasa yang dikemaskini di sini terus dipaparkan secara langsung pada Kiraan Detik &amp; Takwim Laman Utama.</p>
          </div>
          <button type="submit" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs whitespace-nowrap shadow-sm">
            Simpan Tarikh &amp; Fasa
          </button>
        </div>

        <div class="p-5 space-y-4 text-xs">
          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label for="adm-status-daftar" class="block font-bold text-slate-700 mb-1">Status Borang Pendaftaran Peserta *</label>
              <select id="adm-status-daftar" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold">
                <option value="BUKA" ${ed.status_pendaftaran !== 'TUTUP' ? 'selected' : ''}>🟢 DIBUKA — Terima Pendaftaran Baharu</option>
                <option value="TUTUP" ${ed.status_pendaftaran === 'TUTUP' ? 'selected' : ''}>🔒 DITUTUP — Kunci Borang &amp; Suntingan</option>
              </select>
            </div>
            <div>
              <label for="adm-mod-lulus" class="block font-bold text-slate-700 mb-1">Mod Semakan Pendaftaran Baharu *</label>
              <select id="adm-mod-lulus" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold">
                <option value="MENUNGGU" ${ed.mod_kelulusan_daftar !== 'AUTO_LULUS' ? 'selected' : ''}>⏳ MENUNGGU — Wajib Disahkan Ketua Urusetia (Disyorkan)</option>
                <option value="AUTO_LULUS" ${ed.mod_kelulusan_daftar === 'AUTO_LULUS' ? 'selected' : ''}>✔ DILULUSKAN Automatik</option>
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-2 gap-3">
            <div>
              <label for="adm-cd-sasaran" class="block font-bold text-slate-700 mb-1">Sasaran Kiraan Detik (Countdown) *</label>
              <select id="adm-cd-sasaran" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold">
                <option value="TUTUP_DAFTAR" ${ed.countdown_sasaran === 'TUTUP_DAFTAR' ? 'selected' : ''}>Tarikh Tutup Pendaftaran Peserta</option>
                <option value="HARI_KOLOKIUM" ${(!ed.countdown_sasaran || ed.countdown_sasaran === 'HARI_KOLOKIUM') ? 'selected' : ''}>Hari Pembukaan Kolokium</option>
                <option value="HARI_AKHIR" ${ed.countdown_sasaran === 'HARI_AKHIR' ? 'selected' : ''}>Hari Pusingan Akhir &amp; Penutupan</option>
              </select>
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Fasa Semasa Program (Aktif di Takwim) *</label>
              <select id="adm-fasa-semasa" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold">
                ${(ed.garis_masa || INITIAL_STATE.edisiAktif.garis_masa).map((g, i) => `
                  <option value="${esc(g.id)}" ${ed.fasa_semasa === g.id ? 'selected' : ''}>Fasa ${i + 1}: ${esc(g.label)}</option>
                `).join('')}
              </select>
            </div>
          </div>

          <div class="grid sm:grid-cols-3 gap-3">
            <div>
              <label class="block font-bold text-slate-700 mb-1">Tarikh &amp; Masa Tutup Daftar</label>
              <input id="adm-iso-tutup" type="datetime-local" value="${esc((ed.tarikh_tutup_iso || '2027-07-31T23:59').slice(0, 16))}" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-mono-code text-[11px] bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Tarikh &amp; Masa Mula Kolokium</label>
              <input id="adm-iso-mula" type="datetime-local" value="${esc((ed.tarikh_mula_iso || '2027-08-12T08:30').slice(0, 16))}" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-mono-code text-[11px] bg-white" />
            </div>
            <div>
              <label class="block font-bold text-slate-700 mb-1">Tarikh &amp; Masa Hari Akhir</label>
              <input id="adm-iso-akhir" type="datetime-local" value="${esc((ed.tarikh_hari_akhir_iso || '2027-08-13T08:30').slice(0, 16))}" class="w-full px-2.5 py-2 rounded-xl border border-slate-300 font-mono-code text-[11px] bg-white" />
            </div>
          </div>

          <div class="space-y-2 pt-2 border-t border-slate-100">
            <div class="font-extrabold text-[#111318]">Sunting Label &amp; Tarikh 4 Fasa Garis Masa:</div>
            <div class="space-y-2">
              ${(ed.garis_masa || INITIAL_STATE.edisiAktif.garis_masa).map((g, idx) => `
                <div class="grid sm:grid-cols-12 gap-2 p-2.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] items-center">
                  <div class="sm:col-span-1 font-mono-code font-extrabold text-center text-[#A16207]">#${idx + 1}</div>
                  <input id="adm-gm-label-${idx}" type="text" value="${esc(g.label)}" placeholder="Nama Fasa" class="sm:col-span-6 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold" />
                  <input id="adm-gm-tarikh-${idx}" type="text" value="${esc(g.tarikh)}" placeholder="Tarikh paparan" class="sm:col-span-5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono-code text-[11px]" />
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </form>

      <!-- Kanan: Pengurusan Sudut Muat Turun Dokumen Rasmi -->
      <div class="lg:col-span-5 academic-card overflow-hidden flex flex-col">
        <div class="perak-tristripe"></div>
        <div class="px-5 py-4 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Dokumen_Rasmi · Laman Utama</div>
            <h3 class="font-heading font-extrabold text-base">Sudut Dokumen Rasmi (${(state.dokumenRasmi || []).length})</h3>
          </div>
          <button type="button" onclick="openDokumenRasmiModal()" class="px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs">
            + Tambah Dokumen
          </button>
        </div>
        <div class="p-4 space-y-2.5 flex-1 max-h-[430px] overflow-y-auto">
          ${(state.dokumenRasmi || []).length ? state.dokumenRasmi.map(doc => `
            <div class="p-3 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-1.5 text-xs">
              <div class="flex items-center justify-between gap-2">
                <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-mono-code text-[10px] font-extrabold">${esc(doc.kategori)} · ${esc(doc.format)}</span>
                <div class="flex items-center gap-1">
                  <button type="button" onclick="openDokumenRasmiModal('${esc(doc.doc_id)}')" class="px-2 py-0.5 rounded bg-[#111318] text-amber-300 text-[10px] font-bold">✎ Edit</button>
                  <button type="button" onclick="confirmDeleteDokumenRasmi('${esc(doc.doc_id)}')" class="px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold">Padam</button>
                </div>
              </div>
              <div class="font-heading font-bold text-[#111318]">${esc(doc.tajuk)}</div>
              <div class="text-[11px] text-slate-600 line-clamp-2">${esc(doc.penerangan)}</div>
            </div>
          `).join('') : `<div class="p-6 text-center text-xs text-slate-500">Belum ada dokumen rasmi ditambah.</div>`}
        </div>
      </div>
    </section>

    <!-- 2. PENGURUSAN DIREKTORI PEGAWAI BERTANGGUNGJAWAB (CHATBOT & HUBUNGI KAMI) -->
    <section class="academic-card overflow-hidden">
      <div class="perak-tristripe"></div>
      <div class="px-5 py-4 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Config_Pegawai · Eskalasi ChatBot &amp; Portal Hubungi</div>
          <h3 class="font-heading font-extrabold text-base">Direktori Pegawai Bertanggungjawab (${state.pegawai.length})</h3>
          <p class="text-[11px] text-slate-300">Sebarang perubahan di sini terus dikemaskini pada senarai Direktori ChatBot serta butang WhatsApp &amp; E-mel eskalasi automatik.</p>
        </div>
        <button type="button" onclick="openPegawaiModal()" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs whitespace-nowrap shadow-sm">
          + Tambah Pegawai Baharu
        </button>
      </div>
      <div class="p-5">
        ${state.pegawai.length ? `
          <div class="grid md:grid-cols-2 gap-4">
            ${state.pegawai.map(pg => `
              <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] flex flex-col justify-between gap-3">
                <div class="space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${esc(pg.pegawai_id)}</span>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="openPegawaiModal('${pg.pegawai_id}')" class="px-2.5 py-1 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 text-[11px] font-extrabold">✎ Edit</button>
                      <button type="button" onclick="confirmDeletePegawai('${pg.pegawai_id}')" class="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold">Padam</button>
                    </div>
                  </div>
                  <div class="text-xs font-extrabold text-[#A16207] pt-1">${esc(pg.skop)}</div>
                  <div class="font-heading font-bold text-sm text-[#111318]">${esc(pg.nama)}</div>
                  <div class="text-xs text-slate-600">${esc(pg.jawatan)}</div>
                </div>
                <div class="pt-2.5 border-t border-slate-200/80 grid sm:grid-cols-2 gap-2 text-[11px]">
                  <div class="flex items-center gap-1.5 text-emerald-800 font-mono-code truncate">
                    <span>💬</span>
                    <a href="https://wa.me/${esc(pg.whatsapp)}" target="_blank" rel="noopener" class="underline hover:text-emerald-950 truncate">+${esc(pg.whatsapp)}</a>
                  </div>
                  <div class="flex items-center gap-1.5 text-slate-700 font-mono-code truncate">
                    <span>✉️</span>
                    <a href="mailto:${esc(pg.email)}" class="underline hover:text-[#111318] truncate">${esc(pg.email)}</a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="text-center py-8 text-xs text-slate-500">Tiada pegawai didaftarkan. Klik <strong>+ Tambah Pegawai Baharu</strong> untuk menambah direktori rujukan ChatBot.</div>
        `}
      </div>
    </section>

    <!-- 2B. PENGURUSAN PANGKALAN PENGETAHUAN FAQ CHATBOT (PAKEJ E) -->
    ${renderAdminChatbotFaqCard()}

    <!-- 3. AUDIT LOG SISTEM -->
    <section class="academic-card overflow-hidden">
      <div class="px-5 py-3.5 bg-[#111318] text-white flex items-center justify-between gap-2">
        <div class="font-heading font-bold text-sm">Audit Log Sistem (${state.auditLogs.length})</div>
        <span class="text-[11px] text-amber-300 font-mono-code">Jejak Semua Tindakan Sensitif</span>
      </div>
      <div class="divide-y divide-slate-100 max-h-96 overflow-y-auto text-xs">
        ${state.auditLogs.length ? state.auditLogs.map(l => `
          <div class="p-3.5 space-y-1">
            <div class="flex items-center justify-between">
              <span class="px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-mono-code font-bold text-[10px]">${esc(l.tindakan)}</span>
              <span class="font-mono-code text-slate-400 text-[10px]">${esc(l.masa)}</span>
            </div>
            <div class="text-slate-800">${esc(l.butiran)}</div>
            <div class="text-[10px] font-mono-code text-slate-500">Oleh: ${esc(l.actor)}</div>
          </div>
        `).join('') : `
          <div class="p-6 text-center text-slate-500">Tiada rekod audit lagi.</div>
        `}
      </div>
    </section>
  </div>`;
}

// ==========================================================================
// PAKEJ E: EDITOR PENGETAHUAN CHATBOT (FAQ KERTAS KONSEP · SUPER ADMIN)
// ==========================================================================
function renderAdminChatbotFaqCard() {
  const faqs = state.chatbotFaq || [];
  return `
  <section id="admin-chatbot-faq-card" class="academic-card overflow-hidden">
    <div class="perak-tristripe"></div>
    <div class="px-5 py-4 bg-[#111318] text-white flex flex-wrap items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Pangkalan Pengetahuan Gemini ChatBot · Kertas Konsep</div>
        <h3 class="font-heading font-extrabold text-base">Editor Soalan Lazim (FAQ) ChatBot (${faqs.length} Entri)</h3>
        <p class="text-[11px] text-slate-300">Tambah atau kemas kini jawapan rasmi Kertas Konsep supaya ChatBot Kolokium sentiasa menjawab tepat mengikut perubahan tahunan.</p>
      </div>
      <button type="button" onclick="openChatbotFaqModal()" class="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111318] font-extrabold text-xs whitespace-nowrap shadow-sm">
        + Tambah Entri FAQ ChatBot
      </button>
    </div>
    <div class="p-5">
      ${faqs.length ? `
        <div class="grid md:grid-cols-2 gap-3.5">
          ${faqs.map(f => `
            <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] flex flex-col justify-between gap-2.5 text-xs">
              <div class="space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono-code text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#111318] text-amber-300">${esc(f.faq_id)} · ${esc(f.rujukan || 'FAQ')}</span>
                  <div class="flex items-center gap-1">
                    <button type="button" onclick="openChatbotFaqModal('${escJsAttr(f.faq_id)}')" class="px-2 py-1 rounded-lg bg-[#111318] text-amber-300 text-[10px] font-bold">✎ Edit</button>
                    <button type="button" onclick="deleteChatbotFaq('${escJsAttr(f.faq_id)}')" aria-label="Padam FAQ ${esc(f.faq_id)}" class="px-2 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200 text-[10px] font-bold">Padam</button>
                  </div>
                </div>
                <div class="font-heading font-bold text-sm text-[#111318]">${esc(f.soalan)}</div>
                <p class="text-[11px] text-slate-600 leading-relaxed line-clamp-3">${esc(f.jawapan)}</p>
              </div>
              <div class="pt-2 border-t border-slate-200 text-[10px] font-mono-code text-[#A16207] truncate">
                Kata kunci: ${esc(f.kata_kunci)}
              </div>
            </div>
          `).join('')}
        </div>
      ` : `<div class="p-6 text-center text-xs text-slate-500">Belum ada entri FAQ khusus ditambah.</div>`}
    </div>
  </section>`;
}

function openChatbotFaqModal(faqId = null) {
  const existing = faqId ? (state.chatbotFaq || []).find(f => f.faq_id === faqId) : null;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Pengetahuan ChatBot · Super Admin</div>
        <h3 class="font-heading font-extrabold text-base">${existing ? `Sunting FAQ ${esc(existing.faq_id)}` : 'Tambah Entri FAQ ChatBot Baharu'}</h3>
      </div>
      <button type="button" aria-label="Tutup dialog" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveChatbotFaqModal(event, '${escJsAttr(faqId || '')}')" class="p-5 space-y-3.5">
      <div>
        <label for="faq-soalan" class="block text-xs font-bold text-slate-700 mb-1">Soalan Contoh *</label>
        <input id="faq-soalan" required type="text" value="${esc(existing?.soalan || '')}" placeholder="Contoh: Bilakah tarikh penyerahan slaid akhir?" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label for="faq-kw" class="block text-xs font-bold text-slate-700 mb-1">Kata Kunci Pencetus (pisahkan koma) *</label>
          <input id="faq-kw" required type="text" value="${esc(existing?.kata_kunci || '')}" placeholder="slaid, pptx, tarikh hantar, pembentangan" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
        </div>
        <div>
          <label for="faq-ruj" class="block text-xs font-bold text-slate-700 mb-1">Sumber / Seksyen Kertas Konsep</label>
          <input id="faq-ruj" type="text" value="${esc(existing?.rujukan || 'Kertas Konsep · Seksyen Umum')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>
      <div>
        <label for="faq-jawapan" class="block text-xs font-bold text-slate-700 mb-1">Jawapan Rasmi ChatBot *</label>
        <textarea id="faq-jawapan" required rows="4" placeholder="Taip jawapan rasmi (menyokong **teks tebal**)..." class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs">${esc(existing?.jawapan || '')}</textarea>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">Simpan FAQ ChatBot</button>
      </div>
    </form>
  `);
}

function saveChatbotFaqModal(e, faqId) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  if (!Array.isArray(state.chatbotFaq)) state.chatbotFaq = [];
  const soalan = document.getElementById('faq-soalan').value.trim();
  const kata_kunci = document.getElementById('faq-kw').value.trim();
  const rujukan = document.getElementById('faq-ruj').value.trim() || 'Kertas Konsep';
  const jawapan = document.getElementById('faq-jawapan').value.trim();
  if (faqId) {
    const f = state.chatbotFaq.find(x => x.faq_id === faqId);
    if (f) Object.assign(f, { soalan, kata_kunci, rujukan, jawapan });
    recordAudit('SUPER_ADMIN', 'EDIT_FAQ_CHATBOT', `Mengemaskini FAQ ChatBot ${faqId}: ${soalan}.`);
  } else {
    const newId = `FAQ-${String(state.chatbotFaq.length + 1).padStart(2, '0')}`;
    state.chatbotFaq.push({ faq_id: newId, soalan, kata_kunci, rujukan, jawapan });
    recordAudit('SUPER_ADMIN', 'TAMBAH_FAQ_CHATBOT', `Menambah FAQ ChatBot ${newId}: ${soalan}.`);
  }
  closeModal();
  renderCurrentPage();
  showToast('✔ Pangkalan pengetahuan ChatBot berjaya dikemaskini!');
}

function deleteChatbotFaq(faqId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const idx = (state.chatbotFaq || []).findIndex(f => f.faq_id === faqId);
  if (idx < 0) return;
  const removed = state.chatbotFaq.splice(idx, 1)[0];
  recordAudit('SUPER_ADMIN', 'PADAM_FAQ_CHATBOT', `Memadam FAQ ChatBot ${removed.faq_id}.`);
  renderCurrentPage();
  showToast(`FAQ "${removed.soalan}" dipadam.`, 'warn');
}

// ==========================================================================
// ENJIN SUPER ADMIN: EXPORT / IMPORT ALL DATA, RESET BAHAGIAN, RESET ALL & GENERATE NEW YEAR
// ==========================================================================
function buildBackupTimestamp() {
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
}

function triggerJsonDownload(payloadObj, filename) {
  const blob = new Blob([JSON.stringify(payloadObj, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 200);
}

function buildFullBackupEnvelope(sourceState = state, includeOffline = true) {
  const stData = deepClone(sourceState);
  const totalScores = (stData.peserta || []).reduce((s, p) => s + (p.markah_awal_juri?.length || 0) + (p.markah_akhir_juri?.length || 0), 0);
  const envelope = {
    schema: 'KOLOKIUM_PERAK_FULL_BACKUP',
    schema_version: '2.0',
    exported_at: new Date().toISOString(),
    exported_by: getSsoUser().email || 'admin.kolokium@moe-dl.edu.my',
    edisi_id: stData.edisiAktif?.edisi_id || 'KOL2027',
    tahun: stData.edisiAktif?.tahun || 2027,
    nama_program: stData.edisiAktif?.nama_program || 'Kolokium',
    summary: {
      peserta: (stData.peserta || []).length,
      rekod_markah: totalScores,
      venues: (stData.venues || []).length,
      kategori: (stData.kategori || []).length,
      pengguna_sso: (stData.ssoProfiles || []).length,
      kehadiran_venue: (stData.kehadiranVenue || []).length,
      news: (stData.news || []).length,
      repositari: (stData.repositari || []).length,
      pegawai: (stData.pegawai || []).length,
      arkib_edisi: (stData.arkibEdisi || []).length,
      audit_logs: (stData.auditLogs || []).length
    },
    data: stData
  };
  if (includeOffline) {
    envelope.juri_offline_store = {
      juriScores: deepClone(ui.juriScores || {}),
      juriNotes: deepClone(ui.juriNotes || {}),
      juriLocked: deepClone(ui.juriLocked || {}),
      juriPendingSync: deepClone(ui.juriPendingSync || []),
      juriLastSavedAt: ui.juriLastSavedAt || '',
      juriLastSyncedAt: ui.juriLastSyncedAt || ''
    };
  }
  return envelope;
}

function exportAllSystemData(silentRefresh = false) {
  if (!hasRole('SUPER_ADMIN')) {
    showToast('Hanya Super Admin dibenarkan mengeksport semua data sistem.', 'error');
    return;
  }
  const envelope = buildFullBackupEnvelope(state, true);
  const safeEdisi = String(envelope.edisi_id || 'KOLOKIUM').replace(/[^A-Za-z0-9_-]/g, '');
  const filename = `Kolokium_Backup_${safeEdisi}_${buildBackupTimestamp()}.json`;
  triggerJsonDownload(envelope, filename);
  recordAudit('SUPER_ADMIN', 'EXPORT_ALL_DATA', `Mengeksport sandaran penuh ${filename} (${envelope.summary.peserta} peserta, ${envelope.summary.rekod_markah} markah, ${envelope.summary.kehadiran_venue} kehadiran, ${envelope.summary.news} berita).`);
  if (!silentRefresh) renderCurrentPage();
  showToast(`Sandaran penuh berjaya dieksport: ${filename} (${envelope.summary.peserta} peserta · ${envelope.summary.venues} venue).`);
}

function openImportAllDataModal() {
  if (!hasRole('SUPER_ADMIN')) return;
  ui.pendingImportPayload = null;
  ui.pendingImportFilename = '';
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Super Admin · Pemulihan Data Penuh (.JSON)</div>
        <h3 class="font-heading font-extrabold text-base">Import All Data (Sandaran Sistem)</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white">✕</button>
    </div>
    <div class="p-5 space-y-4">
      <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 flex flex-wrap items-center justify-between gap-2">
        <span><strong>Cadangan Keselamatan:</strong> Simpan salinan data semasa dahulu sebelum menimpa sistem dengan fail import baharu.</span>
        <button type="button" onclick="exportAllSystemData(true)" class="px-3 py-1.5 rounded-lg bg-[#111318] text-amber-300 font-extrabold text-[11px] shrink-0">
          ⬇ Export Backup Semasa Dahulu
        </button>
      </div>

      <label id="import-dropzone"
        ondragover="event.preventDefault(); this.classList.add('border-amber-500','bg-amber-50');"
        ondragleave="this.classList.remove('border-amber-500','bg-amber-50');"
        ondrop="handleImportDrop(event)"
        class="block border-2 border-dashed border-slate-300 hover:border-[#111318] rounded-2xl p-6 text-center cursor-pointer transition bg-[#F8F7F4]">
        <input id="import-json-input" type="file" accept=".json,application/json" onchange="handleImportFileInput(this)" class="hidden" />
        <div class="text-2xl mb-1">📂</div>
        <div class="font-heading font-extrabold text-sm text-[#111318]">Klik untuk pilih fail sandaran <span class="font-mono-code text-[#A16207]">.json</span> atau seret ke sini</div>
        <div class="text-[11px] text-slate-500 mt-1">Menyokong fail hasil <strong>Export All Data</strong> atau arkib tahunan <strong>KOLOKIUM_PERAK_FULL_BACKUP</strong>.</div>
      </label>

      <div id="import-preview-area" class="space-y-3">
        <div class="text-xs text-slate-500 text-center py-2">Tiada fail dipilih lagi. Pratonton ringkasan rekod akan muncul di sini selepas fail dimuatkan.</div>
      </div>

      <div class="flex justify-end gap-2 pt-3 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
        <button id="btn-confirm-import" type="button" disabled onclick="confirmImportAllData()" class="px-5 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs font-extrabold transition">
          ⬆ Sahkan &amp; Import Semua Data
        </button>
      </div>
    </div>
  `, 'max-w-2xl');
}

function handleImportDrop(e) {
  e.preventDefault();
  const dz = document.getElementById('import-dropzone');
  if (dz) dz.classList.remove('border-amber-500', 'bg-amber-50');
  const file = e.dataTransfer?.files?.[0];
  if (file) parseAndPreviewImportFile(file);
}

function handleImportFileInput(input) {
  const file = input?.files?.[0];
  if (file) parseAndPreviewImportFile(file);
}

function parseAndPreviewImportFile(file) {
  const preview = document.getElementById('import-preview-area');
  const btn = document.getElementById('btn-confirm-import');
  if (!preview || !btn) return;
  ui.pendingImportPayload = null;
  btn.disabled = true;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = safeJsonParse(String(reader.result || ''));
      const dataObj = (parsed && parsed.schema === 'KOLOKIUM_PERAK_FULL_BACKUP' && parsed.data) ? parsed.data : parsed;
      if (!dataObj || typeof dataObj !== 'object' || !dataObj.edisiAktif || !Array.isArray(dataObj.venues) || !Array.isArray(dataObj.kategori) || !Array.isArray(dataObj.peserta)) {
        throw new Error('Struktur fail JSON tidak sah. Pastikan fail mengandungi data sandaran Sistem Kolokium yang lengkap (edisiAktif, venues, kategori, peserta).');
      }

      const normalized = ensureStateDefaults(deepClone(dataObj));
      // Perlindungan Anti-Lockout: pastikan sekurang-kurangnya ada akaun SUPER_ADMIN
      if (!normalized.ssoProfiles.some(u => u.peranan?.includes('SUPER_ADMIN') && u.status_aktif !== false)) {
        const curAdmin = state.ssoProfiles.find(u => u.peranan?.includes('SUPER_ADMIN')) || deepClone(INITIAL_STATE.ssoProfiles.find(u => u.id === 'admin'));
        if (curAdmin) normalized.ssoProfiles.push(curAdmin);
      }

      ui.pendingImportPayload = {
        data: normalized,
        juri_offline_store: parsed.juri_offline_store || null,
        meta: {
          exported_at: parsed.exported_at || '',
          exported_by: parsed.exported_by || '',
          schema_version: parsed.schema_version || '1.0'
        }
      };
      ui.pendingImportFilename = file.name;

      const totalScores = normalized.peserta.reduce((s, p) => s + (p.markah_awal_juri?.length || 0) + (p.markah_akhir_juri?.length || 0), 0);
      preview.innerHTML = `
        <div class="p-4 rounded-xl bg-emerald-50 border-2 border-emerald-400 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-extrabold">✔ FAIL SAH</span>
              <span class="font-mono-code text-xs font-bold text-emerald-950">${esc(file.name)}</span>
            </div>
            <span class="font-mono-code text-[11px] font-bold text-[#A16207]">${esc(normalized.edisiAktif.edisi_id)} · ${esc(normalized.edisiAktif.tahun)}</span>
          </div>
          <div class="text-xs text-slate-700">
            <strong>Program:</strong> ${esc(normalized.edisiAktif.nama_program)} (${esc(normalized.edisiAktif.tahun)})
            ${parsed.exported_at ? `<div class="text-[11px] text-slate-500 mt-0.5">Dieksport pada: ${esc(new Date(parsed.exported_at).toLocaleString('ms-MY'))}${parsed.exported_by ? ` oleh ${esc(parsed.exported_by)}` : ''}</div>` : ''}
          </div>
          <div class="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center text-[11px]">
            <div class="p-2 rounded-lg bg-white border border-emerald-200"><div class="font-mono-code font-extrabold text-sm text-[#111318]">${normalized.peserta.length}</div><div class="text-slate-500">Peserta</div></div>
            <div class="p-2 rounded-lg bg-white border border-emerald-200"><div class="font-mono-code font-extrabold text-sm text-[#111318]">${totalScores}</div><div class="text-slate-500">Markah</div></div>
            <div class="p-2 rounded-lg bg-white border border-emerald-200"><div class="font-mono-code font-extrabold text-sm text-[#111318]">${normalized.venues.length} / ${normalized.kategori.length}</div><div class="text-slate-500">Venue / Kat.</div></div>
            <div class="p-2 rounded-lg bg-white border border-emerald-200"><div class="font-mono-code font-extrabold text-sm text-[#111318]">${normalized.kehadiranVenue.length}</div><div class="text-slate-500">Kehadiran</div></div>
            <div class="p-2 rounded-lg bg-white border border-emerald-200"><div class="font-mono-code font-extrabold text-sm text-[#111318]">${normalized.news.length} / ${normalized.repositari.length}</div><div class="text-slate-500">News / Repo</div></div>
          </div>
          <div class="p-2.5 rounded-lg bg-amber-100/80 border border-amber-300 text-[11px] text-amber-950 font-semibold">
            ⚠ Amaran: Mengesahkan import akan menggantikan seluruh data semasa sistem dengan kandungan fail sandaran di atas.
          </div>
        </div>`;
      btn.disabled = false;
    } catch (err) {
      preview.innerHTML = `
        <div class="p-3.5 rounded-xl bg-red-50 border-2 border-red-300 text-xs text-red-800 space-y-1">
          <div class="font-extrabold">✖ Gagal Membaca Fail Sandaran</div>
          <div>${esc(err.message || 'Format JSON rosak atau tidak serasi.')}</div>
        </div>`;
    }
  };
  reader.readAsText(file);
}

function confirmImportAllData() {
  if (!hasRole('SUPER_ADMIN') || !ui.pendingImportPayload) return;
  const payload = ui.pendingImportPayload;
  const fname = ui.pendingImportFilename || 'backup.json';

  replaceStateData(payload.data);
  if (payload.juri_offline_store) {
    ui.juriScores = deepClone(payload.juri_offline_store.juriScores || {});
    ui.juriNotes = deepClone(payload.juri_offline_store.juriNotes || {});
    ui.juriLocked = deepClone(payload.juri_offline_store.juriLocked || {});
    ui.juriPendingSync = deepClone(payload.juri_offline_store.juriPendingSync || []);
    ui.juriLastSavedAt = payload.juri_offline_store.juriLastSavedAt || '';
    ui.juriLastSyncedAt = payload.juri_offline_store.juriLastSyncedAt || '';
    persistJuriOfflineStore();
  } else {
    clearJuriOfflineStore();
  }

  // Kekalkan Super Admin aktif selepas import
  const adminAcc = state.ssoProfiles.find(u => u.id === 'admin' && u.status_aktif !== false)
    || state.ssoProfiles.find(u => u.peranan?.includes('SUPER_ADMIN') && u.status_aktif !== false);
  if (adminAcc) ui.currentSsoId = adminAcc.id;

  ui.pendingImportPayload = null;
  ui.pendingImportFilename = '';
  recordAudit('SUPER_ADMIN', 'IMPORT_ALL_DATA', `Mengimport sandaran penuh daripada fail "${fname}" — Edisi ${state.edisiAktif.edisi_id} (${state.peserta.length} peserta, ${state.venues.length} venue).`);
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Import berjaya! Sistem dipulihkan ke ${state.edisiAktif.edisi_id} (${state.edisiAktif.tahun}) daripada "${fname}".`);
}

// --- RESET BAHAGIAN TERTENTU (11 MODUL TERPILIH) ---
const SELECTIVE_RESET_GROUPS = [
  {
    id: 'operasi',
    title: '1. Data Operasi Acara (Kerap Direset Selepas Raptai / Ujian)',
    badge: 'bg-amber-100 text-amber-950 border-amber-300',
    items: [
      { key: 'markah_juri', label: 'Markah Penjurian Sahaja (Awal, Akhir & Draf Luar Talian)', desc: 'Kosongkan semua skor juri & simpanan luar talian tanpa memadam peserta atau lantikan juri.' },
      { key: 'pengesahan_keputusan', label: 'Status Pengesahan Finalis & Keputusan MC (FIN & KEP)', desc: 'Buka semula status pengesahan Ketua Juri, serahan MC & kiraan cetakan A4 tanpa memadam markah.' },
      { key: 'peserta', label: 'Pendaftaran Peserta & Akaun SSO Peserta', desc: 'Kosongkan semua peserta, akaun SSO peserta, status finalis & giliran pentas.' },
      { key: 'kehadiran', label: 'Kehadiran Pengunjung (Satu Malaysia) & Finalis Hari Kejadian', desc: 'Kosongkan rekod kehadiran e-Sijil, penonton venue (0), kehadiran finalis & cache pelawat.' },
      { key: 'operasi_venue', label: 'Status Operasi Langsung Venue & Aturcara (V1–V6)', desc: 'Tetapkan semula giliran semasa/seterusnya, status LIVE/REHAT & aturcara venue (pautan YouTube kekal).' },
      { key: 'news', label: 'News Harian & Ticker LED (Unit Publisiti)', desc: 'Kosongkan atau pulihkan semula semua berita harian & suapan ticker LED Dewan Besar.' }
    ]
  },
  {
    id: 'struktur',
    title: '2. Struktur & Lantikan Pengguna (Risiko Sederhana)',
    badge: 'bg-sky-100 text-sky-900 border-sky-300',
    items: [
      { key: 'staf_juri', label: 'Panel Juri, Ketua Urusetia, Urusetia Venue & Unit Publisiti', desc: 'Tetapkan semula lantikan staf/juri & panel venue (akaun Super Admin aktif sentiasa dilindungi).' },
      { key: 'venue_kategori_rubrik', label: 'Konfigurasi Venue, Kategori & Rubrik Pemarkahan', desc: 'Kembalikan 6 Venue, Kategori (Individu/Berkumpulan) & Rubrik 50/50 ke tetapan piawai.' },
      { key: 'pegawai', label: 'Direktori Pegawai Bertanggungjawab (ChatBot & Hubungi)', desc: 'Kosongkan atau kembalikan senarai pegawai rujukan WhatsApp & E-mel ChatBot.' }
    ]
  },
  {
    id: 'arkib',
    title: '3. Arkib & Log Audit (Risiko Tinggi)',
    badge: 'bg-red-100 text-red-800 border-red-300',
    items: [
      { key: 'repositari', label: 'Repositari Lintas Tahun', desc: 'Kosongkan atau tetapkan semula indeks bahan repositori arkib lintas tahun.' },
      { key: 'email_logs', label: 'Log & Baris Gilir E-mel Rasmi (Log_Emel)', desc: 'Kosongkan semua rekod kotak keluar e-mel simulasi (konfigurasi pencetus & alamat pengirim kekal).' },
      { key: 'audit_logs', label: 'Log Audit Sistem', desc: 'Bersihkan rekod log audit terdahulu (mencatat 1 rekod baharu tindakan reset ini).' }
    ]
  }
];

function getSelectiveResetMetricBadge(key) {
  const st = getSystemDataStats();
  switch (key) {
    case 'markah_juri': return `${st.markah} markah · ${st.offlinePending} luar talian`;
    case 'pengesahan_keputusan': return `${Object.keys(state.pengesahanFinalisAwal || {}).length + Object.keys(state.keputusanRasmi || {}).length} rekod FIN/KEP`;
    case 'peserta': return `${st.peserta} peserta · ${st.pesertaSso} akaun SSO`;
    case 'kehadiran': return `${st.kehadiran} pengunjung · ${st.finalisHadir} finalis`;
    case 'operasi_venue': return `${st.venues} venue aktif`;
    case 'news': return `${st.news} berita`;
    case 'staf_juri': return `${st.staf} staf/juri`;
    case 'venue_kategori_rubrik': return `${st.venues} venue · ${st.kategori} kat.`;
    case 'pegawai': return `${st.pegawai} pegawai`;
    case 'repositari': return `${st.repositari} bahan`;
    case 'email_logs': return `${(state.emailLogs || []).length} e-mel`;
    case 'audit_logs': return `${st.audit} log`;
    default: return '';
  }
}

function openSelectiveResetModal() {
  if (!hasRole('SUPER_ADMIN')) return;
  ui.selectiveResetKeys = [];
  ui.selectiveResetMode = 'CLEAR';
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3 shrink-0">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Super Admin · Kawalan Reset Terpilih (11 Bahagian)</div>
        <h3 class="font-heading font-extrabold text-base">Reset Bahagian Tertentu (Selective Reset)</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white">✕</button>
    </div>
    <div id="selective-reset-modal-body" class="flex-1 overflow-y-auto">
      ${renderSelectiveResetModalBody()}
    </div>
  `, 'max-w-3xl', true);
}

function renderSelectiveResetModalBody() {
  const sel = new Set(ui.selectiveResetKeys || []);
  const mode = ui.selectiveResetMode || 'CLEAR';
  return `
    <form onsubmit="executeSelectiveReset(event)" class="p-5 space-y-4">
      <!-- Bar Mod & Pilihan Pantas -->
      <div class="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-extrabold text-[#111318]">Mod Tindakan Reset:</div>
          <button type="button" onclick="exportAllSystemData(true)" class="px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold">
            ⬇ Export Backup JSON Dahulu
          </button>
        </div>
        <div class="grid sm:grid-cols-2 gap-2">
          <button type="button" onclick="setSelectiveResetMode('CLEAR')" class="p-2.5 rounded-xl border-2 text-left transition ${mode === 'CLEAR' ? 'border-[#111318] bg-amber-50' : 'border-slate-200 bg-white'}">
            <div class="font-heading font-extrabold text-xs text-[#111318]">🧹 Kosongkan Rekod (0 / Bersih)</div>
            <div class="text-[11px] text-slate-600 mt-0.5">Memadam data ujian/raptai pada bahagian dipilih supaya sedia digunakan.</div>
          </button>
          <button type="button" onclick="setSelectiveResetMode('FACTORY')" class="p-2.5 rounded-xl border-2 text-left transition ${mode === 'FACTORY' ? 'border-[#111318] bg-amber-50' : 'border-slate-200 bg-white'}">
            <div class="font-heading font-extrabold text-xs text-[#111318]">↺ Pulihkan Data Asal Prototaip (2027)</div>
            <div class="text-[11px] text-slate-600 mt-0.5">Mengembalikan data asal demo hanya pada bahagian bertanda sahaja.</div>
          </button>
        </div>
        <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200">
          <span class="text-[11px] font-bold text-slate-500 mr-1">Pilihan Pantas:</span>
          <button type="button" onclick="setSelectiveResetPreset('OPERASI')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100 border border-slate-300 text-[11px] font-bold text-[#111318]">Semua Data Operasi (1–6)</button>
          <button type="button" onclick="setSelectiveResetPreset('PENJURIAN')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-amber-100 border border-slate-300 text-[11px] font-bold text-[#111318]">Penjurian &amp; Pengesahan (1–2)</button>
          <button type="button" onclick="setSelectiveResetPreset('ALL')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-red-50 border border-red-300 text-[11px] font-bold text-red-700">Pilih Semua (1–11)</button>
          <button type="button" onclick="setSelectiveResetPreset('NONE')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-[11px] font-bold text-slate-600">Nyahpilih</button>
        </div>
      </div>

      <!-- 3 Kumpulan (11 Bahagian) -->
      <div class="space-y-4">
        ${SELECTIVE_RESET_GROUPS.map(g => `
          <div class="space-y-2">
            <div class="inline-flex items-center px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${g.badge}">${esc(g.title)}</div>
            <div class="grid sm:grid-cols-2 gap-2">
              ${g.items.map(it => {
                const checked = sel.has(it.key);
                return `
                  <label class="p-3 rounded-xl border-2 cursor-pointer transition flex items-start gap-2.5 ${checked ? 'border-red-500 bg-red-50/60' : 'border-slate-200 bg-white hover:border-amber-400'}">
                    <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleSelectiveResetKey('${it.key}')" class="mt-0.5 w-4 h-4 accent-red-600 shrink-0" />
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="flex flex-wrap items-center justify-between gap-1">
                        <span class="font-heading font-bold text-xs text-[#111318]">${esc(it.label)}</span>
                      </div>
                      <div class="text-[10px] font-mono-code text-[#A16207] font-bold">${esc(getSelectiveResetMetricBadge(it.key))}</div>
                      <div class="text-[11px] text-slate-600 leading-snug">${esc(it.desc)}</div>
                    </div>
                  </label>`;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Perakuan Keselamatan -->
      <div class="p-3.5 rounded-xl bg-red-50 border-2 border-red-300 space-y-2">
        <div class="text-xs font-extrabold text-red-900">⚠ Amaran Reset Bahagian Tertentu</div>
        <label class="flex items-start gap-2.5 cursor-pointer text-xs text-red-950">
          <input id="sr-confirm-chk" type="checkbox" onchange="updateSelectiveResetSubmitBtn()" class="mt-0.5 w-4 h-4 accent-red-600 shrink-0" />
          <span>Saya mengesahkan bahawa <strong>${sel.size} bahagian bertanda</strong> di atas akan ${mode === 'CLEAR' ? 'dikosongkan / ditetapkan semula' : 'dipulihkan ke data asal prototaip (2027)'}. Akaun Super Admin aktif kekal dilindungi.</span>
        </label>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <span class="text-xs font-bold text-slate-600">Dipilih: <strong class="font-mono-code text-red-700">${sel.size} / 11</strong> bahagian</span>
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
          <button id="btn-exec-selective-reset" type="submit" disabled class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs font-extrabold transition">
            ⚙ Laksanakan Reset (${sel.size} Bahagian)
          </button>
        </div>
      </div>
    </form>`;
}

function rerenderSelectiveResetModalBody() {
  const box = document.getElementById('selective-reset-modal-body');
  if (box) box.innerHTML = renderSelectiveResetModalBody();
}

function setSelectiveResetMode(mode) {
  ui.selectiveResetMode = mode;
  rerenderSelectiveResetModalBody();
}

function setSelectiveResetPreset(preset) {
  if (preset === 'OPERASI') {
    ui.selectiveResetKeys = ['markah_juri', 'pengesahan_keputusan', 'peserta', 'kehadiran', 'operasi_venue', 'news'];
  } else if (preset === 'PENJURIAN') {
    ui.selectiveResetKeys = ['markah_juri', 'pengesahan_keputusan'];
  } else if (preset === 'ALL') {
    ui.selectiveResetKeys = SELECTIVE_RESET_GROUPS.flatMap(g => g.items.map(i => i.key));
  } else {
    ui.selectiveResetKeys = [];
  }
  rerenderSelectiveResetModalBody();
}

function toggleSelectiveResetKey(key) {
  const set = new Set(ui.selectiveResetKeys || []);
  if (set.has(key)) set.delete(key);
  else set.add(key);
  ui.selectiveResetKeys = Array.from(set);
  rerenderSelectiveResetModalBody();
}

function updateSelectiveResetSubmitBtn() {
  const chk = document.getElementById('sr-confirm-chk');
  const btn = document.getElementById('btn-exec-selective-reset');
  if (btn) btn.disabled = !(chk?.checked && (ui.selectiveResetKeys || []).length > 0);
}

function resetApprovalsForCurrentCategories(statusDefault = 'MENUNGGU_JURI') {
  const edId = state.edisiAktif.edisi_id || `KOL${state.edisiAktif.tahun}`;
  state.pengesahanFinalisAwal = {};
  state.keputusanRasmi = {};
  state.kategori.forEach(k => {
    state.pengesahanFinalisAwal[k.kategori_id] = {
      status: statusDefault,
      no_rujukan: `FIN-${edId}-${k.kod}-01`,
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_oleh: '',
      masa_cetak: '',
      bil_cetak: 0
    };
    state.keputusanRasmi[k.kategori_id] = {
      status: statusDefault,
      no_rujukan: `KEP-${edId}-${k.kod}-01`,
      disahkan_oleh: '',
      masa_disahkan: '',
      catatan_ketua_juri: '',
      diserahkan_mc_oleh: '',
      masa_cetak_mc: '',
      bil_cetak: 0
    };
  });
}

function executeSelectiveReset(e) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  const keys = Array.from(new Set(ui.selectiveResetKeys || []));
  if (!keys.length) {
    showToast('Sila pilih sekurang-kurangnya satu bahagian untuk direset.', 'warn');
    return;
  }
  const mode = ui.selectiveResetMode || 'CLEAR';
  const factory = deepClone(INITIAL_STATE);
  const doneLabels = [];

  if (keys.includes('venue_kategori_rubrik')) {
    state.venues = deepClone(factory.venues);
    state.kategori = deepClone(factory.kategori);
    state.rubrik = deepClone(factory.rubrik);
    doneLabels.push('Venue, Kategori & Rubrik');
  }

  if (keys.includes('peserta')) {
    if (mode === 'FACTORY') {
      state.peserta = deepClone(factory.peserta);
      // Pulihkan akaun SSO peserta asal
      const nonPeserta = state.ssoProfiles.filter(u => !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
      const factoryPesertaSso = factory.ssoProfiles.filter(u => u.peranan.includes('PESERTA_KETUA') || u.peranan.includes('PESERTA_AHLI'));
      state.ssoProfiles = [...nonPeserta, ...factoryPesertaSso];
    } else {
      state.peserta = [];
      state.ssoProfiles = state.ssoProfiles.filter(u => !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
      state.venues.forEach(v => {
        v.peserta_semasa_id = null;
        v.peserta_seterusnya_id = null;
      });
      clearJuriOfflineStore();
    }
    doneLabels.push('Pendaftaran Peserta & SSO Peserta');
  }

  if (keys.includes('markah_juri')) {
    if (mode === 'FACTORY') {
      state.peserta.forEach(p => {
        const orig = factory.peserta.find(fp => fp.peserta_id === p.peserta_id);
        p.markah_awal_juri = orig ? deepClone(orig.markah_awal_juri) : [];
        p.markah_akhir_juri = orig ? deepClone(orig.markah_akhir_juri) : [];
      });
      clearJuriOfflineStore();
    } else {
      state.peserta.forEach(p => {
        p.markah_awal_juri = [];
        p.markah_akhir_juri = [];
      });
      clearJuriOfflineStore();
      resetApprovalsForCurrentCategories('MENUNGGU_JURI');
    }
    doneLabels.push('Markah Penjurian & Luar Talian');
  }

  if (keys.includes('pengesahan_keputusan')) {
    if (mode === 'FACTORY') {
      state.pengesahanFinalisAwal = deepClone(factory.pengesahanFinalisAwal);
      state.keputusanRasmi = deepClone(factory.keputusanRasmi);
    } else {
      resetApprovalsForCurrentCategories('MENUNGGU_JURI');
    }
    doneLabels.push('Pengesahan Finalis & Keputusan MC');
  }

  if (keys.includes('kehadiran')) {
    if (mode === 'FACTORY') {
      state.kehadiranVenue = deepClone(factory.kehadiranVenue);
      state.venues.forEach(v => {
        const fv = factory.venues.find(x => x.venue_id === v.venue_id);
        if (fv) v.penonton = fv.penonton;
      });
      state.peserta.forEach(p => {
        const fp = factory.peserta.find(x => x.peserta_id === p.peserta_id);
        if (fp) {
          p.hadir_akhir = Boolean(fp.hadir_akhir);
          p.masa_hadir_akhir = fp.masa_hadir_akhir || '';
          p.tarikh_hadir_akhir = fp.tarikh_hadir_akhir || '';
        }
      });
    } else {
      state.kehadiranVenue = [];
      state.venues.forEach(v => { v.penonton = 0; });
      state.peserta.forEach(p => {
        p.lapor_diri_akhir = false;
        p.masa_lapor_diri = '';
        p.hadir_akhir = false;
        p.masa_hadir_akhir = '';
        p.tarikh_hadir_akhir = '';
        p.disahkan_hadir_oleh = '';
      });
      ui.checkedInVenues = {};
      ui.visitorProfile = { visitor_id: '', nama: '', kategori: 'Guru / Warga Sekolah', kod_org: '', organisasi: '', daerah: '', negeri: '', email: '' };
      try { localStorage.removeItem('kolokium_perak_visitor'); } catch (err) {}
    }
    doneLabels.push('Kehadiran Pengunjung & Finalis');
  }

  if (keys.includes('operasi_venue')) {
    state.venues.forEach(v => {
      const fv = factory.venues.find(x => x.venue_id === v.venue_id);
      if (mode === 'FACTORY' && fv) {
        v.status_venue = fv.status_venue;
        v.status_pembentangan = fv.status_pembentangan;
        v.peserta_semasa_id = state.peserta.some(p => p.peserta_id === fv.peserta_semasa_id) ? fv.peserta_semasa_id : null;
        v.peserta_seterusnya_id = state.peserta.some(p => p.peserta_id === fv.peserta_seterusnya_id) ? fv.peserta_seterusnya_id : null;
        v.aturcara = deepClone(fv.aturcara);
      } else {
        v.status_venue = 'REHAT';
        v.status_pembentangan = 'REHAT';
        v.peserta_semasa_id = null;
        v.peserta_seterusnya_id = null;
        (v.aturcara || []).forEach(a => { a.status = 'AKAN_DATANG'; });
      }
      v.kemaskini = formatNowTime();
    });
    doneLabels.push('Operasi Venue & Aturcara');
  }

  if (keys.includes('news')) {
    state.news = mode === 'FACTORY' ? deepClone(factory.news) : [];
    doneLabels.push('News Harian & Ticker LED');
  }

  if (keys.includes('staf_juri')) {
    const activeAdmin = deepClone(getSsoUser());
    const guestAcc = state.ssoProfiles.find(u => u.id === 'guest') || deepClone(factory.ssoProfiles[0]);
    const pesertaAccounts = state.ssoProfiles.filter(u => u.peranan.includes('PESERTA_KETUA') || u.peranan.includes('PESERTA_AHLI'));
    if (mode === 'FACTORY') {
      const factoryStaff = factory.ssoProfiles.filter(u => u.id !== 'guest' && !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
      state.ssoProfiles = [guestAcc, ...factoryStaff, ...pesertaAccounts];
      state.panelJuriVenue = deepClone(factory.panelJuriVenue);
    } else {
      // Anti-Lockout: kekalkan guest + Super Admin aktif + akaun peserta sedia ada
      state.ssoProfiles = [guestAcc, activeAdmin, ...pesertaAccounts];
      state.panelJuriVenue = {};
    }
    ui.currentSsoId = activeAdmin.id;
    doneLabels.push('Panel Juri & Staf (Super Admin dilindungi)');
  }

  if (keys.includes('pegawai')) {
    state.pegawai = mode === 'FACTORY' ? deepClone(factory.pegawai) : [];
    doneLabels.push('Direktori Pegawai ChatBot');
  }

  if (keys.includes('repositari')) {
    state.repositari = mode === 'FACTORY' ? deepClone(factory.repositari) : [];
    doneLabels.push('Repositari Lintas Tahun');
  }

  if (keys.includes('email_logs')) {
    state.emailLogs = [];
    state._emailDemoSeeded = mode !== 'FACTORY';
    if (mode === 'FACTORY') seedDemoEmailLogsIfNeeded();
    doneLabels.push('Log & Baris Gilir E-mel Rasmi');
  }

  if (keys.includes('audit_logs')) {
    state.auditLogs = [];
    doneLabels.push('Log Audit Sistem');
  }

  syncUiReferencesAfterStateChange();
  recordAudit(
    'SUPER_ADMIN',
    'SELECTIVE_RESET',
    `Reset Bahagian Tertentu (${mode === 'CLEAR' ? 'Kosongkan' : 'Pulih Asal'}): ${doneLabels.join(', ')}.`
  );
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Berjaya mereset ${doneLabels.length} bahagian terpilih (${mode === 'CLEAR' ? 'Kosongkan Rekod' : 'Pulih Data Asal'})!`, 'warn');
}

// --- ONE BUTTON RESET ALL (DENGAN AMARAN KRITIKAL 2-LANGKAH) ---
function openResetAllModal() {
  if (!hasRole('SUPER_ADMIN')) return;
  const st = getSystemDataStats();
  const ed = state.edisiAktif;

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="bg-red-900 text-white p-5 flex items-center justify-between gap-3 border-b-4 border-red-500">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-red-600/60 border border-red-300 flex items-center justify-center text-xl shrink-0">⚠️</div>
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Amaran Kritikal · Zon Bahaya Super Admin</div>
          <h3 class="font-heading font-extrabold text-base sm:text-lg">One Button Reset All Data</h3>
        </div>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-red-200 hover:text-white">✕</button>
    </div>

    <form onsubmit="executeResetAll(event)" class="p-5 space-y-4">
      <!-- Kotak Amaran Merah & Ringkasan Impak -->
      <div class="p-4 rounded-xl bg-red-50 border-2 border-red-400 space-y-2.5">
        <div class="font-heading font-extrabold text-sm text-red-900">
          ⛔ AMARAN: Tindakan ini akan menetapkan semula seluruh data edisi <u>${esc(ed.edisi_id)} (${esc(ed.tahun)})</u> dan tidak boleh diundur secara automatik!
        </div>
        <p class="text-xs text-red-800 leading-relaxed">
          Data semasa yang bakal terjejas termasuk <strong>${st.peserta} Peserta</strong>, <strong>${st.markah} Rekod Markah Juri</strong>, <strong>${st.kehadiran} Rekod Kehadiran</strong>, <strong>${st.news} Berita</strong>, pengesahan Ketua Juri/MC serta simpanan luar talian pelayar (<code class="font-mono-code">localStorage</code>).
        </p>
        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-red-200">
          <span class="text-[11px] font-bold text-red-900">🛡 Akaun Super Admin aktif dilindungi (tidak terkunci keluar).</span>
          <button type="button" onclick="exportAllSystemData(true)" class="px-3 py-1.5 rounded-lg bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold text-[11px]">
            ⬇ Export Backup JSON Dahulu
          </button>
        </div>
      </div>

      <!-- 2 Pilihan Mod Reset All -->
      <div class="space-y-2">
        <div class="text-xs font-extrabold text-[#111318]">Pilih Mod Reset All:</div>
        <div class="grid sm:grid-cols-2 gap-2.5">
          <label class="p-3 rounded-xl border-2 border-[#111318] bg-amber-50/70 cursor-pointer flex items-start gap-2.5">
            <input type="radio" name="reset_all_mode" value="FACTORY" checked class="mt-0.5 accent-[#111318]" />
            <div class="text-xs">
              <div class="font-heading font-extrabold text-[#111318]">↺ Reset ke Data Asal (Factory Reset)</div>
              <p class="text-[11px] text-slate-600 mt-0.5">Pulihkan keseluruhan sistem ke data demo asal (2027) &amp; kosongkan semua storan pelayar.</p>
            </div>
          </label>
          <label class="p-3 rounded-xl border-2 border-red-300 bg-white cursor-pointer flex items-start gap-2.5">
            <input type="radio" name="reset_all_mode" value="CLEAN_SLATE" class="mt-0.5 accent-red-600" />
            <div class="text-xs">
              <div class="font-heading font-extrabold text-red-900">🧹 Kosongkan Semua Operasi (0 Rekod)</div>
              <p class="text-[11px] text-slate-600 mt-0.5">Kekalkan struktur Venue/Kategori/Rubrik/Pegawai &amp; Super Admin, kosongkan 100% peserta, markah, kehadiran &amp; berita.</p>
            </div>
          </label>
        </div>
      </div>

      <!-- Pengesahan Keselamatan 2-Langkah -->
      <div class="p-4 rounded-xl bg-[#F8F7F4] border border-slate-300 space-y-3">
        <div class="text-xs font-extrabold text-[#111318]">Pengesahan Keselamatan 2-Langkah (Wajib):</div>
        <label class="flex items-start gap-2.5 cursor-pointer text-xs text-slate-800">
          <input id="ra-confirm-chk" type="checkbox" onchange="updateResetAllConfirmUi()" class="mt-0.5 w-4 h-4 accent-red-600 shrink-0" />
          <span><strong>Langkah 1:</strong> Saya telah membaca amaran merah di atas dan saya bertanggungjawab penuh melaksanakan Reset All Data.</span>
        </label>
        <div>
          <label for="ra-confirm-word" class="block text-xs font-bold text-slate-700 mb-1">
            <strong>Langkah 2:</strong> Taip kata kunci <code class="px-1.5 py-0.5 rounded bg-red-100 text-red-800 font-mono-code font-extrabold">RESET ALL</code> untuk membuka kunci butang:
          </label>
          <input id="ra-confirm-word" type="text" autocomplete="off" placeholder="Taip RESET ALL di sini..." oninput="updateResetAllConfirmUi()"
            class="w-full px-3.5 py-2 rounded-xl border-2 border-slate-300 focus:border-red-600 font-mono-code text-sm uppercase font-bold focus:outline-none" />
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal(); openSelectiveResetModal();" class="text-xs font-bold text-[#A16207] hover:underline">
          ← Mahu reset bahagian tertentu sahaja?
        </button>
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
          <button id="btn-exec-reset-all" type="submit" disabled class="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white text-xs font-extrabold shadow-md transition">
            ⚠ Sahkan &amp; Laksanakan Reset All
          </button>
        </div>
      </div>
    </form>
  `, 'max-w-2xl');
}

function updateResetAllConfirmUi() {
  const chk = document.getElementById('ra-confirm-chk');
  const word = (document.getElementById('ra-confirm-word')?.value || '').trim().toUpperCase();
  const btn = document.getElementById('btn-exec-reset-all');
  if (btn) btn.disabled = !(chk?.checked && word === 'RESET ALL');
}

function executeResetAll(e) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  const chk = document.getElementById('ra-confirm-chk');
  const word = (document.getElementById('ra-confirm-word')?.value || '').trim().toUpperCase();
  if (!chk?.checked || word !== 'RESET ALL') {
    showToast('Sila lengkapkan Langkah 1 & taip "RESET ALL" pada Langkah 2 terlebih dahulu.', 'error');
    return;
  }

  const mode = document.querySelector('input[name="reset_all_mode"]:checked')?.value || 'FACTORY';
  const currentAdmin = deepClone(getSsoUser());

  if (mode === 'FACTORY') {
    replaceStateData(INITIAL_STATE);
    clearJuriOfflineStore();
    ui.checkedInVenues = {};
    ui.visitorProfile = { visitor_id: '', nama: '', kategori: 'Guru / Warga Sekolah', kod_org: '', organisasi: '', daerah: '', negeri: '', email: '' };
    try {
      localStorage.removeItem(STATE_STORAGE_KEY);
      localStorage.removeItem('kolokium_perak_visitor');
    } catch (err) {}
    const adminAcc = state.ssoProfiles.find(u => u.id === 'admin') || state.ssoProfiles.find(u => u.peranan.includes('SUPER_ADMIN'));
    if (adminAcc) ui.currentSsoId = adminAcc.id;
    recordAudit('SUPER_ADMIN', 'RESET_ALL_FACTORY', 'Melaksanakan One Button Reset All (Mod Factory Reset — pulih data asal 2027 & bersihkan storan pelayar).');
    closeModal();
    renderChrome();
    renderCurrentPage();
    showToast('One Button Reset All selesai! Semua data dipulihkan ke tetapan asal sistem.', 'warn');
  } else {
    // CLEAN SLATE: kekalkan struktur + Super Admin aktif, kosongkan 100% rekod operasi
    const guestAcc = state.ssoProfiles.find(u => u.id === 'guest') || deepClone(INITIAL_STATE.ssoProfiles[0]);
    state.peserta = [];
    state.kehadiranVenue = [];
    state.news = [];
    state.venues.forEach(v => {
      v.status_venue = 'REHAT';
      v.status_pembentangan = 'REHAT';
      v.peserta_semasa_id = null;
      v.peserta_seterusnya_id = null;
      v.penonton = 0;
      (v.aturcara || []).forEach(a => { a.status = 'AKAN_DATANG'; });
      v.kemaskini = formatNowTime();
    });
    state.ssoProfiles = state.ssoProfiles.filter(u => !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
    if (!state.ssoProfiles.some(u => u.id === 'guest')) state.ssoProfiles.unshift(guestAcc);
    if (!state.ssoProfiles.some(u => u.id === currentAdmin.id)) state.ssoProfiles.push(currentAdmin);
    ui.currentSsoId = currentAdmin.id;
    resetApprovalsForCurrentCategories('MENUNGGU_JURI');
    clearJuriOfflineStore();
    ui.checkedInVenues = {};
    ui.visitorProfile = { visitor_id: '', nama: '', kategori: 'Guru / Warga Sekolah', kod_org: '', organisasi: '', daerah: '', negeri: '', email: '' };
    try { localStorage.removeItem('kolokium_perak_visitor'); } catch (err) {}
    state.auditLogs = [];
    syncUiReferencesAfterStateChange();
    recordAudit('SUPER_ADMIN', 'RESET_ALL_CLEAN', `Melaksanakan One Button Reset All (Mod Clean Slate · 0 Rekod Operasi) bagi edisi ${state.edisiAktif.edisi_id}.`);
    closeModal();
    renderChrome();
    renderCurrentPage();
    showToast('One Button Reset All (Clean Slate) selesai! Semua rekod operasi kini 0 dan sedia untuk pendaftaran baharu.', 'warn');
  }
}

// --- GENERATE NEW YEAR EVENT (WIZARD KITARAN EDISI TAHUN BERIKUTNYA) ---
function shiftYearText(text, oldYr, newYr) {
  if (!text) return '';
  return String(text).replace(new RegExp(String(oldYr), 'g'), String(newYr));
}

function openGenerateNewYearModal() {
  if (!hasRole('SUPER_ADMIN')) return;
  const ed = state.edisiAktif;
  const oldYr = Number(ed.tahun) || 2027;
  const nextYr = oldYr + 1;
  const st = getSystemDataStats();
  const nextProgram = shiftYearText(ed.nama_program, oldYr, nextYr);
  const nextTarikh = shiftYearText(ed.tarikh || `12 – 13 Ogos ${oldYr}`, oldYr, nextYr);
  const nextHariAkhir = shiftYearText(ed.tarikh_hari_akhir || `13 Ogos ${oldYr}`, oldYr, nextYr);
  const nextTutup = shiftYearText(ed.tarikh_tutup_daftar || `31 Julai ${oldYr}`, oldYr, nextYr);
  const shortNext = `KOL${String(nextYr).slice(-2)}`;

  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between gap-3 shrink-0">
      <div class="flex items-center gap-3">
        ${KALUMPANG_SVG(28, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Wizard Multi-Tahun · Edisi Semasa: ${esc(ed.edisi_id)} (${oldYr})</div>
          <h3 class="font-heading font-extrabold text-base sm:text-lg">Generate New Year Event (Jana Edisi Tahun Berikutnya)</h3>
        </div>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300 hover:text-white">✕</button>
    </div>

    <form onsubmit="executeGenerateNewYear(event)" class="p-5 space-y-4 overflow-y-auto">
      <!-- Identiti Tahun Baharu -->
      <div class="p-4 rounded-xl bg-[#F8F7F4] border border-[#E5E2DA] space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-extrabold text-[#111318]">1. Tetapan Identiti &amp; Tarikh Edisi Baharu</div>
          <span id="ny-code-preview" class="px-2.5 py-0.5 rounded-full bg-[#111318] text-amber-300 font-mono-code text-[11px] font-extrabold">
            ID: KOL${nextYr} · Prefix Peserta: ${shortNext}-IN-001
          </span>
        </div>

        <div class="grid sm:grid-cols-4 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tahun Baharu *</label>
            <input id="ny-tahun" required type="number" min="2024" max="2099" value="${nextYr}" oninput="updateNewYearCodePreview()"
              class="w-full px-3 py-2 rounded-xl border-2 border-[#111318] font-mono-code font-extrabold text-sm bg-white" />
          </div>
          <div class="sm:col-span-3">
            <label class="block text-xs font-bold text-slate-700 mb-1">Nama Program Baharu *</label>
            <input id="ny-nama" required type="text" value="${esc(nextProgram)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white" />
          </div>
        </div>

        <div class="grid sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Anjuran *</label>
            <input id="ny-anjuran" required type="text" value="${esc(ed.anjuran)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Dikuasakan Oleh *</label>
            <input id="ny-dikuasakan" required type="text" value="${esc(ed.dikuasakan_oleh)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tema Program</label>
          <input id="ny-tema" type="text" value="${esc(ed.tema || '')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
        </div>

        <div class="grid sm:grid-cols-3 gap-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tarikh Program</label>
            <input id="ny-tarikh" type="text" value="${esc(nextTarikh)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tarikh Hari Akhir</label>
            <input id="ny-hari-akhir" type="text" value="${esc(nextHariAkhir)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Tarikh Tutup Daftar</label>
            <input id="ny-tutup" type="text" value="${esc(nextTutup)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white" />
          </div>
        </div>
      </div>

      <!-- Pilihan Rollover & Arkib -->
      <div class="p-4 rounded-xl bg-amber-50/70 border border-amber-300 space-y-2.5">
        <div class="text-xs font-extrabold text-[#111318]">2. Pilihan Pemindahan Struktur &amp; Arkib Edisi ${oldYr}</div>

        <label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
          <input id="ny-opt-archive" type="checkbox" checked class="mt-0.5 w-4 h-4 accent-[#111318] shrink-0" />
          <span><strong>Arkibkan Snapshot Penuh ${esc(ed.edisi_id)} (${oldYr})</strong> ke dalam senarai <em>Arkib Edisi Terdahulu</em> (${st.peserta} peserta, ${st.markah} markah, ${st.kehadiran} kehadiran) &amp; salin karya lulus ke <strong>Repositari Lintas Tahun</strong>.</span>
        </label>

        <label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
          <input id="ny-opt-structure" type="checkbox" checked class="mt-0.5 w-4 h-4 accent-[#111318] shrink-0" />
          <span><strong>Kekalkan Struktur Venue (${st.venues}), Kategori (${st.kategori}) &amp; Rubrik 50/50</strong> — kod finalis dikemaskini automatik (cth. <code class="font-mono-code">FIN-V6-${String(nextYr).slice(-2)}</code>), giliran &amp; penonton ditetapkan ke <code class="font-mono-code">0</code>.</span>
        </label>

        <label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
          <input id="ny-opt-staff" type="checkbox" checked class="mt-0.5 w-4 h-4 accent-[#111318] shrink-0" />
          <span><strong>Kekalkan Direktori Pegawai (${st.pegawai}) &amp; Lantikan Staf/Panel Juri (${st.staf})</strong> — hanya akaun SSO peserta tahun ${oldYr} (${st.pesertaSso}) dikeluarkan.</span>
        </label>

        <label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
          <input id="ny-opt-clear-ops" type="checkbox" checked class="mt-0.5 w-4 h-4 accent-[#111318] shrink-0" />
          <span><strong>Mulakan Rekod Operasi Baharu (Peserta = 0, Markah = 0, Kehadiran = 0)</strong> — reset status pengesahan <code class="font-mono-code">FIN/KEP</code> dengan no. rujukan baharu &amp; terbitkan 1 berita pembukaan rasmi edisi baharu.</span>
        </label>

        <label class="flex items-start gap-2.5 text-xs text-slate-800 cursor-pointer">
          <input id="ny-opt-download" type="checkbox" class="mt-0.5 w-4 h-4 accent-emerald-700 shrink-0" />
          <span><strong>Muat Turun Fail JSON Arkib ${esc(ed.edisi_id)} Secara Automatik</strong> ke komputer sebelum menukar ke tahun baharu.</span>
        </label>
      </div>

      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700">Batal</button>
        <button type="submit" class="px-5 py-2.5 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold shadow-md">
          ✨ Jana &amp; Aktifkan Edisi Tahun Baharu
        </button>
      </div>
    </form>
  `, 'max-w-2xl', true);
}

function updateNewYearCodePreview() {
  const yr = Number(document.getElementById('ny-tahun')?.value) || (Number(state.edisiAktif.tahun) + 1);
  const shortPrefix = `KOL${String(yr).slice(-2)}`;
  const el = document.getElementById('ny-code-preview');
  if (el) el.textContent = `ID: KOL${yr} · Prefix Peserta: ${shortPrefix}-IN-001`;
}

function executeGenerateNewYear(e) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;

  const oldEd = deepClone(state.edisiAktif);
  const newYear = Number(document.getElementById('ny-tahun').value);
  if (!newYear || newYear < 2024 || newYear > 2099) {
    showToast('Sila masukkan tahun edisi yang sah (2024–2099).', 'error');
    return;
  }

  const newEdisiId = `KOL${newYear}`;
  const newKodSingkat = `KOL${String(newYear).slice(-2)}`;
  const newNama = document.getElementById('ny-nama').value.trim() || oldEd.nama_program;
  const newAnjuran = document.getElementById('ny-anjuran').value.trim() || oldEd.anjuran;
  const newDikuasakan = document.getElementById('ny-dikuasakan').value.trim() || oldEd.dikuasakan_oleh;
  const newTema = document.getElementById('ny-tema').value.trim() || oldEd.tema;
  const newTarikh = document.getElementById('ny-tarikh').value.trim() || shiftYearText(oldEd.tarikh, oldEd.tahun, newYear);
  const newHariAkhir = document.getElementById('ny-hari-akhir').value.trim() || shiftYearText(oldEd.tarikh_hari_akhir, oldEd.tahun, newYear);
  const newTutup = document.getElementById('ny-tutup').value.trim() || shiftYearText(oldEd.tarikh_tutup_daftar, oldEd.tahun, newYear);

  const optArchive = Boolean(document.getElementById('ny-opt-archive')?.checked);
  const optStructure = Boolean(document.getElementById('ny-opt-structure')?.checked);
  const optStaff = Boolean(document.getElementById('ny-opt-staff')?.checked);
  const optClearOps = Boolean(document.getElementById('ny-opt-clear-ops')?.checked);
  const optDownload = Boolean(document.getElementById('ny-opt-download')?.checked);

  // 1. Opsyen Muat Turun JSON Arkib Tahun Lama
  if (optDownload) {
    const oldEnv = buildFullBackupEnvelope(state, false);
    triggerJsonDownload(oldEnv, `Kolokium_Arkib_${oldEd.edisi_id}_${buildBackupTimestamp()}.json`);
  }

  // 2. Arkibkan Snapshot Edisi Semasa + Pindah Karya Layak ke Repositari Lintas Tahun
  let promotedRepoCount = 0;
  if (optArchive) {
    const snapshotWithoutNestedArchives = deepClone(state);
    snapshotWithoutNestedArchives.arkibEdisi = [];
    const oldStats = getSystemDataStats();
    const arkibRecord = {
      arkib_id: `ARK-${oldEd.edisi_id}-${Date.now().toString().slice(-4)}`,
      edisi_id: oldEd.edisi_id,
      tahun: oldEd.tahun,
      nama_program: oldEd.nama_program,
      diarkib_pada: `${new Date().toLocaleDateString('ms-MY')} · ${formatNowTime()}`,
      ringkasan: {
        peserta: oldStats.peserta,
        markah: oldStats.markah,
        kehadiran: oldStats.kehadiran,
        news: oldStats.news
      },
      snapshot: snapshotWithoutNestedArchives
    };
    if (!Array.isArray(state.arkibEdisi)) state.arkibEdisi = [];
    state.arkibEdisi.unshift(arkibRecord);

    // Pindahkan karya peserta lulus & terbuka/terhad SSO ke Repositari Lintas Tahun tanpa duplikasi
    state.peserta
      .filter(p => p.status_semakan === 'DILULUSKAN' && p.persetujuan_repositari !== 'EMBARGO_INOVASI')
      .forEach(p => {
        const exists = state.repositari.some(r => r.tahun === oldEd.tahun && r.tajuk.toLowerCase() === p.tajuk.toLowerCase());
        if (!exists) {
          const katObj = getKategori(p.kategori_id);
          promotedRepoCount++;
          state.repositari.unshift({
            repo_id: `REP-${oldEd.tahun}-${String(state.repositari.length + 1).padStart(3, '0')}`,
            tahun: oldEd.tahun,
            kategori: katObj?.nama || 'Kolokium',
            tajuk: p.tajuk,
            penulis: p.nama_ketua,
            organisasi: p.organisasi,
            kata_kunci: [katObj?.kod || 'KOL', `Arkib ${oldEd.tahun}`, p.negeri || 'PERAK'],
            abstrak: p.abstrak || p.butiran_led || '',
            tahap_akses: p.persetujuan_repositari || 'TERHAD_SSO',
            lihat: 0,
            muat_turun: 0
          });
        }
      });
  }

  // 3. Kemaskini Identiti Edisi Baharu
  const shiftedTimeline = (state.edisiAktif.garis_masa || INITIAL_STATE.edisiAktif.garis_masa).map(g => ({
    ...g,
    tarikh: shiftYearText(g.tarikh, oldEd.tahun, newYear)
  }));
  state.edisiAktif = {
    ...state.edisiAktif,
    edisi_id: newEdisiId,
    kod_singkat: newKodSingkat,
    tahun: newYear,
    nama_program: newNama,
    singkatan: newNama,
    anjuran: newAnjuran,
    dikuasakan_oleh: newDikuasakan,
    tema: newTema,
    tarikh: newTarikh,
    tarikh_hari_akhir: newHariAkhir,
    tarikh_tutup_daftar: newTutup,
    tarikh_tutup_iso: shiftYearText(oldEd.tarikh_tutup_iso || `${oldEd.tahun}-07-31T23:59`, oldEd.tahun, newYear),
    tarikh_mula_iso: shiftYearText(oldEd.tarikh_mula_iso || `${oldEd.tahun}-08-12T08:30`, oldEd.tahun, newYear),
    tarikh_hari_akhir_iso: shiftYearText(oldEd.tarikh_hari_akhir_iso || `${oldEd.tahun}-08-13T08:30`, oldEd.tahun, newYear),
    countdown_sasaran: 'TUTUP_DAFTAR',
    fasa_semasa: 'PENDAFTARAN',
    garis_masa: shiftedTimeline,
    status_pendaftaran: 'BUKA'
  };

  // 4. Struktur Venue, Kategori & Rubrik
  const shortYr2 = String(newYear).slice(-2);
  if (!optStructure) {
    const def = deepClone(INITIAL_STATE);
    state.venues = def.venues;
    state.kategori = def.kategori;
    state.rubrik = def.rubrik;
  }
  state.venues.forEach(v => {
    v.kod_finalis_hari_ini = `FIN-${v.venue_id}-${shortYr2}`;
    if (optClearOps) {
      v.status_venue = 'REHAT';
      v.status_pembentangan = 'REHAT';
      v.peserta_semasa_id = null;
      v.peserta_seterusnya_id = null;
      v.penonton = 0;
      (v.aturcara || []).forEach(a => { a.status = 'AKAN_DATANG'; });
      v.kemaskini = formatNowTime();
    }
  });

  // 5. Staf/Juri & Pegawai
  const currentAdmin = deepClone(getSsoUser());
  const guestAcc = state.ssoProfiles.find(u => u.id === 'guest') || deepClone(INITIAL_STATE.ssoProfiles[0]);
  if (optStaff) {
    if (optClearOps) {
      state.ssoProfiles = state.ssoProfiles.filter(u => !u.peranan.includes('PESERTA_KETUA') && !u.peranan.includes('PESERTA_AHLI'));
    }
  } else {
    state.ssoProfiles = [guestAcc, currentAdmin];
    state.panelJuriVenue = {};
    state.pegawai = [];
  }
  if (!state.ssoProfiles.some(u => u.id === currentAdmin.id)) state.ssoProfiles.push(currentAdmin);
  ui.currentSsoId = currentAdmin.id;

  // 6. Kosongkan Rekod Operasi Tahun Lama & Jana Berita Pembukaan Edisi Baharu
  if (optClearOps) {
    state.peserta = [];
    state.kehadiranVenue = [];
    state.news = [
      {
        news_id: `NWS-${newYear}-001`,
        tarikh: `${newTarikh.split('–')[0].trim()} · ${formatNowTime()}`,
        kategori: 'PENGUMUMAN',
        tajuk: `Pendaftaran Rasmi ${newNama} (${newYear}) Kini Dibuka!`,
        ringkasan: `Edisi baharu ${newEdisiId} diaktifkan. Pendaftaran peserta dibuka sehingga ${newTutup} merentasi ${state.kategori.length} kategori dan ${state.venues.length} venue.`,
        kandungan: `Selamat datang ke ${newNama} (${newYear}) — ${newAnjuran}, ${newDikuasakan}. Semua peserta baharu boleh mula mendaftar melalui Modul Pendaftaran dan menyemak bahan rujukan tahun lepas di Repositari Lintas Tahun.`,
        penulis: 'Super Admin & Urusetia Induk',
        papar_ticker_led: true,
        pinned: true,
        warna_kad: 'from-neutral-900 to-neutral-800'
      }
    ];
    resetApprovalsForCurrentCategories('MENUNGGU_JURI');
    clearJuriOfflineStore();
    ui.checkedInVenues = {};
  }

  syncUiReferencesAfterStateChange();
  recordAudit(
    'SUPER_ADMIN',
    'GENERATE_NEW_YEAR',
    `Menjana & mengaktifkan Edisi Baharu ${newEdisiId} (${newYear}) daripada ${oldEd.edisi_id}. Arkib disimpan: ${optArchive ? 'YA' : 'TIDAK'}${promotedRepoCount ? ` (+${promotedRepoCount} karya ke Repositari)` : ''}.`
  );
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`✨ Edisi Baharu ${newEdisiId} (${newYear}) berjaya dijana & diaktifkan!${optArchive ? ` Arkib ${oldEd.edisi_id} disimpan.` : ''}`);
}

function downloadArchivedEdition(arkibId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const ar = (state.arkibEdisi || []).find(a => a.arkib_id === arkibId);
  if (!ar || !ar.snapshot) return;
  const env = buildFullBackupEnvelope(ar.snapshot, false);
  const filename = `Kolokium_Arkib_${ar.edisi_id}_${buildBackupTimestamp()}.json`;
  triggerJsonDownload(env, filename);
  recordAudit('SUPER_ADMIN', 'EXPORT_ARKIB', `Memuat turun fail JSON arkib edisi ${ar.edisi_id} (${filename}).`);
  showToast(`Arkib ${ar.edisi_id} berjaya dimuat turun (${filename}).`);
}

function confirmRestoreArchivedEdition(arkibId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const ar = (state.arkibEdisi || []).find(a => a.arkib_id === arkibId);
  if (!ar) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Pulihkan Arkib Edisi ${esc(ar.edisi_id)} (${esc(ar.tahun)})?</h3>
      <p class="text-xs text-slate-600 leading-relaxed">
        Tindakan ini akan mengembalikan keseluruhan sistem ke snapshot <strong>${esc(ar.nama_program)} (${esc(ar.tahun)})</strong> yang diarkibkan pada ${esc(ar.diarkib_pada)} (${ar.ringkasan?.peserta || 0} peserta, ${ar.ringkasan?.kehadiran || 0} kehadiran). Senarai Arkib Edisi akan terus dikekalkan.
      </p>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="button" onclick="executeRestoreArchivedEdition('${esc(ar.arkib_id)}')" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">↺ Ya, Pulihkan Edisi ${esc(ar.tahun)}</button>
      </div>
    </div>
  `);
}

function executeRestoreArchivedEdition(arkibId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const existingArchives = deepClone(state.arkibEdisi || []);
  const ar = existingArchives.find(a => a.arkib_id === arkibId);
  if (!ar || !ar.snapshot) return;
  const restored = deepClone(ar.snapshot);
  restored.arkibEdisi = existingArchives;
  replaceStateData(restored);
  clearJuriOfflineStore();
  const adminAcc = state.ssoProfiles.find(u => u.id === 'admin') || state.ssoProfiles.find(u => u.peranan?.includes('SUPER_ADMIN'));
  if (adminAcc) ui.currentSsoId = adminAcc.id;
  recordAudit('SUPER_ADMIN', 'PULIH_ARKIB_EDISI', `Memulihkan sistem daripada arkib edisi ${ar.edisi_id} (${ar.tahun}).`);
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Sistem berjaya dipulihkan ke Arkib Edisi ${ar.edisi_id} (${ar.tahun})!`);
}

// --- PENGURUSAN TARIKH COUNTDOWN, GARIS MASA & DOKUMEN RASMI (SUPER ADMIN) ---
function saveHomeScheduleSettings(e) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  const ed = state.edisiAktif;
  ed.status_pendaftaran = document.getElementById('adm-status-daftar')?.value || 'BUKA';
  ed.mod_kelulusan_daftar = document.getElementById('adm-mod-lulus')?.value || 'MENUNGGU';
  ed.countdown_sasaran = document.getElementById('adm-cd-sasaran')?.value || 'HARI_KOLOKIUM';
  ed.fasa_semasa = document.getElementById('adm-fasa-semasa')?.value || 'PUSINGAN_AWAL';
  const isoTutup = document.getElementById('adm-iso-tutup')?.value;
  const isoMula = document.getElementById('adm-iso-mula')?.value;
  const isoAkhir = document.getElementById('adm-iso-akhir')?.value;
  if (isoTutup) ed.tarikh_tutup_iso = isoTutup;
  if (isoMula) ed.tarikh_mula_iso = isoMula;
  if (isoAkhir) ed.tarikh_hari_akhir_iso = isoAkhir;

  if (!Array.isArray(ed.garis_masa) || !ed.garis_masa.length) {
    ed.garis_masa = deepClone(INITIAL_STATE.edisiAktif.garis_masa);
  }
  ed.garis_masa.forEach((g, idx) => {
    const lbl = document.getElementById(`adm-gm-label-${idx}`)?.value?.trim();
    const trk = document.getElementById(`adm-gm-tarikh-${idx}`)?.value?.trim();
    if (lbl) g.label = lbl;
    if (trk) g.tarikh = trk;
  });

  recordAudit('SUPER_ADMIN', 'KEMASKINI_TAKWIM', `Mengemaskini sasaran countdown (${ed.countdown_sasaran}), tarikh & fasa semasa (${ed.fasa_semasa}) Laman Utama.`);
  renderCurrentPage();
  showToast('✔ Tetapan Countdown & Garis Masa Fasa Laman Utama berjaya dikemaskini!');
}

function nextDokumenId() {
  const maxNum = (state.dokumenRasmi || []).reduce((m, d) => {
    const match = String(d.doc_id || '').match(/(\d+)$/);
    return Math.max(m, match ? Number(match[1]) : 0);
  }, 0);
  return `DOC-${String(maxNum + 1).padStart(2, '0')}`;
}

function openDokumenRasmiModal(docId = null) {
  if (!hasRole('SUPER_ADMIN')) return;
  const doc = docId ? (state.dokumenRasmi || []).find(d => d.doc_id === docId) : null;
  const isEdit = Boolean(doc);
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Sudut Muat Turun Dokumen Rasmi · Laman Utama</div>
        <h3 class="font-heading font-extrabold text-base">${isEdit ? `Edit Dokumen (${esc(doc.doc_id)})` : 'Tambah Dokumen Rasmi Baharu'}</h3>
      </div>
      <button type="button" onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveDokumenRasmiModal(event, '${isEdit ? esc(doc.doc_id) : ''}')" class="p-5 space-y-3.5 text-xs">
      <div class="grid sm:grid-cols-3 gap-3">
        <div>
          <label class="block font-bold text-slate-700 mb-1">Kategori Dokumen *</label>
          <select id="md-kat" class="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-bold">
            ${['GARIS PANDUAN', 'TEMPLAT', 'PROGRAM', 'SURAT RASMI', 'BORANG'].map(k => `<option value="${k}" ${doc?.kategori === k ? 'selected' : ''}>${k}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Format &amp; Saiz *</label>
          <input id="md-format" required type="text" value="${esc(doc?.format || 'PDF · 1.5 MB')}" placeholder="Cth: PDF · 2.4 MB" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code" />
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">Label Versi *</label>
          <input id="md-kemaskini" required type="text" value="${esc(doc?.kemaskini || `Edisi ${state.edisiAktif.tahun}`)}" placeholder="Cth: Edisi V2.1" class="w-full px-3 py-2 rounded-xl border border-slate-300" />
        </div>
      </div>
      <div>
        <label class="block font-bold text-slate-700 mb-1">Tajuk Dokumen *</label>
        <input id="md-tajuk" required type="text" value="${esc(doc?.tajuk || '')}" placeholder="Cth: Kertas Konsep Rasmi Kolokium" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold" />
      </div>
      <div>
        <label class="block font-bold text-slate-700 mb-1">Penerangan Ringkas *</label>
        <textarea id="md-desc" required rows="2" placeholder="Huraian ringkas kandungan dokumen..." class="w-full px-3 py-2 rounded-xl border border-slate-300">${esc(doc?.penerangan || '')}</textarea>
      </div>
      <div>
        <label class="block font-bold text-slate-700 mb-1">Pautan Fail (Google Drive / URL)</label>
        <input id="md-url" type="text" value="${esc(doc?.url || '')}" placeholder="https://drive.google.com/file/d/..." class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code" />
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 font-extrabold">${isEdit ? 'Simpan Dokumen' : '+ Tambah ke Laman Utama'}</button>
      </div>
    </form>
  `);
}

function saveDokumenRasmiModal(e, docId) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  if (!Array.isArray(state.dokumenRasmi)) state.dokumenRasmi = [];
  const kategori = document.getElementById('md-kat').value;
  const format = document.getElementById('md-format').value.trim();
  const kemaskini = document.getElementById('md-kemaskini').value.trim();
  const tajuk = document.getElementById('md-tajuk').value.trim();
  const penerangan = document.getElementById('md-desc').value.trim();
  const rawUrl = document.getElementById('md-url').value.trim();
  const safeUrl = rawUrl ? sanitizeHttpUrl(rawUrl) : '';
  if (rawUrl && !safeUrl) {
    showToast('🔒 Pautan dokumen tidak sah: Hanya URL bermula dengan https:// atau http:// dibenarkan.', 'error');
    return;
  }
  const url = safeUrl;

  if (docId) {
    const doc = state.dokumenRasmi.find(d => d.doc_id === docId);
    if (!doc) return;
    Object.assign(doc, { kategori, format, kemaskini, tajuk, penerangan, url });
    recordAudit('SUPER_ADMIN', 'EDIT_DOKUMEN', `Mengemaskini dokumen rasmi ${doc.doc_id}: ${tajuk}.`);
    showToast(`Dokumen "${tajuk}" berjaya dikemaskini di Laman Utama!`);
  } else {
    const newId = nextDokumenId();
    state.dokumenRasmi.push({ doc_id: newId, kategori, format, kemaskini, tajuk, penerangan, url, muat_turun: 0 });
    recordAudit('SUPER_ADMIN', 'TAMBAH_DOKUMEN', `Menambah dokumen rasmi ${newId}: ${tajuk}.`);
    showToast(`Dokumen baharu "${tajuk}" ditambah ke Sudut Muat Turun Laman Utama!`);
  }
  closeModal();
  renderCurrentPage();
}

function confirmDeleteDokumenRasmi(docId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const doc = (state.dokumenRasmi || []).find(d => d.doc_id === docId);
  if (!doc) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Padam Dokumen Rasmi?</h3>
      <p class="text-xs text-slate-600">Dokumen <strong>${esc(doc.tajuk)}</strong> akan dikeluarkan daripada Sudut Muat Turun Laman Utama.</p>
      <div class="flex justify-end gap-2">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="button" onclick="deleteDokumenRasmiNow('${esc(doc.doc_id)}')" class="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold">Ya, Padam</button>
      </div>
    </div>
  `);
}

function deleteDokumenRasmiNow(docId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const idx = (state.dokumenRasmi || []).findIndex(d => d.doc_id === docId);
  if (idx < 0) return;
  const removed = state.dokumenRasmi.splice(idx, 1)[0];
  recordAudit('SUPER_ADMIN', 'PADAM_DOKUMEN', `Memadam dokumen rasmi ${removed.doc_id}: ${removed.tajuk}.`);
  closeModal();
  renderCurrentPage();
  showToast(`Dokumen "${removed.tajuk}" telah dipadam.`, 'warn');
}

function normalizeMalaysiaWa(raw) {
  const digits = String(raw || '').replace(/\D+/g, '');
  if (!digits) return '';
  if (digits.startsWith('60')) return digits;
  if (digits.startsWith('0')) return '6' + digits;
  return '60' + digits;
}

function nextPegawaiId() {
  const maxNum = state.pegawai.reduce((m, pg) => {
    const match = String(pg.pegawai_id || '').match(/(\d+)$/);
    return Math.max(m, match ? Number(match[1]) : 0);
  }, 0);
  return `PEG-${String(maxNum + 1).padStart(2, '0')}`;
}

function openPegawaiModal(pegawaiId = null) {
  if (!hasRole('SUPER_ADMIN')) return;
  const pg = pegawaiId ? state.pegawai.find(item => item.pegawai_id === pegawaiId) : null;
  const isEdit = Boolean(pg);
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div>
        <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Direktori Pegawai Bertanggungjawab · ChatBot &amp; Hubungi</div>
        <h3 class="font-heading font-extrabold text-base">${isEdit ? `Edit Pegawai (${esc(pg.pegawai_id)})` : 'Tambah Pegawai Bertanggungjawab Baharu'}</h3>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="savePegawaiModal(event, '${isEdit ? pg.pegawai_id : ''}')" class="p-5 space-y-3.5">
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Skop Pertanyaan / Unit Bertanggungjawab *</label>
        <input id="mp-skop" required type="text" value="${esc(pg?.skop || '')}" placeholder="Contoh: Pendaftaran, Ahli Kumpulan & Muat Naik Bahan" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold" />
        <p class="text-[10px] text-slate-500 mt-1">ChatBot menggunakan skop ini untuk menyalurkan soalan pengunjung kepada pegawai yang tepat.</p>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Nama Penuh Pegawai *</label>
          <input id="mp-nama" required type="text" value="${esc(pg?.nama || '')}" placeholder="Contoh: Pn. Siti Aminah binti Musa" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Jawatan / Bahagian *</label>
          <input id="mp-jawatan" required type="text" value="${esc(pg?.jawatan || '')}" placeholder="Contoh: Ketua Urusetia Pendaftaran" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs" />
        </div>
      </div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">No. WhatsApp (Malaysia) *</label>
          <input id="mp-wa" required type="text" value="${esc(pg?.whatsapp || '')}" placeholder="Contoh: 012-5550101 atau 60125550101" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">E-mel Rasmi *</label>
          <input id="mp-email" required type="email" value="${esc(pg?.email || '')}" placeholder="nama@moe-dl.edu.my" class="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-code text-xs" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] hover:bg-neutral-800 text-amber-300 text-xs font-extrabold">${isEdit ? 'Simpan Perubahan Pegawai' : '+ Tambah ke Direktori'}</button>
      </div>
    </form>
  `);
}

function savePegawaiModal(e, pegawaiId) {
  e.preventDefault();
  if (!hasRole('SUPER_ADMIN')) return;
  const skop = document.getElementById('mp-skop').value.trim();
  const nama = document.getElementById('mp-nama').value.trim();
  const jawatan = document.getElementById('mp-jawatan').value.trim();
  const whatsapp = normalizeMalaysiaWa(document.getElementById('mp-wa').value);
  const email = document.getElementById('mp-email').value.trim();

  if (!whatsapp || whatsapp.length < 10) {
    showToast('Sila masukkan nombor WhatsApp yang sah (cth. 012-5550101 atau 60125550101).', 'warn');
    return;
  }

  if (pegawaiId) {
    const pg = state.pegawai.find(item => item.pegawai_id === pegawaiId);
    if (!pg) return;
    pg.skop = skop;
    pg.nama = nama;
    pg.jawatan = jawatan;
    pg.whatsapp = whatsapp;
    pg.email = email;
    recordAudit('SUPER_ADMIN', 'EDIT_PEGAWAI', `Mengemaskini direktori pegawai ${pg.pegawai_id}: ${nama} (${skop}).`);
    showToast(`Pegawai "${nama}" berjaya dikemaskini ke Direktori & ChatBot!`);
  } else {
    const newId = nextPegawaiId();
    state.pegawai.push({ pegawai_id: newId, skop, nama, jawatan, whatsapp, email });
    recordAudit('SUPER_ADMIN', 'TAMBAH_PEGAWAI', `Menambah pegawai baharu ${newId}: ${nama} (${skop}).`);
    showToast(`Pegawai "${nama}" berjaya ditambah ke Direktori & ChatBot!`);
  }
  closeModal();
  renderCurrentPage();
}

function confirmDeletePegawai(pegawaiId) {
  if (!hasRole('SUPER_ADMIN')) return;
  if (state.pegawai.length <= 1) {
    showToast('Sekurang-kurangnya 1 pegawai mesti dikekalkan untuk rujukan ChatBot.', 'warn');
    return;
  }
  const pg = state.pegawai.find(item => item.pegawai_id === pegawaiId);
  if (!pg) return;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="p-6 space-y-4">
      <h3 class="font-heading font-extrabold text-lg text-[#111318]">Padam Pegawai daripada Direktori?</h3>
      <p class="text-xs text-slate-600 leading-relaxed">
        <strong>${esc(pg.nama)}</strong> (${esc(pg.skop)}) akan dikeluarkan daripada Direktori Pegawai Bertanggungjawab dan eskalasi ChatBot.
      </p>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button onclick="deletePegawaiNow('${pg.pegawai_id}')" class="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold">Ya, Padam Pegawai</button>
      </div>
    </div>
  `);
}

function deletePegawaiNow(pegawaiId) {
  if (!hasRole('SUPER_ADMIN')) return;
  const idx = state.pegawai.findIndex(item => item.pegawai_id === pegawaiId);
  if (idx < 0) return;
  const removed = state.pegawai.splice(idx, 1)[0];
  recordAudit('SUPER_ADMIN', 'PADAM_PEGAWAI', `Memadam pegawai ${removed.pegawai_id}: ${removed.nama}.`);
  closeModal();
  renderCurrentPage();
  showToast(`Pegawai "${removed.nama}" telah dipadam daripada direktori.`, 'warn');
}

// ==========================================================================
// KOMPONEN GERBANG SSO & MODAL UNIVERSAL
// ==========================================================================
function renderSsoGate(title, desc, suggestedProfileIds) {
  const buttons = suggestedProfileIds.map(pid => {
    const prof = state.ssoProfiles.find(p => p.id === pid);
    if (!prof) return '';
    return `
      <button onclick="switchSsoProfile('${prof.id}')" class="w-full p-3.5 rounded-xl bg-white hover:bg-amber-50 border-2 border-[#111318] text-left flex items-center justify-between gap-3 transition shadow-sm">
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 rounded-full bg-[#111318] text-amber-300 font-extrabold text-sm flex items-center justify-center">G</span>
          <div>
            <div class="font-heading font-bold text-sm text-[#111318]">Log Masuk sebagai ${esc(prof.label)}</div>
            <div class="text-xs text-slate-500 font-mono-code">${esc(prof.email)}</div>
          </div>
        </div>
        <span class="text-xs font-extrabold text-[#A16207]">Masuk →</span>
      </button>`;
  }).join('');

  return `
    <div class="max-w-xl mx-auto my-8 academic-card overflow-hidden">
      <div class="perak-tristripe"></div>
      <div class="kalumpang-pattern-dark text-white p-6 text-center space-y-2">
        <div class="inline-flex p-3 rounded-2xl bg-amber-400/15 border border-amber-400/40 mb-1">${KALUMPANG_SVG(32, '#FACC15')}</div>
        <div class="text-[11px] font-bold uppercase tracking-widest text-amber-300">Google SSO (OAuth 2.0)</div>
        <h3 class="font-heading font-extrabold text-xl">${esc(title)}</h3>
      </div>
      <div class="p-6 space-y-4">
        <p class="text-sm text-slate-600 text-center">${esc(desc)}</p>
        <div class="space-y-2.5">${buttons}</div>
      </div>
    </div>`;
}

function openSsoModal(customNote = '') {
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        ${KALUMPANG_SVG(26, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Simulasi Google OAuth 2.0 SSO</div>
          <h3 class="font-heading font-extrabold text-base">Pilih Akaun &amp; Lihat Paparan Khas Peranan</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <div class="p-5 space-y-3">
      ${customNote ? `<div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-950 font-medium">${esc(customNote)}</div>` : ''}
      <p class="text-xs text-slate-600">Setiap peranan hanya memaparkan ruang kerja yang diperlukan sahaja (tiada menu serabut):</p>
      <div class="space-y-2 max-h-96 overflow-y-auto">
        ${state.ssoProfiles.filter(p => p.status_aktif !== false).map(p => `
          <button onclick="switchSsoProfile('${p.id}'); closeModal();" class="w-full p-3 rounded-xl border-2 text-left flex items-center justify-between transition ${ui.currentSsoId === p.id ? 'border-[#111318] bg-amber-50' : 'border-slate-200 hover:border-amber-400 bg-white'}">
            <div>
              <div class="font-heading font-bold text-sm text-[#111318]">${esc(p.label)}</div>
              <div class="text-xs text-slate-500">${esc(p.nama)} ${p.email ? `· <span class="font-mono-code">${esc(p.email)}</span>` : ''}</div>
            </div>
            <span class="text-[11px] font-bold px-2.5 py-1 rounded-full ${ui.currentSsoId === p.id ? 'bg-[#111318] text-amber-300' : 'bg-slate-100 text-slate-600'}">
              ${ui.currentSsoId === p.id ? 'Aktif' : 'Pilih'}
            </span>
          </button>
        `).join('')}
      </div>
    </div>
  `);
}

function openEditionConfigModal() {
  const ed = state.edisiAktif;
  openModal(`
    <div class="perak-tristripe"></div>
    <div class="kalumpang-pattern-dark text-white p-5 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        ${KALUMPANG_SVG(26, '#FACC15')}
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest text-amber-300">Konfigurasi Multi-Tahun (Tab Edisi_Tahunan)</div>
          <h3 class="font-heading font-extrabold text-base">Ubah Identiti Program &amp; Penganjur</h3>
        </div>
      </div>
      <button onclick="closeModal()" class="p-1 text-slate-300">✕</button>
    </div>
    <form onsubmit="saveEditionConfig(event)" class="p-5 space-y-4">
      <div class="grid sm:grid-cols-4 gap-3">
        <div class="sm:col-span-3">
          <label class="block text-xs font-bold text-slate-700 mb-1">Nama Program</label>
          <input id="cfg-nama-program" required type="text" value="${esc(ed.nama_program)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
        </div>
        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">Tahun</label>
          <input id="cfg-tahun" required type="number" value="${esc(ed.tahun)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono-code" />
        </div>
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Anjuran</label>
        <input id="cfg-anjuran" required type="text" value="${esc(ed.anjuran)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div>
        <label class="block text-xs font-bold text-slate-700 mb-1">Dikuasakan Oleh</label>
        <input id="cfg-dikuasakan" required type="text" value="${esc(ed.dikuasakan_oleh)}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
      </div>
      <div class="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <button type="button" onclick="closeModal()" class="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold">Batal</button>
        <button type="submit" class="px-5 py-2 rounded-xl bg-[#111318] text-amber-300 text-xs font-extrabold">Simpan &amp; Kemaskini Portal</button>
      </div>
    </form>
  `);
}

function saveEditionConfig(e) {
  e.preventDefault();
  state.edisiAktif.nama_program = document.getElementById('cfg-nama-program').value.trim();
  state.edisiAktif.singkatan = state.edisiAktif.nama_program;
  state.edisiAktif.tahun = Number(document.getElementById('cfg-tahun').value) || 2027;
  state.edisiAktif.edisi_id = `KOL${state.edisiAktif.tahun}`;
  state.edisiAktif.kod_singkat = `KOL${String(state.edisiAktif.tahun).slice(-2)}`;
  state.edisiAktif.anjuran = document.getElementById('cfg-anjuran').value.trim();
  state.edisiAktif.dikuasakan_oleh = document.getElementById('cfg-dikuasakan').value.trim();

  // Jana semula templat Banner LED rasmi supaya memaparkan nama program, tahun & penganjur terkini!
  if (typeof makeLedBannerSvg === 'function' && Array.isArray(state.ledBanners)) {
    const ed = state.edisiAktif;
    state.ledBanners.forEach(b => {
      if (b.is_template && b.id === 'BNR-01') {
        b.gambar_url = makeLedBannerSvg(
          'SELAMAT DATANG · DEWAN BESAR PERAK TENGAH',
          `${esc(ed.nama_program.toUpperCase())} ${esc(ed.tahun)}`,
          esc(ed.tema || 'Memartabat Amalan Terbaik & Inovasi Pendidikan Berimpak Tinggi'),
          `${esc(ed.dikuasakan_oleh)} · ${esc(ed.tarikh)}`,
          'dark'
        );
      }
    });
  }

  recordAudit('SUPER_ADMIN', 'UBAH_IDENTITI', `Kemaskini identiti: ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun}).`);
  closeModal();
  renderChrome();
  renderCurrentPage();
  showToast(`Identiti dikemaskini: ${state.edisiAktif.nama_program} (${state.edisiAktif.tahun})!`);
}

let __prevFocusedEl = null;

function handleModalFocusTrap(e) {
  if (e.key !== 'Tab') return;
  const modal = document.getElementById('app-modal');
  if (!modal || modal.classList.contains('hidden')) return;
  const focusables = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
    .filter(el => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openModal(innerHtml, sizeClass = 'max-w-2xl', flexLayout = false) {
  const modal = document.getElementById('app-modal');
  const content = document.getElementById('app-modal-content');
  __prevFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  content.className = flexLayout
    ? `sheet-enter bg-white rounded-t-2xl sm:rounded-2xl ${sizeClass} w-full max-h-[94vh] sm:max-h-[92vh] flex flex-col shadow-2xl border border-[#E5E2DA] overflow-hidden`
    : `sheet-enter bg-white rounded-t-2xl sm:rounded-2xl ${sizeClass} w-full max-h-[94vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E2DA] overflow-hidden`;
  content.innerHTML = innerHtml;

  // Pastikan setiap butang tutup ikon "✕" mempunyai aria-label & title (WCAG AA)
  content.querySelectorAll('button').forEach(btn => {
    const txt = (btn.textContent || '').trim();
    if ((txt === '✕' || txt === '×') && !btn.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', 'Tutup dialog');
      if (!btn.getAttribute('title')) btn.setAttribute('title', 'Tutup dialog');
    }
  });

  const heading = content.querySelector('h2, h3');
  if (heading) {
    if (!heading.id) heading.id = 'app-modal-heading';
    modal.setAttribute('aria-labelledby', heading.id);
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  modal.removeEventListener('keydown', handleModalFocusTrap);
  modal.addEventListener('keydown', handleModalFocusTrap);
  refreshIcons();

  setTimeout(() => {
    const firstFocus = content.querySelector('input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (firstFocus && typeof firstFocus.focus === 'function') firstFocus.focus();
  }, 20);
}

function closeModal() {
  const modal = document.getElementById('app-modal');
  ui.juriModalOpen = false;
  ui.juriConfirmLock = false;
  ui.juriIntegrityChecked = false;
  ui.juriModalShowAbstract = false;
  if (!modal) return;
  modal.removeEventListener('keydown', handleModalFocusTrap);
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (__prevFocusedEl && document.contains(__prevFocusedEl)) {
    try { __prevFocusedEl.focus(); } catch (e) {}
  }
  __prevFocusedEl = null;
}

document.addEventListener('DOMContentLoaded', initApp);

# Sistem Pengurusan Program Berpusat (Kolokium)

Sistem pengurusan kolokium pendidikan berpusat, modular dan boleh guna semula setiap tahun (*multi-year config-driven*) untuk **Google Sites + Google Apps Script + Google Workspace + YouTube Live (Unlisted) + Gemini API**.

- **Anjuran:** Sektor Sumber Teknologi Pendidikan (SSTP), Jabatan Pendidikan Negeri Perak *(boleh dikonfigurasi mengikut edisi/tahun)*
- **Dikuasakan oleh:** Pejabat Pendidikan Negeri Perak Daerah Perak Tengah *(boleh dikonfigurasi)*
- **Tema Identiti:** Profesional Pendidikan · Motif **Bunga Kalumpang Negeri Perak** · Palet **Bendera Negeri Perak** (Putih · Kuning · Hitam)
- **Demo Interaktif Langsung (GitHub Pages):** https://cikguikdotcom.github.io/sistem-pengurusan-program-kolokium/

## Kandungan Repositori

- [`BLUEPRINT_SISTEM_KOLOKIUM.md`](BLUEPRINT_SISTEM_KOLOKIUM.md) — Dokumen Blueprint Seni Bina Lengkap (Skema Pangkalan Data Google Sheets, Google OAuth 2.0 SSO, 7 Modul Teras, SOP Hari Kejadian & Pelan Pembangunan Fasa 1).
- [`prototaip/`](prototaip/) — Prototaip Interaktif UI/UX penuh merangkumi semua peranan & aliran kerja:
  - **7 Modul Teras:** Pendaftaran Peserta (*wajib gambar rasmi, auto-suggest organisasi Satu Malaysia, auto-SSO, pengakuan syarat*), Penjurian (*Popup tanpa scroll jauh, Progress Bar, Offline Auto-Save & Auto-Sync, Perakuan Integriti Juri, 50/50*), Live Kolokium (*YouTube Live Unlisted + Popup Kehadiran Satu Malaysia sedia e-Sijil*), Live Dashboard & Mod LED Dewan Besar (*Super Admin sahaja*), Repositari (*3 tahap akses*), Unit Publisiti (*News Harian CMS — Terbit, Edit, Togol LED, Padam*), dan ChatBot Kolokium (*Gemini API + Eskalasi WhatsApp/E-mel Direktori Pegawai*).
  - **Paparan Khusus Mengikut Peranan (*Role-Only UI*):** Pelawat Awam, Peserta (Ketua · Edit 3× / Ahli · Paparan Sahaja / Slip QR Finalis PDF & A4), Juri, Ketua Juri (*Dashboard Tindakan + Balloon Notification + Status Semakan*), Ketua Urusetia (*Statistik, Pembetulan, Dashboard Tindakan & Cetakan/PDF 1-Muka Surat A4 Skrip MC*), Urusetia Venue, Unit Publisiti, dan Super Admin.

## Menjalankan Prototaip Secara Tempatan

Buka terminal dalam folder projek dan jalankan pelayan statik ringkas (contoh menggunakan Node.js):

```bash
npx serve prototaip
```

Atau buka terus [`prototaip/index.html`](prototaip/index.html) melalui pelayan tempatan untuk mencuba kesemua peranan menggunakan bar penukar **Mod Prototaip Interaktif** di bahagian atas skrin.

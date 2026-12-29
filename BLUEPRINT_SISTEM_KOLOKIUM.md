# Blueprint Sistem Pengurusan Program Berpusat (Kolokium)

**Versi Dokumen:** 1.2 (Fasa 1 — 7 Modul Teras + Navigasi Khas Peranan + YouTube Live Unlisted)  
**Tarikh:** Disember 2026  
**Platform Sasaran:** Google Sites + Google Apps Script (GAS) + Google Workspace (Sheets, Drive, Docs) + YouTube Live (Unlisted) + Gemini API  
**Identiti Visual:** Gaya Profesional Pendidikan · Motif **Bunga Kalumpang Negeri Perak** · Inspirasi Warna **Bendera Negeri Perak** (Putih · Kuning · Hitam)  
**Konsep Utama:** Seni Bina *Config-Driven* & *Multi-Year* (Boleh digunakan semula setiap tahun dengan rubrik, kategori, dan bilangan venue yang berubah-ubah tanpa mengubah kod sumber)

---

## 1. Ringkasan Eksekutif & Skop Fasa 1

Sistem Pengurusan Program Berpusat (Kolokium) direka bentuk sebagai satu ekosistem digital bersepadu untuk mengurus keseluruhan kitaran penganjuran kolokium tahunan — daripada pendaftaran peserta, penjurian berperingkat (Awal & Akhir), pemantauan pembentangan secara langsung di skrin LED Dewan Besar, tontonan video serentak pelbagai venue, liputan berita harian publisiti, arkib repositori berperingkat, sehinggalah bantuan pertanyaan pintar melalui ChatBot.

### Skop Fasa 1 (7 Modul Teras)
1. **Modul Borang Pendaftaran Peserta** — Pendaftaran dinamik mengikut $N$ kategori, penjanaan ID & QR automatik, muat naik bahan tersusun ke Google Drive, serta semakan/kemaskini bahan.
2. **Modul Penjurian (Awal & Akhir)** — Rubrik dinamik, pemarkahan purata $\ge 2$ juri, penapisan *Top-K* setiap kategori ke venue pusingan akhir, dan pengiraan markah muktamad (lalai **50% Awal + 50% Akhir**, boleh ubah suai setiap tahun).
3. **Modul Live Kolokium (Multi-View Live Wall)** — Paparan serentak semua venue aktif dalam mod visual (*muted* secara lalai); klik mana-mana venue untuk paparan fokus dan aktifkan audio venue tersebut sahaja.
4. **Modul Live Dashboard (Paparan Status Pembentangan & LED Dewan Besar)** — Papan maklumat masa nyata (berasingan daripada Live Kolokium) memaparkan nama peserta, tajuk Kajian Tindakan/Inovasi, butiran ringkas, status semasa, dan giliran seterusnya; dikawal 1-klik oleh Urusetia Venue.
5. **Modul Repositari (Arkib Lintas Tahun)** — Perpustakaan digital kertas kerja, inovasi, dan slaid dengan kawalan akses 3 peringkat (*Awam*, *Terhad SSO*, *Dalaman/Embargo*).
6. **Modul Publisiti Teams — News Harian** — Mini CMS mesra telefon untuk AJK Publisiti menerbitkan berita & sorotan foto harian yang turut dipaparkan sebagai *News Ticker* di LED Dewan Besar.
7. **Modul ChatBot Kolokium** — Pembantu AI berpandukan **Gemini API** yang menjawab soalan berdasarkan **Kertas Konsep Program**, serta mencadangkan pautan terus **WhatsApp & E-mel Pegawai berkenaan** bagi pertanyaan lanjutan.

> **Nota Skop:** Ciri tambahan seperti penjanaan e-Sijil automatik (PDF) dan analitik pasca-program diletakkan dalam **Fasa 2** selepas 7 modul teras ini stabil dan melalui ujian penerimaan pengguna (UAT).

---

## 2. Seni Bina Sistem & Ekosistem Teknologi

### 2.1 Pendekatan Hibrid (Google Sites + 1 Enjin GAS Bersepadu)
Sistem ini menggunakan **Google Sites** sebagai portal hadapan rasmi (*landing hub* yang mudah disunting oleh AJK bukan teknikal) dan **satu projek Google Apps Script (Web App) bersepadu** sebagai enjin aplikasi bagi kesemua 7 modul.

**Mengapa 1 Enjin GAS Bersepadu (berbanding 7 skrip berasingan)?**
* **Perkongsian `LockService` & `CacheService`:** Apabila Urusetia Venue menukar pembentang atau AJK Publisiti menerbitkan berita, *cache* Live Dashboard dapat dikosongkan serta-merta dan penulisan serentak ke Google Sheets dikunci secara konsisten.
* **Satu *Redirect URI* OAuth 2.0 Sahaja:** Memudahkan konfigurasi SSO Google untuk pengguna `@gmail.com` dan akaun organisasi.
* **Penyelenggaraan Mudah:** Satu pangkalan kod berstruktur (modular mengikut fail `.gs` dan `.html`) untuk diurus setiap tahun.

### 2.2 Rajah Seni Bina Keseluruhan

```mermaid
flowchart TD
    subgraph Pengguna["Lapisan Pengguna"]
        U1["Orang Awam & Peserta (Telefon / Desktop)"]
        U2["Skrin LED Dewan Besar (Mod Kiosk Fullscreen)"]
        U3["Juri, Admin, Publisiti & Urusetia Venue (Gmail & Org)"]
    end

    subgraph Frontend["Lapisan Paparan"]
        GS["Google Sites (Portal Utama Rasmi)"]
        WA["GAS Web App Router (?page=...)"]
    end

    subgraph Security["Keselamatan & SSO"]
        OAUTH["Google OAuth 2.0 (openid email profile)"]
        RBAC["Enjin RBAC & Sesi (CacheService + Users_Roles)"]
    end

    subgraph Core["Enjin Backend (Google Apps Script)"]
        API["Modul API & Kawalan (LockService + CacheService)"]
        AI["Gemini API Client (Kertas Konsep + Direktori Pegawai)"]
    end

    subgraph Data["Pangkalan Data & Storan Google Workspace"]
        MASTER["MASTER_KOLOKIUM (Edisi, Users, Repositari, Audit)"]
        DB["DB_KOLOKIUM_2027 (Config, Peserta, Juri, Venue, News)"]
        DOC["Google Doc: Kertas Konsep Program"]
        DRV["Google Drive (Folder Awam & Terhad Mengikut Tahun)"]
    end

    subgraph Live["Ekosistem Siaran Langsung"]
        YT["YouTube Live Unlisted (6 Venue — Diurus Urusetia Venue)"]
    end

    U1 --> GS
    U1 --> WA
    U2 --> WA
    U3 --> WA
    GS -. "Embed Ringkas / Pautan Fullscreen" .-> WA

    WA --> OAUTH
    OAUTH --> RBAC
    RBAC --> API
    WA --> API

    API --> MASTER
    API --> DB
    API --> DRV
    API --> AI
    AI --> DOC

    YT -. "YouTube IFrame API (Muted -> Daftar Kehadiran -> Unmute)" .-> WA
```

---

## 3. Rekabentuk Multi-Tahun (*Config-Driven Architecture*)

Bagi memastikan sistem boleh diguna pakai setiap tahun walaupun bilangan kategori, bilangan venue, rubrik pemarkahan, atau pemberat pusingan berubah, **tiada nilai program yang di-*hardcode* dalam kod sumber**.

### 3.1 Strategi Pemisahan Data
1. **`MASTER_KOLOKIUM` (1 fail kekal sepanjang hayat):**
   * Mendaftar setiap edisi tahunan (`2026`, `2027`, `2028`, ...), pautan `spreadsheet_id` edisi berkenaan, dan menandakan edisi mana yang sedang `AKTIF`.
   * Menyimpan **Indeks Repositari Lintas Tahun** supaya pengguna boleh membuat carian merentasi semua tahun kolokium dari satu tempat.
   * Menyimpan **Daftar Pengguna & Peranan (`Users_Roles`)** serta **`Audit_Log`**.
2. **`DB_KOLOKIUM_<TAHUN>` (1 fail baharu setiap tahun, contoh: `DB_KOLOKIUM_2027`):**
   * Mengandungi semua konfigurasi, pendaftaran, markah juri, status venue, dan berita bagi tahun tersebut sahaja.
   * **Kelebihan:** Mengelakkan had saiz Google Sheets, mempercepat masa bacaan, dan memastikan markah serta data tahun sebelumnya kekal selamat sebagai arkib baca-sahaja (*read-only*).

### 3.2 Aliran "Cipta Edisi Baharu" (1 Klik oleh Super Admin)
Apabila memasuki tahun penganjuran baharu (contoh: 2028):
1. Super Admin klik **"Cipta Edisi Baharu"** di Panel Admin.
2. Sistem mengklon fail templat `TEMPLATE_DB_KOLOKIUM` kepada `DB_KOLOKIUM_2028` dan membina struktur folder Drive `/Kolokium_Berpusat/2028/...` secara automatik.
3. Sistem merekodkan edisi `2028` ke dalam `MASTER_KOLOKIUM` (`Edisi_Tahunan`) dan menukar edisi `2027` kepada status `ARKIB`.
4. Super Admin menetapkan parameter tahun baharu terus di Panel Admin / Sheet (Kategori, Venue, Rubrik, Pemberat Awal/Akhir, ID Google Doc Kertas Konsep, Pegawai, Tema Warna) — **tanpa menyentuh kod GAS**.

---

## 4. Skema Pangkalan Data Lengkap (Google Sheets)

### 4.1 Fail `MASTER_KOLOKIUM`

#### Tab 1: `Edisi_Tahunan`
| Nama Lajur | Jenis | Keterangan / Contoh |
| :--- | :--- | :--- |
| `edisi_id` | String (PK) | `KOL2027` |
| `tahun` | Number | `2027` |
| `nama_program` | String | `Kolokium XXXXX` *(boleh ubah setiap tahun)* |
| `anjuran` | String | `Anjuran Sektor Sumber Teknologi Pendidikan, Jabatan Pendidikan Negeri Perak` *(dinamik)* |
| `dikuasakan_oleh` | String | `Dikuasakan oleh Pejabat Pendidikan Negeri Perak Daerah Perak Tengah` *(dinamik ikut PPD/tuan rumah tahunan)* |
| `tema` | String | `Memacu Amalan Terbaik Pendidikan Digital` |
| `spreadsheet_id` | String | ID fail Google Sheets `DB_KOLOKIUM_2027` |
| `drive_root_folder_id` | String | ID folder induk Drive tahun 2027 |
| `kertas_konsep_doc_id` | String | ID Google Doc Kertas Konsep tahun 2027 |
| `status` | Enum | `AKTIF` / `ARKIB` / `DRAF` (hanya 1 `AKTIF` pada satu masa) |
| `warna_utama` | Hex | `#111318` *(Hitam Diraja / Arang Elegan — inspirasi Bendera Perak)* |
| `warna_aksen` | Hex | `#EAB308` *(Kuning Diraja Perak — sorotan & aksen emas)* |
| `warna_latar` | Hex | `#F8F7F4` *(Putih Gading Akademik — latar utama bersih)* |
| `motif_tema` | Enum | `KALUMPANG_PERAK` *(corak SVG vektor Bunga Kalumpang; boleh ditukar jika perlu)* |
| `logo_drive_id` | String | ID fail logo rasmi edisi |
| `tarikh_mula` | Date | `2027-08-12` |
| `tarikh_tamat` | Date | `2027-08-13` |

#### Tab 2: `Users_Roles`
| Nama Lajur | Jenis | Keterangan / Contoh |
| :--- | :--- | :--- |
| `user_id` | String (PK) | `USR-001` |
| `email` | String (Unique) | E-mel Google (`@gmail.com` atau domain organisasi, huruf kecil) |
| `nama_penuh` | String | `Dr. Ahmad bin Ismail` |
| `organisasi` | String | `Universiti / IPG / Bahagian` |
| `peranan` | CSV Enum | `SUPER_ADMIN`, `JURI`, `URUSETIA_VENUE`, `PUBLISITI`, `PESERTA` *(boleh lebih dari 1 peranan)* |
| `assigned_venue_ids` | CSV String | Contoh: `V1,V2` (untuk kawalan skop `URUSETIA_VENUE` atau `JURI`) |
| `assigned_kategori_ids` | CSV String | Contoh: `CAT_KT` |
| `edisi_ids` | CSV String | `KOL2027` atau `ALL` |
| `no_tel` | String | `0123456789` |
| `status_aktif` | Boolean | `TRUE` / `FALSE` |

#### Tab 3: `Repositari_Index`
| Nama Lajur | Jenis | Keterangan / Contoh |
| :--- | :--- | :--- |
| `repo_id` | String (PK) | `REP-2027-001` |
| `tahun` | Number | `2027` |
| `edisi_id` | String (FK) | `KOL2027` |
| `peserta_id` | String | `KOL27-KT-001` |
| `kategori_nama` | String | `Kajian Tindakan` / `Inovasi` |
| `tajuk` | String | Tajuk penuh kertas kerja / inovasi |
| `penulis_utama` | String | Nama pembentang / ketua |
| `ahli_kumpulan` | String | Senarai nama ahli dipisahkan koma |
| `organisasi` | String | Sekolah / Institut / Agensi |
| `abstrak` | Text | Ringkasan abstrak untuk carian teks |
| `kata_kunci` | CSV String | `STEM, Gamifikasi, Tahap 2` |
| `tahap_akses` | Enum | `AWAM` / `TERHAD_SSO` / `DALAMAN` |
| `fail_kertas_drive_id` | String | ID PDF kertas penuh di Drive |
| `fail_slaid_drive_id` | String | ID PDF/PPT slaid di Drive |
| `fail_poster_drive_id` | String | ID poster / bahan sokongan di Drive |
| `pautan_video` | URL | Pautan video pembentangan/demo (jika ada) |
| `jumlah_lihat` | Number | Bilangan paparan detail |
| `jumlah_muat_turun` | Number | Bilangan muat turun fail |
| `tarikh_arkib` | Datetime | ISO timestamp |
| `status_papar` | Enum | `TERBIT` / `SEMBUNYI` |

#### Tab 4: `Audit_Log`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `log_id` | String (PK) | `LOG-20270812-0001` |
| `timestamp` | Datetime | Masa tindakan (Asia/Kuala_Lumpur) |
| `edisi_id` | String | `KOL2027` |
| `actor_email` | String | E-mel pengguna yang disahkan SSO |
| `actor_role` | String | Peranan aktif semasa tindakan |
| `modul` | String | `PENJURIAN`, `ADMIN`, `VENUE`, `PUBLISITI`, `REPOSITARI`, `AUTH` |
| `tindakan` | String | Contoh: `HANTAR_MARKAH`, `BUKA_KUNCI_MARKAH`, `SAHKAN_FINALIS`, `TUKAR_PEMBENTANG` |
| `sasaran_id` | String | ID rekod terlibat (contoh: `KOL27-IN-004`) |
| `butiran_ringkas` | String | Ringkasan perubahan (tanpa simpan rahsia/token) |

---

### 4.2 Fail Tahunan `DB_KOLOKIUM_<TAHUN>` (Contoh: `DB_KOLOKIUM_2027`)

#### Tab 1: `Config_Umum` (Pasangan `kunci` & `nilai`)
| `kunci` | Contoh `nilai` | Keterangan |
| :--- | :--- | :--- |
| `status_pendaftaran` | `BUKA` | `BUKA` / `TUTUP` / `KEMASKINI_SAHAJA` |
| `tarikh_tutup_daftar` | `2027-07-31 23:59` | Paparan undur masa di borang pendaftaran |
| `maks_ahli_kumpulan` | `5` | Had ahli kumpulan termasuk ketua |
| `maks_saiz_fail_mb` | `10` | Had saiz setiap muat naik fail (PDF/Slaid/Poster) |
| `berat_awal_pct` | `50` | Pemberat markah Pusingan Awal (%) |
| `berat_akhir_pct` | `50` | Pemberat markah Pusingan Akhir (%) |
| `min_juri_per_peserta` | `2` | Amaran jika bilangan juri kurang daripada nilai ini |
| `kaedah_pilih_finalis` | `TOP_K_KATEGORI` | `TOP_K_KATEGORI` (ikut kuota kategori) atau `TOP_K_VENUE` |
| `led_refresh_saat` | `15` | Selang *auto-refresh* Live Dashboard & LED |
| `led_kiosk_token` | `ksk-9f82a7...` | Token rahsia URL Mod LED Dewan Besar |
| `gemini_model` | `gemini-2.5-flash` | Model Gemini API untuk ChatBot |
| `chatbot_aktif` | `TRUE` | Suis hidup/mati ChatBot |
| `chatbot_had_mesej_jam` | `25` | Had soalan sejam per sesi pengguna |

#### Tab 2: `Config_Kategori` (Dinamik $N$ Kategori)
| Nama Lajur | Jenis | Contoh Baris 1 | Contoh Baris 2 |
| :--- | :--- | :--- | :--- |
| `kategori_id` | String (PK) | `CAT_KT` | `CAT_IN` |
| `kod_kategori` | String | `KT` | `IN` |
| `nama_kategori` | String | `Kajian Tindakan` | `Inovasi` |
| `penerangan` | String | Pembentangan penyelidikan tindakan bilik darjah | Pembentangan produk/kaedah inovasi |
| `kuota_finalis_top_k` | Number | `5` | `5` |
| `venue_akhir_default_id` | String (FK) | `V6` *(atau venue akhir khusus)* | `V6` |
| `wajib_kertas_penuh` | Boolean | `TRUE` | `TRUE` |
| `wajib_slaid` | Boolean | `TRUE` | `TRUE` |
| `wajib_poster` | Boolean | `FALSE` | `TRUE` |
| `wajib_video` | Boolean | `FALSE` | `FALSE` |
| `aktif` | Boolean | `TRUE` | `TRUE` |

#### Tab 3: `Config_Venue` (Dinamik — 6 Venue, Pautan YouTube Live Unlisted & Aturcara)
| `venue_id` | `kod_venue` | `nama_venue` | `lokasi_fizikal` | `kategori_id` | `pusingan` | `youtube_live_url` | `youtube_live_id` | `status_venue` | `peserta_semasa_id` | `status_pembentangan` | `peserta_seterusnya_id` | `aturcara_json` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `V6` | `VENUE-6` | `Venue 6 - Inovasi` | `Dewan Besar` | `CAT_IN` | `KEDUA-DUA` | `https://youtube.com/live/...` | `dQw4...` | `LIVE` | `KOL27-IN-001` | `MEMBENTANG` | `KOL27-IN-002` | `[{"masa":"09:00","perkara":"..."}]` |
| `V1` | `VENUE-1` | `Venue 1 - Kajian Tindakan` | `Bilik Seminar 1` | `CAT_KT` | `AWAL` | `https://youtube.com/live/...` | `abcd...` | `LIVE` | `KOL27-KT-001` | `MEMBENTANG` | `KOL27-KT-002` | `[...]` |
| `V2` | `VENUE-2` | `Venue 2 - Kajian Tindakan` | `Bilik Seminar 2` | `CAT_KT` | `AWAL` | `https://youtube.com/live/...` | `efgh...` | `LIVE` | `KOL27-KT-003` | `SOAL_JAWAB` | `KOL27-KT-004` | `[...]` |
| `V3` | `VENUE-3` | `Venue 3 - Kajian Tindakan` | `Bilik Seminar 3` | `CAT_KT` | `AWAL` | `https://youtube.com/live/...` | `ijkl...` | `REHAT` | `` | `REHAT` | `KOL27-KT-005` | `[...]` |
| `V4` | `VENUE-4` | `Venue 4 - Kajian Tindakan` | `Bilik Seminar 4` | `CAT_KT` | `AWAL` | `https://youtube.com/live/...` | `mnop...` | `LIVE` | `KOL27-KT-006` | `MEMBENTANG` | `KOL27-KT-007` | `[...]` |
| `V5` | `VENUE-5` | `Venue 5 - Kajian Tindakan` | `Bilik Seminar 5` | `CAT_KT` | `AWAL` | `https://youtube.com/live/...` | `qrst...` | `LIVE` | `KOL27-KT-008` | `MEMBENTANG` | `KOL27-KT-009` | `[...]` |

*(Lajur tambahan: `urusetia_emails`, `susunan_papar`, `kemaskini_terakhir`, `aktif`; selain itu tab **`Kehadiran_Venue`** menyimpan rekod daftar kehadiran popup pengunjung awam: `kehadiran_id`, `timestamp`, `venue_id`, `nama`, `organisasi`, `email`, `kategori_pengunjung`; dan `Pendaftaran_Peserta` menyertakan lajur `gambar_pembentang_drive_id` yang boleh dikemaskini oleh Urusetia Venue).*

#### Tab 4: `Config_Rubrik` (Borang Penjurian Dijana Secara Automatik)
| Nama Lajur | Jenis | Contoh |
| :--- | :--- | :--- |
| `rubrik_id` | String (PK) | `RUB-KT-AWAL-01` |
| `kategori_id` | String (FK) | `CAT_KT` |
| `pusingan` | Enum | `AWAL` / `AKHIR` |
| `susunan` | Number | `1`, `2`, `3`, ... |
| `nama_kriteria` | String | `Kejelasan Fokus & Isu Kajian` |
| `penerangan_skala` | Text | `1-2: Lemah | 3-5: Sederhana | 6-8: Baik | 9-10: Cemerlang` |
| `markah_min` | Number | `0` |
| `markah_maks` | Number | `10` |
| `pemberat_pct` | Number | `20` *(jumlah semua kriteria aktif bagi 1 kategori & pusingan = 100%)* |
| `aktif` | Boolean | `TRUE` |

#### Tab 5: `Config_Pegawai` (Untuk Eskalasi ChatBot)
| Nama Lajur | Jenis | Contoh |
| :--- | :--- | :--- |
| `pegawai_id` | String (PK) | `PEG-01` |
| `skop_tugas` | String | `Pendaftaran & Muat Naik Bahan` |
| `kata_kunci_skop` | CSV String | `daftar, tukar ahli, kertas kerja, abstrak, tarikh tutup` |
| `nama_pegawai` | String | `Pn. Siti Aminah binti Musa` |
| `jawatan` | String | `Urusetia Pendaftaran` |
| `email` | String | `pendaftaran.kolokium@contoh.edu.my` |
| `no_whatsapp` | String | `60123456789` *(format antarabangsa tanpa `+` untuk `wa.me`)* |
| `aktif` | Boolean | `TRUE` |

#### Tab 6: `Pendaftaran_Peserta`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `peserta_id` | String (PK) | Dijana automatik: `KOL27-KT-001`, `KOL27-IN-001` |
| `timestamp_daftar` | Datetime | Masa daftar |
| `email_ketua` | String | E-mel ketua pembentang (untuk pengesahan & akses kemaskini) |
| `nama_ketua` | String | Nama penuh ketua pembentang |
| `no_tel_ketua` | String | Nombor telefon/WhatsApp |
| `organisasi` | String | Sekolah / Institut / Jabatan / Organisasi |
| `negeri_daerah` | String | Daerah / Negeri / Bahagian |
| `kategori_id` | String (FK) | `CAT_KT` / `CAT_IN` / dll. |
| `tajuk_pembentangan` | String | Tajuk rasmi Kajian Tindakan / Inovasi |
| `ahli_kumpulan_json` | JSON | `[{"nama":"...","organisasi":"...","email":"..."}]` |
| `abstrak` | Text | Abstrak penuh (maks ~300 patah perkataan) |
| `butiran_ringkas_led` | String | Sinopsis ringkas 1–2 baris (maks 180 aksara) khusus untuk paparan **Live Dashboard LED** |
| `kata_kunci` | CSV String | 3–5 kata kunci |
| `fail_kertas_id` | String | Google Drive File ID (PDF Kertas Penuh) |
| `fail_slaid_id` | String | Google Drive File ID (PDF/PPT Slaid) |
| `fail_poster_id` | String | Google Drive File ID (Poster/Brochure, jika berkenaan) |
| `pautan_video_pitch` | URL | Pautan video pembentangan/demo (jika berkenaan) |
| `persetujuan_repositari` | Enum | Pilihan peserta: `AWAM` / `TERHAD_SSO` / `EMBARGO_INOVASI` |
| `status_semakan` | Enum | `MENUNGGU` / `DILULUSKAN` / `PERLU_KEMASKINI` / `TARIK_DIRI` |
| `venue_awal_id` | String (FK) | `V1`..`V6` (diagihkan oleh Admin) |
| `giliran_awal` | Number | Nombor giliran pembentangan awal (`1`, `2`, ...) |
| `masa_slot_awal` | String | Contoh: `09:30 - 09:50` |
| `layak_akhir` | Boolean | `TRUE` / `FALSE` |
| `venue_akhir_id` | String (FK) | Venue Pusingan Akhir setelah layak |
| `giliran_akhir` | Number | Nombor giliran pusingan akhir |
| `masa_slot_akhir` | String | Slot masa pusingan akhir |
| `token_kemaskini` | String | Token unik (hash) untuk semak status/kemaskini bahan |
| `tarikh_kemaskini` | Datetime | Masa kemaskini terakhir |

#### Tab 7: `Agihan_Juri`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `agihan_id` | String (PK) | `AGH-0001` |
| `pusingan` | Enum | `AWAL` / `AKHIR` |
| `juri_email` | String | E-mel juri (sepadan dengan `Users_Roles`) |
| `peserta_id` | String (FK) | Peserta yang perlu dinilai |
| `venue_id` | String (FK) | Venue sesi pembentangan |
| `status_nilai` | Enum | `BELUM` / `DRAF` / `SELESAI` |
| `tarikh_agih` | Datetime | Masa agihan dibuat |

#### Tab 8: `Markah_Penjurian`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `markah_id` | String (PK) | `MRK-AWAL-KOL27-KT-001-J1` |
| `timestamp_hantar` | Datetime | Masa penyerahan muktamad |
| `pusingan` | Enum | `AWAL` / `AKHIR` |
| `kategori_id` | String (FK) | `CAT_KT` / `CAT_IN` |
| `venue_id` | String (FK) | `V1`..`V6` |
| `peserta_id` | String (FK) | `KOL27-KT-001` |
| `juri_email` | String | Identiti juri daripada sesi SSO |
| `skor_kriteria_json` | JSON | `{"RUB-KT-AWAL-01":8.5,"RUB-KT-AWAL-02":9.0,...}` |
| `jumlah_markah_100` | Number | Jumlah ternormalisasi dalam skala `0.00` hingga `100.00` |
| `ulasan_juri` | Text | Komen kekuatan & cadangan penambahbaikan |
| `status_kunci` | Enum | `DIKUNCI` / `DIBUKA_ADMIN` |
| `dibuka_oleh_admin` | String | E-mel Super Admin jika markah pernah dibuka semula |
| `tarikh_kemaskini` | Datetime | Masa suntingan terakhir |

#### Tab 9: `Keputusan_Agregat` (Dikira & Disegerakkan oleh Backend GAS)
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `peserta_id` | String (PK) | `KOL27-KT-001` |
| `kategori_id` | String | `CAT_KT` |
| `venue_awal_id` | String | `V1` |
| `bil_juri_awal_sasaran` | Number | Contoh: `3` |
| `bil_juri_awal_selesai` | Number | Contoh: `3` |
| `purata_awal_100` | Number | Purata semua markah `DIKUNCI` pusingan awal (2 tempat perpuluhan) |
| `rank_awal_kategori` | Number | Kedudukan dalam kategori (`1`, `2`, `3`, ...) |
| `layak_akhir` | Boolean | `TRUE` jika disahkan masuk pusingan akhir |
| `venue_akhir_id` | String | Venue pusingan akhir |
| `bil_juri_akhir_sasaran` | Number | Contoh: `3` |
| `bil_juri_akhir_selesai` | Number | Contoh: `3` |
| `purata_akhir_100` | Number | Purata semua markah `DIKUNCI` pusingan akhir |
| `markah_keseluruhan_100` | Number | `(purata_awal_100 * W_awal/100) + (purata_akhir_100 * W_akhir/100)` |
| `rank_akhir_kategori` | Number | Kedudukan muktamad kategori |
| `catatan_tiebreak` | String | Catatan keputusan Ketua Juri jika markah seri |
| `status_muktamad` | Enum | `SEMENTARA` / `DISAHKAN` |

#### Tab 10: `News_Harian`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `news_id` | String (PK) | `NWS-2027-001` |
| `tarikh_terbit` | Datetime | Masa siaran |
| `tajuk` | String | Tajuk berita |
| `ringkasan` | String | 1–2 ayat ringkas (dipaparkan di kad berita & *News Ticker* LED) |
| `kandungan` | Text | Teks penuh berita |
| `kategori_berita` | Enum | `TERKINI` / `PENGUMUMAN` / `SOROTAN_FOTO` / `KEPUTUSAN` |
| `gambar_drive_ids_json` | JSON | Senarai ID imej di folder Drive Publisiti |
| `papar_ticker_led` | Boolean | `TRUE` untuk ditayangkan di jalur bergerak skrin LED Dewan Besar |
| `pinned` | Boolean | `TRUE` untuk kekal di kedudukan paling atas |
| `penulis_email` | String | E-mel AJK Publisiti |
| `status` | Enum | `TERBIT` / `DRAF` / `DIPADAM` |

#### Tab 11: `Log_ChatBot`
| Nama Lajur | Jenis | Keterangan |
| :--- | :--- | :--- |
| `log_id` | String (PK) | `BOT-0001` |
| `timestamp` | Datetime | Masa pertanyaan |
| `soalan_pengguna` | Text | Teks soalan |
| `jawapan_ringkas` | Text | 200 aksara pertama jawapan |
| `eskalasi_pegawai` | Boolean | `TRUE` jika bot mencadangkan hubungan pegawai |
| `pegawai_dicadang` | String | Nama / skop pegawai dicadangkan |
| `masa_respon_ms` | Number | Prestasi panggilan Gemini API |

---

## 5. Struktur Direktori Google Drive

```text
Kolokium_Berpusat/                         (Private - Owner: Akaun Sistem Rasmi)
├── 00_MASTER/
│   ├── MASTER_KOLOKIUM.gsheet             (Private)
│   └── TEMPLATE_DB_KOLOKIUM.gsheet        (Private)
└── 2027/                                  (Dijana automatik setiap edisi)
    ├── DB_KOLOKIUM_2027.gsheet            (Private)
    ├── 01_Pendaftaran_Peserta/            (Private - Owner Only)
    │   ├── CAT_KT/
    │   │   └── KOL27-KT-001/              (Kertas, Slaid, Poster)
    │   └── CAT_IN/
    │       └── KOL27-IN-001/
    ├── 02_Repositari_Awam/                (Sharing: Anyone with link - Viewer)
    │   ├── CAT_KT/
    │   └── CAT_IN/
    ├── 03_Repositari_Terhad/              (Private - Akses melalui Proxy SSO GAS sahaja)
    │   ├── CAT_KT/
    │   └── CAT_IN/
    ├── 04_Media_Publisiti/                (Sharing: Anyone with link - Viewer)
    ├── 05_Dokumen_Rasmi/                  (Private)
    │   └── Kertas_Konsep_Kolokium_2027.gdoc
    └── 06_Eksport_Keputusan/              (Private - Laporan PDF/CSV)
```

---

## 6. Seni Bina Keselamatan, SSO OAuth 2.0 & Kawalan Akses (RBAC)

### 6.1 Mengapa Google OAuth 2.0 Redirect Flow (Bukan Popup/Domain-Only)?
Memandangkan juri dan pengguna luar turut menggunakan akaun **`@gmail.com`**, tetapan domain dalaman Google Workspace tidak boleh digunakan. Di samping itu, GAS dijalankan dalam *iframe* dinamik `*.googleusercontent.com` yang sering menyekat *popup* Google Identity Services.

Oleh itu, sistem menggunakan **Google OAuth 2.0 Authorization Code Redirect Flow**:
* **Redirect URI Statik:** `https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec`
* **Skop Minimum:** `openid email profile` (skop tidak sensitif — aplikasi OAuth berstatus *External Production* boleh diterbitkan serta-merta untuk semua akaun Gmail & Workspace tanpa perlu proses pengauditan Google).
* **Pelaksanaan GAS:** Web App di-*deploy* sebagai **`Execute as: Me (Akaun Sistem Rasmi)`** dan **`Who has access: Anyone`**, supaya pengguna biasa tidak pernah diberi akses terus kepada Google Sheets atau fail sulit Drive.

### 6.2 Aliran Pengesahan SSO

```mermaid
sequenceDiagram
    participant U as Pengguna (Juri/Admin/Publisiti)
    participant GAS as GAS Web App (/exec)
    participant GOOG as Google OAuth 2.0
    participant CACHE as GAS CacheService
    participant SHEET as MASTER (Users_Roles)

    U->>GAS: Buka ?page=juri (tiada sesi sah)
    GAS->>CACHE: Simpan CSRF state token (sah 5 minit)
    GAS-->>U: Papar skrin "Log Masuk dengan Google" (pautan target="_top")
    U->>GOOG: Log masuk akaun Gmail / Organisasi
    GOOG-->>GAS: Redirect ke /exec?code=...&state=...
    GAS->>CACHE: Sahkan CSRF state token
    GAS->>GOOG: Tukar code kepada id_token (UrlFetchApp + Client Secret)
    GOOG-->>GAS: Pulang id_token (email disahkan)
    GAS->>SHEET: Semak email & peranan aktif dalam Users_Roles
    alt E-mel Dibenarkan
        GAS->>CACHE: Cipta session_token rawak (TTL 6 jam, simpan email + roles)
        GAS-->>U: Muatkan Portal Juri / Admin dengan session_token
    else E-mel Tiada Dalam Senarai
        GAS-->>U: Papar "Akses Tidak Dibenarkan" + Log ke Audit_Log
    end
```

### 6.3 Matriks Kawalan Akses (RBAC)
| Modul / Tindakan | Awam | Peserta (SSO) | Urusetia Venue (SSO) | Publisiti (SSO) | Juri (SSO) | Super Admin (SSO) |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: |
| Portal Info, Live Kolokium, Live Dashboard, News Harian, ChatBot | Ya | Ya | Ya | Ya | Ya | Ya |
| Borang Pendaftaran Peserta | Ya | Ya | Ya | Ya | Ya | Ya |
| Repositari — Tahap `AWAM` | Ya | Ya | Ya | Ya | Ya | Ya |
| Repositari — Tahap `TERHAD_SSO` | Abstrak sahaja | **Muat Turun** | **Muat Turun** | **Muat Turun** | **Muat Turun** | **Muat Turun** |
| Repositari — Tahap `DALAMAN` | Tidak | Tidak | Tidak | Tidak | Terhad | **Ya** |
| Panel Kawalan Status Venue (Live Dashboard) | Tidak | Tidak | **Venue Sendiri** | Tidak | Tidak | **Semua Venue** |
| Mini CMS News Harian | Tidak | Tidak | Tidak | **Ya** | Tidak | **Ya** |
| Portal Pemarkahan Juri | Tidak | Tidak | Tidak | Tidak | **Peserta Diagih** | **Lihat/Audit** |
| Panel Admin (Config, Rubrik, Finalis, Kunci Markah) | Tidak | Tidak | Tidak | Tidak | Tidak | **Ya** |

### 6.4 Kawalan Keselamatan Tambahan
* **Pengesahan Setiap Panggilan API:** Setiap fungsi sensitif `google.script.run` wajib menerima `sessionToken`, menyemaknya dalam `CacheService`, dan memverifikasi hak akses peranan sebelum menyentuh Google Sheets.
* **Perlindungan Fail Terhad:** Fail `TERHAD_SSO` tidak dikongsi secara umum di Drive. Apabila pengguna sah klik muat turun, backend GAS membaca blob fail daripada Drive dan menyalurkannya kepada pelayar selepas mengesahkan sesi SSO (atau menjana pratonton terkawal).
* **Penyimpanan Rahsia Selamat:** `OAUTH_CLIENT_ID`, `OAUTH_CLIENT_SECRET`, dan `GEMINI_API_KEY` disimpan sepenuhnya dalam **`PropertiesService.getScriptProperties()`** (tidak diletakkan dalam Google Sheets atau kod HTML klien).

---

## 7. Spesifikasi Fungsian Terperinci Bagi 7 Modul

### Modul 1: Borang Pendaftaran Peserta & Portal SSO Peserta
* **Borang Dinamik Mengikut Kategori (`Individu` vs `Berkumpulan`):** Apabila peserta memilih kategori (daripada `Config_Kategori`), medan fail wajib (Kertas Penuh PDF, Slaid, Poster, Pautan Video) **serta mod penyertaan** (`INDIVIDU` 1 orang atau `BERKUMPULAN` sehingga had `maks_ahli` yang ditetapkan Super Admin) berubah secara automatik.
* **Format Standard Kolokium:**
  1. Maklumat Kategori & Tajuk Pembentangan.
  2. **Wajib Muat Naik Gambar Rasmi Ketua Pembentang** (JPG/PNG/WEBP — terus digunakan pada Live Dashboard, Mod LED Dewan Besar, Urusetia Venue & Portal Juri).
  3. Maklumat Ketua Pembentang (Nama, E-mel Google SSO, No. Telefon) dan **Carian *Type-to-Fill Auto-Suggest* Organisasi Satu Malaysia** (10,259 Sekolah KPM, 146 PPD, 16 JPN/JPWP, 26 IPG — auto-isi Kod, Daerah & Negeri).
  4. Senarai Ahli Kumpulan dinamik (jika kategori `BERKUMPULAN`, butang `+ Tambah Ahli` sehingga had `maks_ahli - 1` beserta **E-mel Google SSO Ahli**).
  5. Abstrak (maks 300 perkataan), Kata Kunci (3–5), dan **Sinopsis Ringkas 1–2 Baris** (khas untuk dipaparkan di skrin Live Dashboard LED!).
  6. Muat naik bahan (PDF Kertas Penuh, Slaid, Poster — had saiz dikawal melalui `Config_Umum`, contoh: 10 MB setiap fail, disemak sebelum dihantar).
  7. Pilihan persetujuan perkongsian **Repositari** (`AWAM` / `TERHAD_SSO` / `EMBARGO_INOVASI`) & perakuan keaslian karya.
* **Auto-Aktif Google SSO & Portal Peserta (`PESERTA_KETUA` vs `PESERTA_AHLI`):**
  * E-mel **Ketua Pembentang** dan **Ahli Kumpulan** secara automatik diaktifkan untuk log masuk terus menggunakan Google SSO ke **Portal Khas Peserta**.
  * **Ketua Pembentang (`PESERTA_KETUA`):** Boleh menyemak maklumat pendaftaran, slip QR, status finalis, dan **mengedit maklumat maksimum 3 kali sahaja** (`edit_count / 3`) — setiap kali ingin mengedit, sistem memaparkan **Popup Amaran & Pengesahan Had Suntingan** terlebih dahulu, merekod sejarah suntingan & `Audit_Log`, dan mengunci suntingan secara kekal setelah mencapai `3 / 3`.
  * **Ahli Kumpulan (`PESERTA_AHLI`):** Boleh log masuk SSO untuk **paparan maklumat sahaja (*Read-Only*)**; kotak makluman jelas dipaparkan bahawa sebarang suntingan perlu dimaklumkan kepada **Ketua Kumpulan**.
* **Pemprosesan Backend (`LockService`):**
  * Menjana ID unik berurutan (contoh: `KOL27-KT-001`, `KOL27-IN-001`).
  * Membina folder Drive `/2027/01_Pendaftaran_Peserta/<KATEGORI>/<PESERTA_ID>/` dan menyimpan fail serta gambar rasmi dengan nama seragam (`KOL27-KT-001_GambarRasmi.jpg`, `KOL27-KT-001_KertasPenuh.pdf`).
  * Menghantar **e-mel pengesahan automatik** mengandungi ID Peserta, **QR Code** (untuk *check-in*), dan panduan log masuk SSO ke Portal Peserta.

### Modul 2: Modul Penjurian (Awal → Pusingan Akhir 50/50 · Popup & Offline Auto-Sync)
* **Antaramuka Juri (Popup Tanpa Scroll Jauh · Mesra Tablet & Telefon):**
  * Selepas SSO, juri melihat **Bar Status Sambungan & Auto-Sync**, **Progress Bar Kemajuan Pemarkahan** (bersegmen: *Disegerakkan* / *Menunggu Sync* / *Draf*), serta **grid kad peserta/finalis** yang diagihkan kepadanya (`Agihan_Juri`) lengkap dengan status kehadiran hari kejadian (*Sedang Bentang* / *Hadir di Venue*) dan pautan terus ke **Abstrak & Kertas Penuh/Slaid**.
  * Apabila juri klik **`▶ Nilai`**, borang rubrik dinamik (`Config_Rubrik`) terbuka terus sebagai **Popup Modal Padat (Grid 2 Lajur)** — juri **tidak perlu *scroll* ke bawah halaman** untuk menilai.
  * Header & footer popup kekal melekat (*sticky*) memaparkan **dua Progress Bar masa nyata** (*Progress Kriteria Peserta Ini* & *Progress Keseluruhan Venue*), butang sentuh skala pantas (`1–10`), kiraan jumlah markah masa nyata (`0–100`), tanpa butang lompat peserta seterusnya (juri wajib memilih sendiri finalis seterusnya daripada senarai finalis).
  * **Perakuan Integriti Juri & Kunci Muktamad:** Sebelum markah dikunci, juri wajib menandakan (`tick`) kotak **Pengakuan Integriti Penjurian** (*telus, adil, objektif, bebas konflik kepentingan & mematuhi rubrik rasmi*). Sebaik disahkan, rekod ditanda `DIKUNCI` dan direkod dalam `Audit_Log`.
  * **Kalis Putus Internet (*Offline-First Auto-Save & Auto-Reconnect Sync*):**
    * Setiap ketikan skor kriteria dan ulasan ringkas disimpan serta-merta ke storan peranti (`localStorage` / `IndexedDB` queue).
    * Jika Wi-Fi dewan atau internet terputus secara tiba-tiba (`offline` event), sistem terus bertukar ke **Mod Luar Talian**: juri masih boleh meneruskan pemarkahan dan menekan **`Simpan & Kunci (Luar Talian)`** — rekod masuk ke **Baris Gilir Segerak Tempatan (`juriPendingSync`)** tanpa kehilangan walau 1 mata.
    * Sebaik sambungan internet pulih (`online` event atau muat semula halaman), sistem **menyambung semula dan menyegerakkan (*auto-sync*)** semua rekod tertunggak secara automatik dan idempoten (`juri_id + peserta_id + pusingan`) ke Google Sheets & papan kemajuan Ketua Juri, lengkap dengan bar kemajuan segerak (*sync progress bar*).
  * **Kunci Muktamad:** Sebaik juri mengesahkan *"Hantar & Kunci Markah"*, rekod ditanda `DIKUNCI` dan tidak boleh diubah lagi oleh juri kecuali dibuka semula oleh Super Admin (direkod dalam `Audit_Log`).
* **Formula Pengiraan Automatik:**
  1. **Markah Satu Penilaian Juri (Skala 100):**
     $$M_{\text{juri}} = \sum_{i=1}^{m} \left( \frac{\text{Skor}_i}{\text{Maks}_i} \times \text{Pemberat}_i \right)$$
  2. **Purata Markah Peserta (Pusingan Awal atau Akhir dengan $k \ge 2$ juri):**
     $$\bar{M}_{\text{pusingan}} = \frac{1}{k} \sum_{j=1}^{k} M_{\text{juri}, j}$$
  3. **Markah Keseluruhan Muktamad (Pusingan Akhir):**
     $$M_{\text{akhir}} = \left(\bar{M}_{\text{awal}} \times \frac{W_{\text{awal}}}{100}\right) + \left(\bar{M}_{\text{akhir}} \times \frac{W_{\text{akhir}}}{100}\right)$$
     *(Lalai: $W_{\text{awal}} = 50$, $W_{\text{akhir}} = 50$; dibaca daripada `Config_Umum`).*
* **Aliran Penentuan Finalis *Top-K* Setiap Kategori (Panel Admin):**
  * Admin melihat jadual *ranking* bagi setiap kategori berserta indikator kelengkapan juri (`3/3 Selesai`) dan **kad statistik moderasi purata setiap venue** (membantu Ketua Juri menyemak ketekalan markah merentas Venue 1–5).
  * Sistem menandakan secara automatik *Top-K* mengikut `kuota_finalis_top_k` setiap kategori. Jika berlaku **markah seri (*tie*)** pada garisan pemotongan, sistem memaparkan amaran kuning supaya Ketua Juri/Admin membuat pilihan pengesahan (berserta catatan sebab dalam `catatan_tiebreak`).
  * Admin klik **"Sahkan Finalis & Agih ke Venue Akhir"** → peserta finalis dimasukkan ke `venue_akhir_id` dengan giliran baharu, dan **Juri Pusingan Akhir menilai secara *blind*** (markah pusingan awal disembunyikan daripada paparan Juri Akhir untuk mengelakkan bias).

### Modul 3: Modul Live Kolokium (Multi-View YouTube Live Unlisted + Popup Kehadiran)
* **Tujuan:** Pautan awam yang boleh dikongsi kepada semua penonton untuk melihat **semua venue yang sedang live secara serentak** tanpa menggunakan Google Meet.
* **Aliran Video:** Urusetia setiap venue memasukkan **pautan YouTube Live (*Unlisted*)** secara terus dalam Panel Urusetia Venue.
* **Daftar Kehadiran Pengunjung Awam (Popup Ringkas · Direktori Satu Malaysia · Sedia e-Sijil):**
  * Semua kotak venue dipaparkan secara visual (`mute=1`, senyap).
  * Sumber rujukan rasmi Satu Malaysia daripada Google Sheet **`18Uh1UtPHDoo7WM38ax8A1BzH7fvQOnKKr4V0P9w1QfU`** (tab `SenaraiSekolahWeb` & `Prasekolah_IPG`: **10,259 Sekolah KPM**, **146 PPD**, **16 JPN/JPWP**, **26 Kampus IPG**, merangkumi **16 Negeri & Wilayah Persekutuan**).
  * **Aliran Medan Dinamik (Nama Penuh → Kategori Pengunjung):**
    * `Guru / Warga Sekolah` → *type-to-fill* auto-suggest Sekolah (sokong singkatan seperti `SK`, `SMK`, `SJKC`, `SJKT` & kod sekolah) → **auto-isi Negeri & Daerah/PPD**.
    * `Pegawai PPD` → *type-to-fill* 146 PPD → **auto-isi Negeri & Daerah**.
    * `Pegawai JPN` → pilihan 16 JPN/JPWP → **auto-isi Negeri**.
    * `Pensyarah / Warga IPG` → *type-to-fill* 26 Kampus IPG → **auto-isi Negeri & Daerah**.
    * `Orang Awam / Ibu Bapa` → medan Sekolah/Organisasi **disembunyikan sepenuhnya** (hanya Nama Penuh, Negeri/Daerah & E-mel).
  * **Pengesanan Automatik Merentas Venue (Tanpa IP / MAC Address):**
    * Menggunakan **`localStorage` (`visitor_token`) + E-mel** (lebih tepat & selamat berbanding IP Address berkongsi NAT di sekolah/dewan, manakala MAC Address disekat pelayar web).
    * Apabila pengunjung beralih dari Venue 1 ke Venue 2/3 pada peranti sama, sistem automatik memanggil profil penuhnya dan memaparkan **popup pengesahan 1-klik** (*"Sahkan Kehadiran & Masuk Venue 2"*), sambil merekodkan semua venue dihadiri dalam tab `Kehadiran_Venue` (`visitor_id`, `nama`, `kategori`, `kod_org`, `organisasi`, `daerah`, `negeri`, `email`, `venue_id`, `timestamp`) bagi **penjanaan e-Sijil Kehadiran Atas Talian (Fasa 2)**.
  * Selepas kehadiran disahkan, kotak venue dibesarkan ke **Pentas Fokus Utama** dan YouTube IFrame API secara automatik melaksanakan `unMute()` pada venue itu sambil memastikan semua venue lain kekal `mute()`.
  * Di bahagian sisi pentas fokus turut dipaparkan **gambar & butiran pembentang semasa** serta **aturcara semasa venue** yang dikemaskini oleh Urusetia Venue.

### Modul 4: Modul Live Dashboard (Paparan Info Pembentangan & LED Dewan Besar)
* **Berasingan daripada Live Kolokium:** Modul ini menumpukan 100% kepada **papan maklumat pembentangan masa nyata** yang mudah dibaca di skrin LED besar Dewan Besar dan melalui pautan awam.
* **Maklumat Dipaparkan Bagi Setiap Venue:**
  * Nama Venue, Lokasi Fizikal, & Kategori (`VENUE 6 · INOVASI · DEWAN BESAR`, `VENUE 1–5 · KAJIAN TINDAKAN`).
  * Badge status berwarna & beranimasi: `● SEDANG MEMBENTANG`, `💬 SESI SOAL JAWAB`, `⏸ REHAT`, `✔ TAMAT`.
  * **Gambar Pembentang**, **Tajuk Pembentangan** (Tajuk Kajian Tindakan / Inovasi), **Nama Pembentang / Kumpulan**, **Organisasi**, dan **Butiran Ringkas** (`butiran_ringkas_led`).
  * **Aturcara Semasa Venue** & giliran **`Seterusnya`**.
* **Dua Mod Paparan:**
  1. **Mod Awam (`?page=dashboard`):** Tema cerah, responsif telefon, dengan butang pintas masuk ke Live Kolokium (mencetuskan popup kehadiran).
  2. **Mod LED Dewan Besar (`?page=dashboard&mode=led`, Akses Super Admin Sahaja):**
     * **Akses Terhad Super Admin:** Butang & paparan Mod LED Dewan Besar hanya tersedia kepada **Super Admin (SSO)** sahaja (disembunyikan daripada Pelawat Awam, Juri, Urusetia Venue dan Unit Publisiti).
     * **Tema Gelap (*Dark High-Contrast*)** beridentiti Bendera Perak & *watermark* Bunga Kalumpang.
     * Susun atur **Spotlight Dewan Besar (Venue 6 - Inovasi)** lengkap dengan **foto pembentang**, grid **Venue 1–5 (Kajian Tindakan)**, **News Ticker Bergerak**, **QR Code**, dan *silent polling* 15 saat.
* **Panel Kawalan Urusetia Venue (`?page=venue`, SSO — Paparan Fokus Peranan Sahaja):**
  * Apabila Urusetia Venue log masuk, **hanya ruang pengurusan venue jagaannya dipaparkan** (tiada menu lain yang menyerabutkan).
  * Fungsi penuh Urusetia Venue:
    1. Masukkan/kemaskini **pautan YouTube Live (*Unlisted*)** & status venue (`LIVE` / `REHAT` / `TAMAT`).
    2. Kemaskini **Aturcara Semasa Venue** (tambah/ubah/tanda sedang berlangsung).
    3. Urus **Senarai Pembentang & Muat Naik Gambar Pembentang** serta kawalan 1-klik (`▶ Mula Bentang` · `💬 Q&A` · `⏸ Rehat` · `✅ Selesai & Seterusnya`).
    4. **Pengesahan Kehadiran Finalis (Hari Kejadian):** Urusetia memaparkan **Kod Kehadiran Finalis Hari Kejadian** (contoh: `FIN-V6-27`, disimpan dalam `Config_Venue.kod_finalis_hari_ini`). Apabila finalis hadir ke venue pada tarikh hari kejadian dan mendaftar kehadiran menggunakan ID Finalis + Kod tersebut (atau disahkan terus di kaunter Urusetia), rekod `hadir_akhir`, `masa_hadir_akhir`, dan `tarikh_hadir_akhir` terus disegerakkan ke **Senarai Finalis Hadir** di Panel Urusetia Venue untuk dipanggil ke pentas/LED.
    5. Semak **Log Kehadiran Pengunjung Awam** (sedia e-Sijil Satu Malaysia) yang mendaftar masuk ke venue tersebut.

### Modul 5: Repositari (Arkib Digital Lintas Tahun)
* **Carian & Penapisan Pantas:** Tapis mengikut **Tahun (2026, 2027, ...)**, **Kategori**, **Tahap Akses**, dan carian kata kunci (Tajuk, Penulis, Organisasi, Abstrak).
* **Kawalan 3 Tahap Akses:**
  * `AWAM`: Pratonton & muat turun terus PDF/Slaid/Poster tanpa login.
  * `TERHAD_SSO`: Kad katalog & abstrak kelihatan kepada umum, tetapi fail penuh bertanda 🔒 dan hanya boleh dimuat turun selepas pengguna log masuk SSO.
  * `DALAMAN`: Disembunyikan daripada katalog awam (hanya kelihatan kepada Admin / peranan dibenarkan — contohnya inovasi di bawah embargo paten).
* **Aliran Arkib 1-Klik (Admin):** Selepas kolokium tamat, Admin memilih senarai peserta yang diluluskan di Panel Admin dan klik **"Pindah ke Repositari"** — GAS menyalin fail ke folder `02_Repositari_Awam` atau `03_Repositari_Terhad` (berdasarkan `persetujuan_repositari` yang disahkan Admin) dan mendaftarkannya ke dalam `MASTER_KOLOKIUM` (`Repositari_Index`) secara automatik.

### Modul 6: Publisiti Teams — News Harian
* **Paparan Awam (`?page=news` & Widget Google Sites):**
  * Susun atur kad berita moden dengan tag kategori (`TERKINI`, `PENGUMUMAN`, `SOROTAN FOTO`, `KEPUTUSAN`), galeri foto *lightbox*, dan penapisan mengikut hari/kategori.
* **Mini CMS Publisiti (`?page=publisiti`, SSO — Terbit, Edit, Togol LED & Padam):**
  * Dioptimumkan untuk **telefon pintar** — AJK Publisiti yang berada di dewan atau venue boleh tangkap gambar, tulis tajuk & ringkasan, muat naik foto (dimampatkan automatik di *client-side canvas* sebelum muat naik supaya pantas walau guna data mudah alih!), tandakan kotak **"Papar di News Ticker LED"**, dan tekan **Terbitkan**.
  * Menyokong **Suntingan Berita (`✎ Edit`)**, togol pantas **`LED: ON/OFF`**, dan **Padam Berita** (beserta log audit & cap masa `dikemaskini_pada`) untuk berita yang telah diterbitkan.
  * Sebaik diterbitkan atau disunting, `CacheService` berita dikosongkan serta-merta supaya berita dikemas kini di Portal dan LED Dewan Besar dalam masa kurang 15 saat.

### Modul 7: ChatBot Kolokium (Gemini API + Kertas Konsep + Eskalasi Pegawai)
* **Widget Terapung & Halaman Khusus:** Boleh diakses melalui butang terapung `💬 Tanya Kolokium` di penjuru kanan bawah portal atau melalui halaman `?page=chatbot`.
* **Enjin Pengetahuan Berasaskan Kertas Konsep:**
  * GAS membaca kandungan penuh Google Doc **Kertas Konsep Program** (`kertas_konsep_doc_id`) dan jadual **`Config_Pegawai`**, lalu menyimpannya dalam `CacheService` (diperbaharui setiap 1 jam atau 1-klik *"Segar Semula Pengetahuan"* di Panel Admin).
  * Setiap pertanyaan pengguna dihantar ke **Gemini API** (`gemini-2.5-flash`) dengan **System Instruction Anti-Halusinasi** yang menetapkan:
    1. Jawab dalam Bahasa Melayu yang sopan, padat, dan tepat **hanya menggunakan fakta daripada Kertas Konsep**.
    2. **Dilarang sama sekali merekacipta** tarikh, lokasi, syarat, atau keputusan yang tiada dalam dokumen.
    3. Kembalikan respons berstruktur JSON: `{ "jawapan": "...", "perlu_eskalasi": true/false, "pegawai_id": "PEG-01" }`.
* **Eskalasi Pintar (WhatsApp & E-mel Pegawai):**
  * Apabila `perlu_eskalasi = true` (contohnya soalan di luar Kertas Konsep, permohonan khas, isu teknikal, atau pengguna meminta bercakap dengan urusetia), UI ChatBot secara automatik memaparkan **Kad Hubungi Pegawai Berkenaan** dengan dua butang terus:
    * **`💬 WhatsApp [Nama Pegawai]`** → `https://wa.me/60123456789?text=Salam%20Tuan%2FPuan%2C%20saya%20ingin%20bertanya%20berkenaan%20Kolokium...`
    * **`✉️ E-mel [Nama Pegawai]`** → `mailto:pegawai@contoh.edu.my?subject=Pertanyaan%20Kolokium`
* **Kawalan Kuota & Analitik:** Had kadar (*rate limit*) mengikut sesi (`25` soalan/jam), *fallback* mesej mesra + senarai penuh pegawai jika kuota API habis, dan log ringkas ke `Log_ChatBot` untuk penambahbaikan FAQ tahun hadapan.

### Panel Pengurusan Super Admin & Prinsip Antaramuka Khas Peranan (*Role-Only UI*)
Sistem mengamalkan prinsip **"What You Need To See Only Based On Role"** — sebaik pengguna log masuk SSO, hanya ruang kerja peranan mereka dipaparkan tanpa menu lain yang menyerabutkan:
* **Juri (Juri 2, Juri 3, ...):** Hanya melihat **Portal Pemarkahan Juri** (Popup Pemarkahan + Progress Bar + Offline Auto-Sync; tiada menu pendaftaran/news/admin).
* **Ketua Juri:** Hanya melihat **Portal Ketua Juri** (Tab **Dashboard Tindakan** dengan **Balloon Notification** untuk menyemak & mengesahkan keputusan markah yang selesai sebelum diserahkan secara rasmi kepada Ketua Urusetia + Tab **Kemajuan Pemarkahan Semua Juri & 50/50** + Tab **Pemarkahan Saya**).
* **Ketua Urusetia:** Hanya melihat **Panel Ketua Urusetia** (Tab **Dashboard Tindakan & Cetak MC** dengan **Balloon Notification** bagi keputusan rasmi yang diterima daripada Ketua Juri untuk dicetak dalam format **Skrip Rasmi MC A4** dan diserahkan kepada Pengacara Majlis + Tab **Statistik Dashboard**, Tab **Senarai & Pembetulan Pendaftaran Peserta**, serta Tab **Progress & Keputusan Penjurian Rasmi 50/50**).
* **Urusetia Venue:** Hanya melihat **Pengurusan Venue Jagaannya** (pautan YouTube Live Unlisted, aturcara semasa, senarai & gambar pembentang, pengesahan kehadiran finalis, dan log kehadiran pengunjung).
* **Unit Publisiti:** Hanya melihat **Pengurusan News Harian (Mini CMS — Terbit, Edit, Togol LED & Padam Berita)**.
* **Super Admin (Akses Penuh Semua Modul):** Pusat kawalan penuh termasuk Lantikan Panel Juri Mengikut Venue & Pusingan, Daftar Ketua Urusetia / Urusetia Venue / Unit Publisiti, CRUD Venue & Kategori, Operasi Semua Venue (`V1–V6`), Statistik & Pembetulan Pendaftaran, Pengesahan Keputusan & Cetakan MC, News & Publisiti, Pengurusan **Direktori Pegawai Bertanggungjawab (`Config_Pegawai`)**, Identiti Edisi & Audit Log, serta **Mod LED Dewan Besar**.
  1. **Lantikan Panel Juri Mengikut Venue & Pusingan (`AWAL` & `AKHIR`):** Melantik panel khusus bagi setiap venue untuk **Pusingan Awal** mahupun **Pusingan Akhir (Finalis)** — contohnya **3 juri per venue** (**Ketua Juri**, **Juri 2**, **Juri 3**) dengan butang **`+ Tambah Juri Seterusnya`** (Juri 4, 5, ... tanpa had), serta mendaftar **Urusetia Venue** dan **Unit Publisiti** (`Users_Roles` & `Agihan_Juri`). Sebaik finalis mendaftar kehadiran hari kejadian di venue tersebut, namanya terus muncul pada senarai Urusetia Venue **dan** di skrin Juri Pusingan Akhir venue tersebut untuk terus diklik dan dinilai.
  2. **Pengurusan Venue & Kategori Dinamik ($N$ Kategori) serta Operasi Langsung (`V1–V6`):** Tambah/ubah/padam venue, pautan YouTube Live Unlisted, kod finalis hari kejadian, kategori, dan kuota *Top-K*.
  3. **Konfigurasi Direktori Pegawai Bertanggungjawab (`Config_Pegawai`), Identiti Edisi Multi-Tahun & Audit Log Sistem.**
  4. **Rantaian Pengesahan Keputusan Rasmi (`Keputusan_Rasmi`):** Panel Juri lengkapkan markah 50/50 → **Balloon Notification Ketua Juri** (semak keputusan penuh & sahkan secara digital) → **Balloon Notification Ketua Urusetia** (pratonton & cetak **Skrip Rasmi MC A4** dengan susunan pentas *Ketiga → Naib Johan → Johan* & ruang tandatangan terima MC).

---

## 8. Reka Bentuk UI/UX & Panduan Integrasi Google Sites

### 8.1 Identiti Visual & Sistem Reka Bentuk (*Perak Academic Heritage*)

Sistem ini menampilkan gaya **Profesional Pendidikan** yang berwibawa, bersih, dan moden dengan mengangkat dua identiti rasmi Negeri Perak Darul Ridzuan secara halus serta kontemporari:

#### A. Palet Warna Inspirasi Bendera Negeri Perak (**Putih · Kuning · Hitam**)
| Peranan Warna | Nama Token | Kod Hex | Kegunaan Dalam Antaramuka |
| :--- | :--- | :--- | :--- |
| **Putih** *(Kemuliaan & Kejelasan Akademik)* | `--perak-white` | `#FFFFFF` | Kad kandungan, borang, latar utama bersih |
| **Putih Gading** *(Kertas Akademik)* | `--perak-ivory` | `#F8F7F4` | Latar halaman Portal Awam & Repositari (elak silau) |
| **Kuning Diraja Perak** *(Aksen Utama)* | `--perak-gold` | `#FACC15` / `#EAB308` | Sorotan utama di atas latar hitam, jalur bendera, lencana aktif & LED |
| **Emas Terbakar** *(Kontras Teks/Ikon)* | `--perak-gold-deep` | `#A16207` / `#CA8A04` | Teks aksen, pautan & ikon di atas latar putih (patuh kontras WCAG AA) |
| **Krim Emas Lembut** *(Sorotan Halus)* | `--perak-gold-soft` | `#FEFCE8` | Latar kad terpilih, amaran lembut, dan kotak info penting |
| **Hitam Diraja / Obsidian** *(Wibawa)* | `--perak-black` | `#111318` | Bar navigasi, *header* rasmi, teks tajuk utama & butang CTA utama |
| **Hitam LED** *(Mod Gelap Dewan Besar)* | `--perak-led-bg` | `#090B10` | Latar skrin LED Dewan Besar & permukaan kad gelap (`#131722`) |
| **Status Semantik** *(Terkawal)* | `--status-*` | `#DC2626` (LIVE) · `#D97706` (Q&A) · `#059669` (SELESAI) · `#64748B` (REHAT) | Badge status masa nyata tanpa mengganggu identiti Putih–Kuning–Hitam |

> **Tandatangan Visual Jalur Perak:** Setiap *header* halaman, kad *Spotlight* Dewan Besar, dan e-mel rasmi dihiasi jalur nipis melintang **3 warna Bendera Negeri Perak (`Putih · Kuning · Hitam`, ketebalan `4px`)** sebagai identiti visual seragam yang segera dikenali.

#### B. Pengolahan Motif Bunga Kalumpang Negeri Perak (*Sterculia foetida*)
Mengambil inspirasi daripada **warisan seni ukiran pintu Balairung Seri Istana Iskandariah (Kuala Kangsar)** dan **Batik Perak**, motif **Bunga Kalumpang** (kelopak 5 bentuk bintang simetri dengan kuntum tengah serta variasi daun jejari) dibina sebagai **SVG vektor ringan (*inline SVG / CSS background*)** supaya halaman tetap pantas dimuatkan:
1. ***Watermark* Motif Tabur Halus (`opacity: 4%–7%`):** Digunakan pada latar *hero banner* gelap (`#111318`) dan latar **Mod LED Dewan Besar** dalam rona emas lembut (`#FACC15`), serta versi kelabu-gading lembut (`opacity: 3%`) pada latar kertas Portal Awam — memberi tekstur warisan eksklusif tanpa mengganggu keterbacaan teks.
2. **Ornamen Pemisah Seksyen (*Section Divider*):** Garisan emas halus dengan kuntum mini Bunga Kalumpang di bahagian tengah bagi memisahkan seksyen utama portal dan kad pembentangan Dewan Besar.
3. **Lencana Rasmi (*Badge*) & Penanda Finalis:** Ikon kuntum Bunga Kalumpang emas digunakan sebagai tanda penghormatan bagi **Dewan Besar (Venue 6 - Inovasi)**, **Finalis Pusingan Akhir**, dan pengumuman rasmi.
4. **Hiasan Bucu (*Corner Filigree*) Minimalis:** Ukiran garis halus Bunga Kalumpang pada bucu kad *Spotlight* LED Dewan Besar dan templat e-mel pengesahan pendaftaran (bersama QR Code).

#### C. Tipografi & Teknologi Antaramuka
* **Fon Rasmi (Google Fonts):**
  * **Tajuk & Antaramuka:** `Plus Jakarta Sans` (tegas, bersih, moden pendidikan).
  * **Teks Badan & Borang:** `Inter` (keterbacaan tinggi untuk abstrak, rubrik & berita panjang).
  * **Kod, Masa & Markah:** `JetBrains Mono` (ID peserta `KOL27-KT-001`, skor purata `88.75`, jam digital LED).
* **Teknologi:** HTML5 + Tailwind CSS (CDN) + Ikon Lucide + Pemboleh Ubah CSS (`--brand-primary`, `--brand-accent`, `--brand-bg`) yang dibaca secara dinamik daripada `Edisi_Tahunan`.

#### D. 4 Profil Pengalaman Pengguna
1. **Portal Awam (Putih Gading + Header Hitam Diraja + Aksen Emas):** Bersih, akademik, navigasi ringkas, kad berbucu lembut dengan sempadan nipis `#E5E3DC`, responsif telefon-dahulu (*mobile-first*).
2. **Portal Juri & Urusetia Venue (Sentuh-Dahulu / *Touch-First*):** Latar putih bersih berkontras tinggi, butang skala/slider besar (`min 44×44 px`) dengan sorotan emas & hitam apabila dipilih, bar kemajuan jelas, pengesahan modal dua langkah sebelum kunci markah.
3. **Panel Admin & Publisiti (Papan Pemuka Eksekutif Desktop):** Bar sisi gelap `#111318` dengan aksen aktif Kuning Diraja Perak, kad KPI masa nyata, jadual moderasi juri yang jelas dan mudah ditapis.
4. **Mod LED Dewan Besar (Obsidian Gelap + Putih Tulen + Emas Perak):** Latar `#090B10` bermotif *watermark* Bunga Kalumpang halus, bingkai *Spotlight* **Venue 6 (Dewan Besar - Inovasi)** beraksen Kuning Diraja Perak `#FACC15`, teks tajuk Putih Tulen bersaiz besar (`clamp()`), jalur *News Ticker* di bahagian bawah beridentiti jalur bendera Perak, dan QR Code kontras tinggi.

### 8.2 Peta Integrasi Google Sites vs GAS Web App
| Halaman di Google Sites | Kaedah Integrasi Disyorkan | Sebab Teknikal |
| :--- | :--- | :--- |
| **Utama (Home)** | Kandungan statik Google Sites + *Embed* widget ringkas **News Terkini (3 kad)** & **Ringkasan Status Live** | Laju dimuatkan, mudah diedit AJK tanpa kod |
| **Pendaftaran Peserta** | Butang CTA besar → buka **Tab Penuh GAS (`?page=daftar`)** *(atau embed penuh)* | Pengalaman muat naik fail & skrin telefon jauh lebih licin tanpa *double scrollbar* |
| **Live Kolokium (Multi-View)** | Butang / Pautan terus → **Tab Penuh GAS (`?page=live`)** | Grid 6 video perlukan lebar skrin penuh & kebenaran audio/fullscreen YouTube |
| **Live Dashboard (Awam & LED)** | Pautan terus → **Tab Penuh GAS (`?page=dashboard`)** *(LED: `&mode=led&token=...`)* | Skrin LED perlukan 100% *viewport* tanpa bar navigasi Google Sites |
| **Repositari** | *Embed* dalam halaman Google Sites **atau** Tab Penuh (`?page=repositari`) | Jika pengguna perlu klik SSO muat turun `TERHAD_SSO`, tab penuh mengelakkan sekatan *iframe* |
| **News Harian** | *Embed* dalam halaman Google Sites (`?page=news&embed=1`) | Kemas sebagai suapan berita rasmi dalam portal |
| **ChatBot Kolokium** | *Embed* halaman khusus **Tanya Kami** (`?page=chatbot`) + widget terapung di semua skrin GAS | Google Sites tidak membenarkan skrip terapung global secara natif; halaman khusus + widget dalam modul GAS memberi liputan terbaik |
| **Log Masuk Staf / Juri / Admin** | Menu *"Log Masuk AJK / Juri"* di navbar Google Sites → **Tab Penuh GAS (`?page=login`)** | Wajib *top-level window* untuk aliran Google OAuth 2.0 Redirect |

---

## 9. Struktur Projek Kod Google Apps Script

Projek akan disusun secara modular di dalam folder kerja ini (serasi dengan **`clasp`** untuk penyelarasan terus dari VS Code ke Google Apps Script):

```text
gas-kolokium/
├── appsscript.json              # Manifest GAS (timezone Asia/Kuala_Lumpur, OAuth scopes)
├── src/
│   ├── server/
│   │   ├── Code.gs              # Router doGet(e), penghalaan ?page=..., pemuat templat HTML
│   │   ├── ConfigService.gs     # Pembaca MASTER & DB tahun aktif + CacheService
│   │   ├── AuthService.gs       # Google OAuth 2.0 Redirect Flow, sesi CacheService, RBAC, AuditLog
│   │   ├── RegistrationService.gs # Borang daftar, penjanaan ID, muat naik Drive, e-mel QR
│   │   ├── JudgingService.gs    # Rubrik dinamik, LockService markah, purata juri, Top-K & 50/50
│   │   ├── LiveService.gs       # Live Dashboard status, kawalan Urusetia Venue, Live Kolokium feed
│   │   ├── RepositoryService.gs # Carian lintas tahun, migrasi 1-klik, kawalan akses 3 peringkat
│   │   ├── NewsService.gs       # Mini CMS Publisiti, muat naik gambar, suapan News Ticker
│   │   ├── ChatbotService.gs    # Bacaan Kertas Konsep Doc, Gemini API, eskalasi Pegawai
│   │   └── AdminService.gs      # Cipta Edisi Baharu, moderasi juri, eksport keputusan CSV/PDF
│   └── client/
│       ├── Layout.html          # Rangka asas, Tailwind CSS, pemboleh ubah tema dinamik, Widget ChatBot
│       ├── PageDaftar.html      # UI Modul 1: Pendaftaran & Semak Status
│       ├── PageJuri.html        # UI Modul 2: Portal Pemarkahan Juri (Touch-First)
│       ├── PageLiveWall.html    # UI Modul 3: Live Kolokium (Multi-View Click-to-Unmute)
│       ├── PageDashboard.html   # UI Modul 4: Live Dashboard (Mod Awam + Mod LED Dark)
│       ├── PageVenueCtrl.html   # UI Kawalan Urusetia Venue (1-Klik di Telefon)
│       ├── PageRepositari.html  # UI Modul 5: Perpustakaan Repositari Lintas Tahun
│       ├── PageNews.html        # UI Modul 6: Paparan News Harian & Mini CMS Publisiti
│       ├── PageChatbot.html     # UI Modul 7: ChatBot Kolokium
│       └── PageAdmin.html       # UI Panel Super Admin (Config, Finalis, Moderasi, Edisi Baharu)
└── docs/
    └── SOP_HARI_KEJADIAN.md     # Panduan ringkas Urusetia Venue, Juri & Teknikal LED
```

---

## 10. Pengurusan Prestasi, Had Kuota GAS & Pelan Kontingensi (SOP)

### 10.1 Mitigasi Had Teknikal Google Apps Script
| Risiko / Had GAS | Strategi Mitigasi Dalam Rekabentuk |
| :--- | :--- |
| **Trafik serentak tinggi** (ratusan penonton buka Live Dashboard / News) | Semua panggilan bacaan awam disimpan dalam **`CacheService`** (TTL 15 saat untuk Live Dashboard, 60 saat untuk News/Repositari, 1 jam untuk Kertas Konsep). Google Sheets hanya dibaca apabila *cache* tamat tempoh atau dikemaskini. |
| **Penulisan serentak** (20 juri hantar markah / peserta daftar serentak) | Semua penulisan kritikal dibalut dengan **`LockService.getScriptLock().waitLock(15000)`** serta cubaan semula (*retry*) di sisi klien. |
| **Had saiz muat naik fail melalui `google.script.run`** | Tetapkan had 10 MB per fail PDF/slaid (disemak sebelum dihantar); foto berita publisiti dimampatkan secara automatik di pelayar (maks 1600px JPEG ~300 KB) sebelum dimuat naik. |
| **Had masa pelaksanaan GAS (6 minit/panggilan)** | Setiap operasi API direka siap dalam `< 3 saat`; operasi pukal (seperti arkib repositori 50 peserta) dijalankan secara berperingkat (*batching*). |
| **Had harian e-mel GAS (`MailApp`)** | Akaun Google Workspace: **1,500 e-mel/hari** (akaun Gmail percuma: 100/hari). **Sangat disyorkan** mendeploy akaun pemilik sistem menggunakan **akaun Google Workspace rasmi organisasi** bagi had kuota tertinggi. |
| **Kuota / Ralat Gemini API** | *Fallback* automatik memaparkan maklumat ringkas & senarai butang **WhatsApp/E-mel Pegawai** jika API tidak dapat dihubungi. |

### 10.2 SOP Ringkas Operasi Hari Kejadian (6 Venue + LED Dewan Besar)
1. **30 Minit Sebelum Mula (Urusetia Setiap Venue 1–6):**
   * Mulakan siaran **YouTube Live (*Unlisted*)** di PC venue (tetapan *Allow embedding = ON*, *Latency = Low*).
   * Tampal pautan YouTube Live (*Unlisted*) ke dalam **Panel Urusetia Venue**, semak **Aturcara Semasa**, **Senarai & Gambar Pembentang**, dan tukar status venue kepada `LIVE`.
2. **Semasa Pembentangan Berlangsung:**
   * Urusetia venue cuma tekan 1 butang (**`▶ Mula Bentang`** → **`💬 Q&A`** → **`✅ Selesai & Seterusnya`**) dan kemaskini item aturcara semasa.
   * Pengunjung awam yang mengklik venue di **Live Kolokium** akan melengkapkan **popup kehadiran ringkas** sebelum video fokus berbunyi dibuka.
   * Skrin **LED Dewan Besar** (`?page=dashboard&mode=led&token=...` dalam mod *Fullscreen F11*) akan memaparkan gambar pembentang, tajuk, nama peserta & status semua 6 venue secara automatik.
3. **Pelan Kontingensi (Pelan B):**
   * Jika strim YouTube di salah satu venue terganggu sementara, Urusetia boleh menampal pautan YouTube Live sandaran baharu dalam masa 5 saat dan status kad info tetap kelihatan.
   * Jika Wi-Fi dewan perlahan ketika juri mengisi markah, draf markah kekal selamat dalam *browser `localStorage`* juri sehingga sambungan pulih untuk dihantar.

---

## 11. Pelan Pelaksanaan Berperingkat (Fasa 1)

| Peringkat | Fokus Pembangunan | Hasil Serahan (*Deliverable*) |
| :---: | :--- | :--- |
| **Peringkat 1** | **Asas Infrastruktur, Skema Sheets & SSO** | Skrip penjana automatik `MASTER_KOLOKIUM`, `DB_KOLOKIUM_2027`, & folder Drive; Aliran SSO Google OAuth 2.0 + RBAC + `Layout.html` tema dinamik. |
| **Peringkat 2** | **Modul 1 (Pendaftaran) & Panel Admin Asas** | Borang pendaftaran dinamik mengikut $N$ kategori, muat naik Drive, auto ID/QR & e-mel, serta pengurusan peserta/agihan venue oleh Admin. |
| **Peringkat 3** | **Modul 2 (Enjin Penjurian Awal & Akhir 50/50)** | Portal Juri *touch-first* dengan rubrik dinamik, *auto-save* draf, kunci markah, papan moderasi Admin, penapisan *Top-K* ke Venue Akhir & pengiraan muktamad 50/50. |
| **Peringkat 4** | **Modul 3 (Live Kolokium) & Modul 4 (Live Dashboard LED)** | Video Grid serentak (*click-to-unmute*), Live Dashboard Awam, Mod LED Dewan Besar (Dark + *News Ticker* + QR), dan Panel Kawalan 1-klik Urusetia Venue. |
| **Peringkat 5** | **Modul 5 (Repositari), Modul 6 (News Harian) & Modul 7 (ChatBot)** | Perpustakaan Repositari 3 tahap akses + arkib 1-klik, Mini CMS Publisiti, dan ChatBot Gemini API (Kertas Konsep + eskalasi WhatsApp/E-mel). |
| **Peringkat 6** | **Integrasi Google Sites, Ujian Beban & Simulasi Penuh (UAT)** | Pemasangan ke Google Sites rasmi, simulasi serentak 6 venue + penjurian + skrin LED, serta penyerahan SOP Urusetia/Juri. |

---

*Dokumen ini menjadi rujukan utama (Single Source of Truth) bagi pembangunan Fasa 1 Sistem Pengurusan Program Berpusat (Kolokium).*

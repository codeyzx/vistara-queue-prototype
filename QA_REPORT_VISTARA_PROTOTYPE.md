# QA Report Prototype Vistara Photobooth

## 1. Ringkasan Eksekutif

- Status akhir: PARTIAL
- Jumlah requirement diuji: 26 area
- Jumlah PASS: 20
- Jumlah PARTIAL: 5
- Jumlah FAIL: 1
- Jumlah bug: 7
- Kesimpulan singkat: Prototype dapat dijalankan, route wajib tersedia, flow pelanggan dan staf utama berjalan, estimasi berubah setelah aksi staf dan settings. Namun ada gap penting: beberapa halaman internal dapat dibuka tanpa login, sistem mengizinkan lebih dari satu pelanggan masuk status Dalam Sesi, tombol Simulasikan Delay tidak memengaruhi estimasi, dan script lint tidak kompatibel dengan Next.js 16.

## 2. Lingkup Pengujian

Pengujian mencakup build/runtime, route wajib, flow registrasi pelanggan, halaman status antrean, login staf, dashboard staf, aksi staf, logic estimasi, simulasi notifikasi, dashboard manajemen, settings, privacy, UI/UX responsive, dan code quality Next.js/React.

## 3. Environment Pengujian

- OS: Windows
- Browser: Chromium headless via Playwright fallback
- Node version: v22.19.0
- Package manager: npm 10.9.3
- Command install: `npm install`
- Command run: `npm run dev`
- Command build: `npm run build`
- URL lokal: `http://localhost:3000`
- Tanggal pengujian: 2026-06-12
- Catatan tool: `agent-browser` tidak tersedia di PATH, sehingga pengujian browser dilakukan dengan Playwright CLI/package sementara di folder temp.

## 4. Route yang Diperiksa

| Route | Status | Catatan |
|---|---|---|
| `/` | PASS | Redirect/render ke pendaftaran pelanggan. |
| `/queue/register` | PASS | Form pelanggan tersedia dan submit berhasil. |
| `/queue/status/:queueId` | PASS | Status A-003 dan A-009 tampil dengan nomor, estimasi, countdown, instruksi. |
| `/staff/login` | PASS | Login dummy benar berhasil, login salah tampil error. |
| `/staff/dashboard` | PASS | Route terlindungi saat belum login. Dashboard lengkap setelah login. |
| `/staff/register` | PARTIAL | Form manual tersedia, tetapi route dapat dibuka tanpa login. |
| `/management/dashboard` | PARTIAL | Statistik dan tabel lengkap, tetapi route dapat dibuka tanpa login. |
| `/admin/settings` | PARTIAL | Settings bekerja, tetapi route dapat dibuka tanpa login. |

## 5. Requirement Coverage Matrix

| ID/Area Requirement | Deskripsi | Status | Evidence | Catatan |
|---|---|---|---|---|
| A. Build/runtime | Install, build, run lokal | PARTIAL | `npm install` PASS, `npm run build` PASS, dev server HTTP 200 | `npm audit` menemukan 2 moderate vulnerabilities. `npm run lint` FAIL. |
| README | Cara run, route, fitur, akun dummy, batasan | PASS | README tersedia | Menjelaskan localStorage dan login dummy. |
| FR-01 | Pelanggan daftar antrean | PASS | QA Pelanggan submit berhasil | Redirect ke `/queue/status/a-009`. |
| FR-02 | Nomor antrean unik | PASS | A-009 dibuat setelah A-001 sampai A-008 | Nomor historis A-901 tidak mengganggu sequence. |
| FR-03 | Estimasi tampil | PASS | A-003 12 menit, A-008 42 menit awal | Rumus berbasis active index x durasi. |
| FR-04 | Estimasi update setelah status berubah | PASS | A-008 42 -> 36 -> 30 menit setelah finish/skip | Recalculate berjalan. |
| FR-05 | Countdown tampil dan berjalan | PASS | A-009 menampilkan `47:59`, mobile A-008 `23:59` | Timer update per detik. |
| FR-06 | Notifikasi pertama 5 menit | PARTIAL | Logic UI memakai threshold settings | Tidak diuji menunggu real-time penuh; diverifikasi dari source dan conditional UI. |
| FR-07 | Notifikasi kedua 1-2 menit | PARTIAL | Logic UI memakai threshold settings | Tidak diuji menunggu real-time penuh; diverifikasi dari source dan conditional UI. |
| FR-08 | Dashboard staf | PASS | Summary, current session, queue table, activity log tampil | Data kontak tampil di dashboard staf. |
| FR-09 | Dashboard berubah setelah aksi | PASS | Status dan summary berubah setelah aksi | Activity log bertambah. |
| FR-10 | Status sah | PASS | Menunggu, Dipanggil, Dalam Sesi, Selesai, Tidak Datang, Dibatalkan tersedia | `Dipindahkan ke Belakang` tidak tampil sebagai status sementara, tetapi catatan/movedCount ada. |
| FR-11 | Panggil pelanggan | PASS | A-003 berubah Menunggu -> Dipanggil | Log bertambah. |
| FR-12 | Skip pelanggan | PASS | A-002 berubah Dipanggil -> Tidak Datang | Confirmation dialog muncul. |
| FR-13 | Cancel/terminate | PASS | A-004 Cancel -> Dibatalkan, A-002 Terminate -> Dibatalkan | Confirmation dialog muncul. |
| FR-14 | Pindah ke belakang | PASS | A-006 pindah ke baris akhir antrean aktif | Status kembali Menunggu dengan catatan movedCount. |
| FR-15 | Ubah pembayaran | PASS | A-005 Sudah Bayar -> Belum Bayar | Log/toast muncul. |
| FR-16 | Timestamp dan final status | PARTIAL | calledAt, startedAt, endedAt, finalStatus ada | Multiple Dalam Sesi bisa terjadi, membuat current session ambigu. |
| FR-17 | Statistik manajemen | PASS | Total, selesai, no show, cancel, terlambat, rata-rata tampil | Data mengikuti state. |
| FR-18 | Efektivitas notifikasi | PASS | Metric dummy `Efektivitas notifikasi` tampil | Sesuai scope simulasi. |
| FR-19 | Staf daftar manual | PASS | Form `/staff/register` tersedia | Route belum diproteksi login. |
| Settings | Durasi, notifikasi, toleransi, threshold dapat diubah | PASS | Durasi 6 -> 8, threshold panjang 7 -> 3 | Dashboard menampilkan Durasi sesi 8 menit dan Antrean panjang. |
| Settings impact | Perubahan settings memengaruhi estimasi | PASS | A-008 berubah 30 -> 24 menit pada state aktif saat durasi 8 | Recalculate terjadi. |
| Security/privacy | Kontak pelanggan lain tidak tampil di halaman status pelanggan | PASS | Status A-009 tidak memuat kontak pelanggan lain | Public customer page aman. |
| Security/internal | Halaman internal butuh pembatas | PARTIAL | Staff dashboard protected | Staff register, management, settings belum protected. |
| UI/UX responsive | Desktop dan mobile tidak pecah | PASS | Mobile 390px scrollWidth 390 | Customer status mobile nyaman; dashboard pakai card mobile. |
| Code quality | Struktur dan logic | PARTIAL | `lib/queue.ts`, `lib/use-queue-store.ts`, komponen terpisah | Ada issue lint script, localStorage hydration edge, delay tidak memengaruhi estimasi. |

## 6. Hasil Pengujian Flow

### 6.1 Customer Registration

Langkah: buka `/queue/register`, isi nama `QA Pelanggan`, jenis kontak Instagram, kontak `@qa_test`, submit.

Expected result: pelanggan masuk antrean, nomor unik dibuat, redirect ke status.

Actual result: PASS. Redirect ke `http://localhost:3000/queue/status/a-009`, status Menunggu, pembayaran Belum Bayar, countdown dan estimasi tampil. Field wajib nama/kontak divalidasi dengan pesan "Nama dan kontak wajib diisi."

Catatan: Form pelanggan sengaja tidak memberi pilihan pembayaran dan otomatis Belum Bayar. Ini lebih aman dari sisi operasional, tetapi berbeda dari BR-03 yang menyebut status pembayaran dicatat saat pendaftaran.

### 6.2 Customer Queue Status

Expected result: nomor besar, status, estimasi, countdown, jumlah pelanggan di depan, pembayaran, instruksi, notifikasi simulasi, dan tidak ada kontak pelanggan lain.

Actual result: PASS. A-009 menampilkan nomor besar, 48 menit lagi, 8 pelanggan di depan, instruksi kumpulkan teman, status pembayaran, dan kartu privasi. Kontak pelanggan lain tidak tampil.

Mobile: PASS. Pada viewport 390x844, `documentElement.scrollWidth` = 390, tidak ada horizontal overflow.

### 6.3 Staff Login

Expected result: akun benar masuk dashboard, akun salah error, dashboard tidak terbuka tanpa login.

Actual result: PASS untuk `/staff/dashboard`. Akun salah menampilkan "Email atau password tidak sesuai." Akun benar redirect ke dashboard. `/staff/dashboard` tanpa login menampilkan "Perlu login staf."

Catatan: `/staff/register`, `/management/dashboard`, dan `/admin/settings` tetap bisa dibuka tanpa login.

### 6.4 Staff Dashboard

Expected result: summary cards, current session, daftar antrean, kontak, pembayaran, status, estimasi, waktu daftar, aksi, activity log, indikator antrean.

Actual result: PASS. Semua elemen utama tampil. Summary awal setelah registrasi QA: total 13, aktif 9, dipanggil 1, dalam sesi 1, selesai 2, tidak datang 1, dibatalkan 1, rata-rata 6m. Indikator awal: Antrean panjang.

### 6.5 Staff Actions

| Aksi | Evidence | Status |
|---|---|---|
| Panggil | A-003 Menunggu -> Dipanggil | PASS |
| Mulai Sesi | A-003 Dipanggil -> Dalam Sesi | PASS |
| Selesai | A-001 Dalam Sesi -> Selesai | PASS |
| Skip | A-002 Dipanggil -> Tidak Datang, confirm muncul | PASS |
| Cancel | A-004 Menunggu -> Dibatalkan, confirm muncul | PASS |
| Terminate | A-002 Dipanggil -> Dibatalkan setelah reset, confirm muncul | PASS |
| Pindah ke Belakang | A-006 pindah ke urutan akhir aktif, status Menunggu | PASS |
| Ubah Pembayaran | A-005 Sudah Bayar -> Belum Bayar | PASS |

Catatan penting: sistem mengizinkan A-003 masuk Dalam Sesi saat A-001 masih Dalam Sesi. Ini membuat lebih dari satu current session secara data, sementara panel hanya menampilkan pelanggan pertama yang ditemukan.

### 6.6 Queue Estimation

| Skenario | Sebelum | Sesudah | Status |
|---|---:|---:|---|
| Estimasi awal 8+ pelanggan aktif | A-008 = 42 menit | - | PASS |
| Setelah satu pelanggan selesai | A-008 = 42 menit | 36 menit | PASS |
| Setelah satu pelanggan di-skip | A-008 = 36 menit | 30 menit | PASS |
| Setelah durasi sesi diubah 6 -> 8 | A-008 = 30 menit | 24 menit pada state aktif tersisa | PASS |
| Setelah terminate pada fresh reset | A-008 = 42 menit awal implisit | 36 menit | PASS |

Catatan: Perubahan 30 -> 24 setelah durasi 8 terjadi karena jumlah pelanggan aktif di depan A-008 sudah berkurang menjadi 3. Rumus tetap konsisten: 3 x 8 = 24.

### 6.7 Notification Simulation

Actual result: PARTIAL. Halaman status punya conditional notification text dan toast untuk threshold pertama, threshold kedua, dan status Dipanggil. Notifikasi saat dipanggil tersedia saat status `called`. Namun test tidak menunggu countdown real-time sampai threshold; evidence utama dari source dan kondisi UI.

Catatan: Jika demo mempercepat waktu, README/UI belum menjelaskan mekanisme percepatan. Saat estimasi awal jauh, toast 5 menit/2 menit tidak langsung terlihat.

### 6.8 Management Dashboard

Expected result: statistik, visual summary, tabel riwayat, export dummy.

Actual result: PASS. Dashboard menampilkan total pelanggan, selesai, tidak datang, dibatalkan, terlambat, rata-rata sesi, rata-rata tunggu, efektivitas notifikasi, bar visual, tabel riwayat dengan 13 kolom wajib, dan tombol Export Dummy.

Catatan: Route tidak diproteksi login.

### 6.9 Settings Page

Expected result: ubah durasi, notifikasi, toleransi, threshold; estimasi dan indikator berubah.

Actual result: PASS. Durasi sesi 6 -> 8 tersimpan, dashboard menampilkan "Durasi sesi 8 menit", threshold antrean panjang 3 membuat indikator "Antrean panjang", dan estimasi dihitung ulang.

Catatan: Route tidak diproteksi login.

### 6.10 Security and Privacy

Customer public page: PASS. Tidak ada kontak pelanggan lain atau aksi modifikasi antrean.

Internal separation: PARTIAL. Staff dashboard punya login dummy. Namun staff register, management dashboard, dan admin settings tidak dicek login, sehingga data kontak dan kontrol settings dapat diakses lewat URL langsung.

## 7. Daftar Bug

| Bug ID | Judul | Severity | Steps to Reproduce | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| BUG-001 | Internal routes selain staff dashboard tidak diproteksi login | Medium | Clear localStorage, buka `/staff/register`, `/management/dashboard`, `/admin/settings` | Internal pages meminta login atau minimal gate dummy | Halaman terbuka langsung; management menampilkan kontak pelanggan | Open |
| BUG-002 | Sistem mengizinkan lebih dari satu pelanggan Dalam Sesi | Medium | Login, tanpa menyelesaikan A-001, klik Mulai Sesi pada A-002/A-003 yang Dipanggil | Hanya satu sesi aktif atau ada warning/block | Beberapa entry dapat berstatus Dalam Sesi; current session panel ambigu | Open |
| BUG-003 | Simulasikan Delay hanya menambah catatan, tidak mengubah estimasi | Medium | Login, klik Simulasikan Delay pada current session | Durasi aktif menjadi 12 menit atau estimasi pelanggan lain berubah | Hanya `staffNotes` berubah, estimasi tidak berubah | Open |
| BUG-004 | `npm run lint` gagal pada Next.js 16 | Low | Jalankan `npm run lint` | Lint berjalan atau script dihapus/diganti | Error: `Invalid project directory provided ... prototype\lint` | Open |
| BUG-005 | `npm audit` menemukan 2 moderate vulnerabilities dari Next/PostCSS | Low | Jalankan `npm audit --audit-level=moderate` | Tidak ada vulnerability known pada dependency | PostCSS advisory via dependency Next; fix yang disarankan breaking | Open |
| BUG-006 | Submit terlalu cepat sebelum hydration dapat overwrite state dummy | Medium | Buka register dan submit sebelum `useQueueStore` hydrate dari localStorage | Submit menunggu state hydrated atau memakai latest stored state | Initial EMPTY_STATE bisa menjadi basis commit | Open |
| BUG-007 | Status `Dipindahkan ke Belakang` tidak pernah tampil sebagai status UI | Low | Klik Pindah ke Belakang pada pelanggan | Status sementara tampil atau log/status jelas sesuai requirement | Status langsung Menunggu; hanya order/movedCount/staffNotes berubah | Open |

## 8. Requirement Gap

| Gap ID | Requirement yang Belum Terpenuhi | Dampak | Rekomendasi Perbaikan |
|---|---|---|---|
| GAP-001 | Proteksi dummy belum konsisten untuk semua halaman internal | Data kontak dan settings bisa diakses tanpa login | Terapkan guard `vistara-staff-auth` untuk `/staff/register`, `/management/dashboard`, `/admin/settings`, atau jelaskan bahwa management/settings public hanya demo. |
| GAP-002 | Delay session optional disediakan, tetapi tidak memengaruhi estimasi | Demo dynamic delay tidak valid | Jika tombol tetap ada, ubah durasi sesi aktif menjadi 12 menit dan recalculate estimates. |
| GAP-003 | Tidak ada guard single active session | Operasional satu booth bisa tidak realistis | Disable Mulai Sesi jika ada entry lain Dalam Sesi, atau tampilkan confirm khusus. |
| GAP-004 | Notifikasi simulasi tidak mudah dipicu dalam demo awal | Reviewer sulit melihat toast 5 menit/2 menit tanpa manipulasi waktu | Tambahkan mode demo percepat countdown atau tombol "Simulasikan notifikasi" yang jelas diberi label demo. |
| GAP-005 | Lint script tidak valid untuk stack saat ini | Quality check project gagal | Ganti script lint dengan ESLint CLI config modern atau hapus script sampai config tersedia. |

## 9. UI/UX Notes

Customer view mobile kuat: nomor antrean dan countdown dominan, instruksi jelas, dan tidak menampilkan data internal. Palette mint/steel/coral konsisten dengan status. Dashboard staf padat tapi masih bisa discan; action button eksplisit, confirmation dialog muncul untuk aksi berisiko. Management dashboard cukup jelas dengan metric cards dan bar sederhana.

Perbaikan UX prioritas: buat notifikasi demo lebih mudah dipicu, beri feedback yang lebih eksplisit saat Pindah ke Belakang, dan gate halaman internal agar mental model "publik vs staf/manajemen" tidak bocor.

## 10. Code Quality Notes

Struktur cukup rapi: route App Router mengikuti konvensi Next.js, queue logic dipisah di `lib/queue.ts`, state localStorage di `lib/use-queue-store.ts`, dan UI primitive di `components/ui.tsx`. TypeScript strict aktif dan build sukses.

Catatan maintainability: `useQueueStore` belum memakai `hydrated` untuk memblokir commit awal; action transition belum punya invariant single session; `delay` action tidak memengaruhi model estimasi; script `next lint` tidak cocok untuk Next.js 16; tidak ada `next/font` sehingga font masih fallback system/manual CSS, meski ini bukan blocker prototype.

## 11. Rekomendasi Prioritas Perbaikan

1. Critical fixes: Tidak ada bug critical yang menghambat run/build atau core demo.
2. High priority fixes: Proteksi dummy semua route internal yang menampilkan kontak atau mengubah settings.
3. High priority fixes: Tambah guard agar hanya satu pelanggan dapat berstatus Dalam Sesi.
4. Medium improvements: Buat Simulasikan Delay benar-benar mengubah estimasi.
5. Medium improvements: Tambah mode demo notifikasi agar toast 5 menit dan 2 menit bisa terlihat cepat.
6. Medium improvements: Gunakan `hydrated` untuk mencegah submit/commit sebelum localStorage selesai dibaca.
7. Low priority polish: Perbaiki script lint dan pantau advisory dependency.

## 12. Kesimpulan

Prototype layak untuk demo terbatas jika narasi demo mengikuti happy path dan staf menyelesaikan sesi aktif sebelum mulai sesi berikutnya. Untuk demo requirement yang lebih ketat, status akhir masih PARTIAL karena ada gap keamanan internal, invariant antrean, dan simulasi delay/notifikasi yang perlu diperjelas.


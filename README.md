# Vistara Queue Prototype

Prototype website Sistem Estimasi Antrean Vistara Photobooth berbasis Next.js, React, TypeScript, dan CSS modern. Prototype ini memakai localStorage, bukan backend production.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Route

- `/` redirect ke pendaftaran pelanggan.
- `/queue/register` form pendaftaran antrean pelanggan.
- `/queue/status/[queueId]` halaman status antrean pelanggan.
- `/staff/login` login dummy staf.
- `/staff/dashboard` dashboard operasional staf.
- `/staff/register` form staf untuk daftar manual.
- `/management/dashboard` dashboard statistik manajemen.
- `/admin/settings` konfigurasi parameter antrean.

## Akun Dummy Staf

- Email: `staff@vistara.local`
- Password: `password`

## Fitur

- Pendaftaran antrean pelanggan dengan nama dan kontak. Status pembayaran pelanggan otomatis `Belum Bayar` sampai diverifikasi staf.
- Nomor antrean unik otomatis.
- Halaman status pelanggan dengan nomor besar, status, estimasi, countdown, pelanggan di depan, instruksi, dan simulasi notifikasi.
- Dashboard staf dengan summary, current session, daftar antrean, kontak pelanggan, status pembayaran, estimasi, dan activity log.
- Aksi staf: Panggil, Mulai Sesi, Selesai, Skip, Cancel, Terminate, Pindah ke Belakang, dan Ubah Pembayaran.
- Form daftar manual staf tetap bisa memilih `Sudah Bayar` atau `Belum Bayar`.
- Estimasi dihitung ulang setelah perubahan status atau settings.
- Dashboard manajemen dengan statistik, visual bar sederhana, tabel riwayat, efektivitas notifikasi dummy, dan export dummy.
- Settings untuk durasi sesi, waktu notifikasi, toleransi terlambat, dan threshold antrean.

## Batasan Prototype

- Tidak ada integrasi WhatsApp, Instagram, payment gateway, atau database production.
- Login staf hanya simulasi localStorage.
- Data tersimpan di browser melalui localStorage.
- Export laporan masih dummy.
- Notifikasi berupa toast/card simulasi di halaman status pelanggan.

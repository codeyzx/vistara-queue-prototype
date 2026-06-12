# Context Prototype Website
## Sistem Estimasi Antrean Vistara Photobooth

Dokumen ini adalah konteks kerja untuk AI developer yang akan membangun prototype website sistem estimasi antrean Vistara Photobooth. Fokus prototype adalah memvalidasi kebutuhan sistem berdasarkan artefak requirement engineering dan hasil interview, bukan membangun sistem production-ready.

---

## 1. Ringkasan Sistem

Vistara Photobooth membutuhkan sistem estimasi antrean untuk membantu pelanggan mengetahui nomor antrean, estimasi waktu giliran, countdown, dan notifikasi sebelum sesi dimulai. Sistem juga harus membantu staf operasional dalam memantau antrean, memanggil pelanggan, mengubah status pelanggan, menangani pelanggan terlambat atau tidak datang, membatalkan antrean, memindahkan pelanggan ke antrean belakang, serta mencatat data antrean untuk evaluasi manajemen.

Masalah utama yang ingin diselesaikan:

1. Pelanggan tidak tahu kapan giliran mereka dimulai.
2. Pelanggan sering bertanya kepada staf mengenai giliran.
3. Pelanggan menumpuk di area photobooth karena tidak memiliki estimasi waktu.
4. Staf masih mencatat dan memanggil pelanggan secara manual melalui kertas, WhatsApp, atau DM Instagram.
5. Pelanggan sering datang berkelompok sehingga membutuhkan waktu untuk mengumpulkan teman sebelum sesi.
6. Penanganan pelanggan terlambat atau tidak datang belum terstandar.
7. Manajemen belum memiliki data antrean yang terstruktur untuk evaluasi operasional.

Prototype yang dibuat harus berbentuk website responsive yang dapat dijalankan di browser. Prototype tidak wajib terhubung dengan WhatsApp, Instagram, payment gateway, atau backend production. Namun, prototype harus dapat mensimulasikan perilaku utama sistem antrean.

---

## 2. Tujuan Prototype

Prototype bertujuan untuk memvalidasi hal-hal berikut:

1. Pelanggan dapat mendaftar antrean dengan mudah melalui form digital.
2. Pelanggan mendapatkan nomor antrean setelah pendaftaran berhasil.
3. Pelanggan dapat melihat estimasi waktu giliran.
4. Pelanggan dapat melihat countdown menuju giliran.
5. Pelanggan mendapatkan simulasi notifikasi sebelum giliran dimulai.
6. Staf dapat melihat dashboard antrean secara real-time atau semi-real-time.
7. Staf dapat melakukan aksi operasional antrean dengan cepat.
8. Setiap perubahan status antrean memperbarui estimasi pelanggan lain.
9. Sistem dapat menangani skenario pelanggan tidak datang, cancel, terminate, dan pindah ke belakang antrean.
10. Manajemen dapat melihat statistik dasar antrean per event.

Prototype harus menunjukkan alur dan perilaku sistem, bukan hanya tampilan statis.

---

## 3. Scope Prototype

### 3.1 In Scope

Prototype harus mencakup:

1. Halaman pendaftaran antrean pelanggan.
2. Halaman tiket/status antrean pelanggan.
3. Simulasi countdown dan estimasi waktu.
4. Simulasi notifikasi 5 menit sebelum giliran.
5. Simulasi notifikasi 1 sampai 2 menit sebelum giliran.
6. Dashboard staf untuk monitoring antrean.
7. Aksi staf:
   - Panggil pelanggan.
   - Mulai sesi.
   - Selesai sesi.
   - Skip pelanggan.
   - Cancel atau terminate antrean.
   - Pindah pelanggan ke belakang antrean.
   - Ubah status pembayaran.
8. Dashboard manajemen sederhana untuk statistik antrean.
9. Halaman konfigurasi sederhana untuk parameter operasional.
10. Data dummy agar prototype bisa langsung dicoba.

### 3.2 Out of Scope

Prototype tidak wajib mencakup:

1. Integrasi WhatsApp asli.
2. Integrasi DM Instagram asli.
3. Payment gateway.
4. Autentikasi production-grade.
5. Database production.
6. Deployment cloud.
7. Export laporan final yang kompleks.
8. Multi-event management yang lengkap.
9. Sistem role permission kompleks.
10. Offline mode penuh.

Jika fitur out of scope ingin ditampilkan, cukup buat simulasi UI atau dummy action.

---

## 4. Target Pengguna

Prototype memiliki tiga kelompok pengguna utama.

### 4.1 Pelanggan

Pelanggan adalah pengguna layanan photobooth yang mendaftar dan menunggu giliran. Mereka membutuhkan informasi yang jelas agar tidak harus terus berada di area photobooth.

Kebutuhan utama pelanggan:

1. Melakukan pendaftaran antrean.
2. Melihat nomor antrean.
3. Melihat estimasi waktu giliran.
4. Melihat countdown.
5. Menerima notifikasi sebelum sesi.
6. Mengetahui kapan harus kembali ke area photobooth.
7. Mendapatkan instruksi untuk mengumpulkan teman sebelum giliran.

### 4.2 Staf Operasional

Staf adalah pengguna internal yang mengelola antrean di lokasi event. Mereka membutuhkan dashboard yang cepat, ringkas, dan mudah digunakan.

Kebutuhan utama staf:

1. Melihat daftar pelanggan dalam antrean.
2. Melihat status setiap pelanggan.
3. Melihat status pembayaran.
4. Memanggil pelanggan.
5. Memulai dan menyelesaikan sesi.
6. Skip pelanggan yang tidak datang.
7. Cancel atau terminate antrean.
8. Memindahkan pelanggan ke belakang antrean.
9. Mengubah status pembayaran.
10. Melihat indikator kondisi antrean, misalnya antrean panjang atau pendek.

### 4.3 Manajemen

Manajemen membutuhkan data evaluasi operasional setelah atau selama event berlangsung.

Kebutuhan utama manajemen:

1. Melihat total pelanggan.
2. Melihat jumlah pelanggan selesai.
3. Melihat jumlah pelanggan terlambat.
4. Melihat jumlah pelanggan tidak datang.
5. Melihat jumlah pelanggan dibatalkan.
6. Melihat rata-rata durasi sesi.
7. Melihat efektivitas notifikasi.
8. Melihat riwayat antrean per pelanggan.

---

## 5. User Persona

### 5.1 Rania, Pelanggan Event yang Ingin Fleksibel

- Peran: Pelanggan.
- Umur: 19 sampai 25 tahun, estimasi persona.
- Goals:
  - Mengetahui giliran tanpa harus bertanya.
  - Bisa menikmati event sambil menunggu.
  - Tidak kehilangan giliran.
- Frustrasi:
  - Tidak tahu kapan giliran dimulai.
  - Harus terus berada di dekat photobooth.
  - Takut tertinggal giliran.
- Kebutuhan sistem:
  - Nomor antrean.
  - Estimasi waktu.
  - Countdown.
  - Notifikasi sebelum giliran.

### 5.2 Hana, Pelanggan Berkelompok

- Peran: Pelanggan yang datang bersama teman.
- Umur: 18 sampai 25 tahun, estimasi persona.
- Goals:
  - Mengumpulkan teman sebelum sesi dimulai.
  - Kembali ke area photobooth tepat waktu.
- Frustrasi:
  - Teman belum berkumpul saat giliran dipanggil.
  - Tidak mendapat pemberitahuan cukup awal.
- Kebutuhan sistem:
  - Notifikasi 5 menit sebelum giliran.
  - Notifikasi 1 sampai 2 menit sebelum giliran.
  - Instruksi untuk segera berkumpul.

### 5.3 Dika, Staf Operasional Multitasking

- Peran: Staf operasional.
- Umur: 20 sampai 30 tahun, estimasi persona.
- Goals:
  - Mengelola antrean dengan cepat.
  - Mengurangi pencatatan manual.
  - Mengurangi pemanggilan manual lewat chat.
- Frustrasi:
  - Kewalahan saat antrean panjang.
  - Harus mencatat di kertas.
  - Harus menghubungi pelanggan satu per satu.
  - Aturan keterlambatan belum baku.
- Kebutuhan sistem:
  - Dashboard antrean.
  - Tombol panggil, skip, cancel, terminate, pindah ke belakang.
  - Status pelanggan.
  - Status pembayaran.
  - Indikator antrean panjang atau pendek.

### 5.4 Budi, Manajemen Berorientasi Data

- Peran: Manajemen Vistara Photobooth.
- Umur: 25 sampai 40 tahun, estimasi persona.
- Goals:
  - Mengevaluasi performa antrean per event.
  - Mengetahui pola keterlambatan dan ketidakhadiran.
  - Mengukur efektivitas notifikasi.
- Frustrasi:
  - Tidak ada data historis antrean yang terstruktur.
  - Sulit mengevaluasi performa operasional.
- Kebutuhan sistem:
  - Dashboard statistik.
  - Laporan antrean.
  - Data durasi sesi.
  - Data pelanggan terlambat, tidak datang, dan cancel.

---

## 6. Business Rules Utama

Gunakan business rules berikut sebagai dasar perilaku prototype.

| Kode | Business Rule |
|---|---|
| BR-01 | Durasi normal satu sesi photobooth adalah sekitar 5,5 sampai 6 menit. Dalam prototype, gunakan default 6 menit. |
| BR-02 | Estimasi waktu tidak harus 100 persen akurat, tetapi harus informatif dan dapat diperbarui. |
| BR-03 | Saat pendaftaran, data yang dicatat adalah nama pelanggan, kontak Instagram atau WhatsApp, dan status pembayaran. |
| BR-04 | Instagram lebih diutamakan sebagai kontak utama. WhatsApp menjadi alternatif. |
| BR-05 | Status pembayaran adalah Sudah Bayar atau Belum Bayar. |
| BR-06 | Notifikasi pertama dikirim sekitar 5 menit sebelum estimasi giliran. |
| BR-07 | Notifikasi kedua dikirim sekitar 1 sampai 2 menit sebelum giliran. |
| BR-08 | Jika antrean panjang, pelanggan yang terlambat sekitar 2 menit dapat di-skip atau di-terminate. |
| BR-09 | Jika antrean pendek, pelanggan terlambat dapat dipindahkan ke antrean paling belakang. |
| BR-10 | Pelanggan berikutnya idealnya sudah berada di area photobooth sebelum sesi sebelumnya selesai. |
| BR-11 | Data antrean harus dapat digunakan untuk evaluasi operasional setelah event selesai. |
| BR-12 | Durasi sesi aktual dapat berubah jika terjadi kendala teknis atau perilaku pelanggan. |

---

## 7. Status dan State Antrean

Prototype harus menggunakan status antrean berikut:

| Status | Deskripsi |
|---|---|
| Menunggu | Pelanggan sudah terdaftar dan menunggu giliran. |
| Dipanggil | Staf sudah memanggil pelanggan untuk menuju area photobooth. |
| Dalam Sesi | Pelanggan sedang menjalani sesi photobooth. |
| Selesai | Sesi pelanggan sudah selesai. |
| Tidak Datang | Pelanggan tidak datang setelah dipanggil dan dilewati oleh staf. |
| Dibatalkan | Antrean pelanggan dibatalkan atau di-terminate oleh staf. |
| Dipindahkan ke Belakang | Pelanggan terlambat tetapi masih diberi toleransi dan dipindahkan ke urutan terakhir antrean aktif. |

### 7.1 Transisi Status yang Disarankan

Gunakan transisi berikut:

1. Menunggu -> Dipanggil.
2. Dipanggil -> Dalam Sesi.
3. Dalam Sesi -> Selesai.
4. Dipanggil -> Tidak Datang.
5. Menunggu -> Dibatalkan.
6. Dipanggil -> Dibatalkan.
7. Menunggu -> Dipindahkan ke Belakang -> Menunggu.
8. Dipanggil -> Dipindahkan ke Belakang -> Menunggu.

Jangan izinkan transisi yang tidak logis, misalnya Menunggu langsung menjadi Selesai tanpa melalui Dipanggil dan Dalam Sesi, kecuali hanya untuk kebutuhan dummy testing yang diberi label khusus.

---

## 8. Perhitungan Estimasi

Gunakan rumus sederhana untuk prototype.

### 8.1 Parameter Default

| Parameter | Nilai Default |
|---|---|
| Durasi sesi default | 6 menit |
| Notifikasi pertama | 5 menit sebelum estimasi giliran |
| Notifikasi kedua | 2 menit sebelum estimasi giliran |
| Toleransi terlambat | 2 menit |
| Batas antrean panjang | lebih dari 7 pelanggan aktif |
| Batas antrean pendek | kurang dari atau sama dengan 5 pelanggan aktif |

Parameter ini sebaiknya dapat diubah dari halaman settings.

### 8.2 Status yang Dihitung sebagai Antrean Aktif

Antrean aktif adalah pelanggan dengan status:

1. Menunggu.
2. Dipanggil.
3. Dalam Sesi.

Status berikut tidak dihitung dalam estimasi antrean aktif:

1. Selesai.
2. Tidak Datang.
3. Dibatalkan.

### 8.3 Rumus Estimasi Sederhana

Estimasi pelanggan = jumlah pelanggan aktif di depan pelanggan tersebut x durasi sesi default.

Contoh:
- Durasi sesi default = 6 menit.
- Pelanggan A sedang dalam sesi.
- Pelanggan B menunggu di posisi berikutnya.
- Pelanggan C berada setelah B.

Maka:
- Pelanggan B estimasi sekitar 6 menit atau setelah sesi A selesai.
- Pelanggan C estimasi sekitar 12 menit.
- Pelanggan D estimasi sekitar 18 menit.

Jika ada pelanggan yang di-skip, cancel, selesai, atau dipindahkan, estimasi seluruh pelanggan aktif harus dihitung ulang.

### 8.4 Perubahan Durasi Sesi

Jika durasi sesi default diubah dari 6 menit menjadi 8 menit, estimasi pelanggan baru dan pelanggan aktif harus diperbarui.

Jika ingin membuat simulasi kendala teknis, sediakan tombol atau opsi “Simulasikan Delay Sesi” yang mengubah durasi sesi aktif menjadi 12 menit. Ini hanya simulasi untuk menunjukkan bahwa estimasi bersifat dinamis.

---

## 9. Struktur Website yang Disarankan

Gunakan struktur route berikut. Nama route boleh disesuaikan dengan framework, tetapi fungsi halaman harus tetap sama.

```text
/
Landing page sederhana atau redirect ke /queue/register

/queue/register
Halaman pendaftaran antrean pelanggan

/queue/status/:queueId
Halaman status antrean pelanggan

/staff/login
Halaman login dummy staf

/staff/dashboard
Dashboard monitoring antrean staf

/staff/register
Form staf untuk mendaftarkan pelanggan secara manual

/management/dashboard
Dashboard statistik dan laporan antrean

/admin/settings
Halaman konfigurasi parameter antrean
```

Jika prototype dibuat sangat sederhana, route minimal yang wajib ada:

```text
/register
/customer
/staff
/report
/settings
```

---

## 10. Halaman dan Komponen Detail

## 10.1 Halaman Pendaftaran Pelanggan

### Tujuan

Memungkinkan pelanggan masuk antrean tanpa pencatatan manual staf.

### Elemen UI

1. Header:
   - Nama event.
   - Logo atau teks “Vistara Photobooth”.
2. Informasi singkat:
   - “Daftar antrean dan pantau giliran kamu dari HP.”
3. Form:
   - Nama pelanggan.
   - Pilihan jenis kontak: Instagram atau WhatsApp.
   - Input kontak.
   - Status pembayaran: Sudah Bayar atau Belum Bayar.
4. Tombol:
   - “Masuk Antrean”.
5. Validasi:
   - Nama wajib diisi.
   - Kontak wajib diisi.
   - Status pembayaran wajib dipilih.
   - Jika jenis kontak Instagram, tampilkan placeholder “@username”.
   - Jika jenis kontak WhatsApp, tampilkan placeholder “08xxxxxxxxxx”.

### Output Setelah Submit

Setelah submit berhasil:
1. Buat queue entry baru.
2. Berikan nomor antrean unik.
3. Arahkan pelanggan ke halaman status antrean.
4. Tampilkan estimasi waktu berdasarkan posisi antrean.

---

## 10.2 Halaman Status Antrean Pelanggan

### Tujuan

Memberikan informasi mandiri kepada pelanggan agar tidak bertanya kepada staf dan tidak menumpuk di area photobooth.

### Elemen UI Utama

1. Nomor antrean besar.
2. Status pelanggan.
3. Estimasi waktu giliran.
4. Countdown.
5. Jumlah pelanggan di depan.
6. Instruksi singkat.
7. Status pembayaran.
8. Simulasi notifikasi.
9. Tombol refresh manual, jika real-time belum tersedia.
10. Tombol request cancel, opsional.

### Informasi yang Harus Menonjol

Prioritas visual:
1. Nomor antrean.
2. Countdown.
3. Estimasi waktu.
4. Status.
5. Instruksi.

### Contoh Copywriting

Gunakan bahasa yang ramah tetapi tetap jelas.

```text
Nomor Antrean Kamu
A-012

Estimasi Giliran
± 18 menit lagi

Status
Menunggu

Ada 3 pelanggan lagi sebelum kamu.

Kamu boleh menikmati event terlebih dahulu.
Kami akan mengingatkan kamu sebelum giliran dimulai.
```

### Notifikasi Simulasi

Gunakan toast, modal, alert, atau notification card.

Notifikasi pertama:

```text
Giliran kamu sekitar 5 menit lagi.
Segera kumpulkan temanmu dan kembali ke area Vistara Photobooth.
```

Notifikasi kedua:

```text
Giliran kamu sekitar 1 sampai 2 menit lagi.
Mohon bersiap di area photobooth sekarang.
```

Saat dipanggil:

```text
Kamu sedang dipanggil.
Silakan menuju area Vistara Photobooth sekarang.
```

Jika tidak datang atau di-skip:

```text
Antrean kamu dilewati karena kamu tidak hadir saat dipanggil.
Silakan hubungi staf jika masih ingin mengikuti sesi.
```

Jika dipindahkan ke belakang:

```text
Antrean kamu dipindahkan ke belakang.
Silakan pantau kembali estimasi giliran kamu.
```

---

## 10.3 Login Staf

### Tujuan

Memberikan pembatas antara halaman publik pelanggan dan halaman internal staf.

### Ketentuan Prototype

Login cukup dummy. Contoh:

```text
Email: staff@vistara.local
Password: password
```

Jika login berhasil, arahkan ke dashboard staf.

Jika login gagal, tampilkan error sederhana.

Data kontak pelanggan tidak boleh tampil di halaman pelanggan. Data kontak hanya tampil di halaman staf.

---

## 10.4 Dashboard Staf

### Tujuan

Membantu staf mengelola antrean secara cepat tanpa pencatatan manual.

### Layout yang Disarankan

Dashboard staf dibagi menjadi beberapa bagian:

1. Header event.
2. Summary cards.
3. Current session panel.
4. Queue table atau queue cards.
5. Action panel.
6. Activity log sederhana.

### Summary Cards

Tampilkan:

1. Total pelanggan hari ini.
2. Antrean aktif.
3. Sedang dipanggil.
4. Dalam sesi.
5. Selesai.
6. Tidak datang.
7. Dibatalkan.
8. Rata-rata durasi sesi.

### Current Session Panel

Tampilkan pelanggan yang sedang dalam sesi:

1. Nomor antrean.
2. Nama.
3. Status pembayaran.
4. Waktu mulai sesi.
5. Timer durasi sesi.
6. Tombol “Selesai Sesi”.
7. Tombol “Simulasikan Delay”, opsional.

### Queue Table atau Queue Cards

Kolom minimal:

| Kolom | Deskripsi |
|---|---|
| Nomor | Nomor antrean pelanggan. |
| Nama | Nama pelanggan. |
| Kontak | Instagram atau WhatsApp. Hanya tampil untuk staf. |
| Pembayaran | Sudah Bayar atau Belum Bayar. |
| Status | Status antrean. |
| Estimasi | Estimasi waktu giliran. |
| Waktu Daftar | Waktu pelanggan mendaftar. |
| Aksi | Tombol operasional staf. |

### Tombol Aksi

Setiap entri antrean harus mendukung tombol berikut sesuai status:

#### Jika status Menunggu

Tampilkan:
1. Panggil.
2. Cancel.
3. Pindah ke Belakang.
4. Ubah Pembayaran.

#### Jika status Dipanggil

Tampilkan:
1. Mulai Sesi.
2. Skip.
3. Terminate.
4. Pindah ke Belakang.
5. Ubah Pembayaran.

#### Jika status Dalam Sesi

Tampilkan:
1. Selesai.
2. Ubah Pembayaran.

#### Jika status Selesai, Tidak Datang, atau Dibatalkan

Tampilkan:
1. Detail.
2. Tidak perlu menampilkan aksi utama.

### Konfirmasi Aksi

Aksi berikut perlu konfirmasi:
1. Skip.
2. Cancel.
3. Terminate.
4. Pindah ke Belakang.

Contoh pesan konfirmasi:

```text
Apakah kamu yakin ingin melewati pelanggan A-004?
Status akan berubah menjadi Tidak Datang dan antrean berikutnya akan maju.
```

### Indikator Panjang Antrean

Tampilkan indikator di dashboard:

Jika antrean aktif lebih dari 7:

```text
Antrean panjang.
Jika pelanggan terlambat lebih dari 2 menit, staf dapat mempertimbangkan skip atau terminate.
```

Jika antrean aktif kurang dari atau sama dengan 5:

```text
Antrean pendek.
Pelanggan terlambat dapat dipindahkan ke belakang jika masih memungkinkan.
```

### Activity Log

Tampilkan log sederhana, misalnya:

```text
19:02 - A-001 Rania mulai sesi.
19:08 - A-001 Rania selesai.
19:09 - A-002 Hana dipanggil.
19:11 - A-002 Hana di-skip karena tidak hadir.
19:12 - A-003 Fajar dipanggil.
```

Activity log membantu memvalidasi pencatatan tindakan staf.

---

## 10.5 Form Pendaftaran oleh Staf

### Tujuan

Memberikan alternatif jika pelanggan tidak bisa mendaftar melalui QR code.

### Elemen UI

Sama seperti form pelanggan, tetapi diakses dari dashboard staf.

Field:
1. Nama.
2. Jenis kontak.
3. Kontak.
4. Status pembayaran.
5. Catatan staf, opsional.

Setelah submit:
1. Pelanggan masuk ke antrean.
2. Dashboard staf diperbarui.
3. Nomor antrean muncul.

---

## 10.6 Dashboard Manajemen

### Tujuan

Memberikan gambaran evaluasi operasional antrean per event.

### Elemen UI

1. Filter event, boleh dummy.
2. Summary cards:
   - Total pelanggan.
   - Selesai.
   - Tidak datang.
   - Dibatalkan.
   - Terlambat.
   - Rata-rata durasi sesi.
   - Rata-rata waktu tunggu.
3. Grafik sederhana:
   - Status akhir pelanggan.
   - Tepat waktu vs terlambat vs tidak datang.
   - Rata-rata durasi sesi.
4. Tabel riwayat antrean.
5. Tombol export dummy.

### Data Riwayat yang Ditampilkan

Kolom minimal:

1. Nomor antrean.
2. Nama pelanggan.
3. Kontak.
4. Waktu pendaftaran.
5. Estimasi mulai.
6. Waktu dipanggil.
7. Waktu hadir.
8. Waktu mulai sesi.
9. Waktu selesai sesi.
10. Status pembayaran.
11. Status akhir.
12. Status keterlambatan.
13. Catatan tindakan staf.

### Catatan

Dashboard manajemen tidak perlu memiliki tombol operasional antrean. Halaman ini hanya untuk melihat data.

---

## 10.7 Settings Page

### Tujuan

Memungkinkan parameter operasional diubah tanpa mengubah kode.

### Parameter yang Harus Ada

1. Durasi sesi default, default 6 menit.
2. Notifikasi pertama, default 5 menit sebelum giliran.
3. Notifikasi kedua, default 2 menit sebelum giliran.
4. Toleransi terlambat, default 2 menit.
5. Batas antrean panjang, default lebih dari 7 pelanggan.
6. Batas antrean pendek, default kurang dari atau sama dengan 5 pelanggan.

### Perilaku

Jika parameter berubah:
1. Estimasi pelanggan aktif dihitung ulang.
2. Simulasi notifikasi mengikuti nilai baru.
3. Indikator antrean panjang atau pendek mengikuti nilai baru.

---

## 11. Data Model Prototype

Gunakan model data sederhana. Nama field boleh disesuaikan.

### 11.1 Customer

```ts
type Customer = {
  id: string;
  name: string;
  contactType: "instagram" | "whatsapp";
  contactValue: string;
};
```

### 11.2 QueueEntry

```ts
type QueueEntry = {
  id: string;
  queueNumber: string;
  customer: Customer;
  paymentStatus: "paid" | "unpaid";
  queueStatus:
    | "waiting"
    | "called"
    | "in_session"
    | "completed"
    | "no_show"
    | "cancelled"
    | "moved_to_back";
  registeredAt: string;
  estimatedStartAt?: string;
  calledAt?: string;
  arrivedAt?: string;
  sessionStartedAt?: string;
  sessionEndedAt?: string;
  finalStatus?: string;
  staffNotes?: string;
};
```

### 11.3 EventSession

```ts
type EventSession = {
  id: string;
  eventName: string;
  date: string;
  status: "active" | "closed";
  queueEntries: QueueEntry[];
};
```

### 11.4 Settings

```ts
type QueueSettings = {
  defaultSessionDurationMinutes: number;
  firstNotificationBeforeMinutes: number;
  secondNotificationBeforeMinutes: number;
  lateToleranceMinutes: number;
  longQueueThreshold: number;
  shortQueueThreshold: number;
};
```

### 11.5 ActivityLog

```ts
type ActivityLog = {
  id: string;
  timestamp: string;
  actor: "staff" | "system" | "customer";
  action: string;
  queueEntryId?: string;
  message: string;
};
```

---

## 12. Data Dummy Awal

Gunakan data dummy berikut agar prototype langsung terlihat berjalan.

| Nomor | Nama | Kontak | Pembayaran | Status | Catatan |
|---|---|---|---|---|---|
| A-001 | Rania | @raniaxx | Sudah Bayar | Dalam Sesi | Pelanggan sedang sesi aktif |
| A-002 | Hana | @hanaaa | Belum Bayar | Dipanggil | Pelanggan sedang dipanggil |
| A-003 | Fajar | @fajarphoto | Sudah Bayar | Menunggu | Antrean aktif |
| A-004 | Sinta | 081234567890 | Belum Bayar | Menunggu | Antrean aktif |
| A-005 | Kevin | @kevin.event | Sudah Bayar | Menunggu | Antrean aktif |
| A-006 | Mira | @miraaa | Belum Bayar | Menunggu | Antrean aktif |
| A-007 | Aldi | 089876543210 | Sudah Bayar | Menunggu | Antrean aktif |
| A-008 | Naya | @naya.event | Belum Bayar | Menunggu | Antrean aktif |

Tambahkan juga beberapa data historis untuk laporan:

| Nomor | Nama | Status Akhir |
|---|---|---|
| A-901 | Dinda | Selesai |
| A-902 | Reza | Tidak Datang |
| A-903 | Putri | Dibatalkan |
| A-904 | Iqbal | Selesai |

---

## 13. Functional Requirements yang Harus Terlihat di Prototype

Prototype minimal harus memperlihatkan requirement berikut.

| ID | Requirement Prototype |
|---|---|
| FR-01 | Pelanggan dapat mendaftar antrean melalui form digital. |
| FR-02 | Sistem menghasilkan nomor antrean unik. |
| FR-03 | Sistem menghitung dan menampilkan estimasi waktu mulai sesi. |
| FR-04 | Sistem memperbarui estimasi setelah perubahan status antrean. |
| FR-05 | Sistem menampilkan countdown. |
| FR-06 | Sistem mensimulasikan notifikasi pertama sekitar 5 menit sebelum giliran. |
| FR-07 | Sistem mensimulasikan notifikasi kedua sekitar 1 sampai 2 menit sebelum giliran. |
| FR-08 | Staf dapat melihat dashboard antrean. |
| FR-09 | Dashboard staf berubah setelah status antrean berubah. |
| FR-10 | Sistem menampilkan status pelanggan sesuai daftar status sah. |
| FR-11 | Staf dapat memanggil pelanggan. |
| FR-12 | Staf dapat skip pelanggan yang tidak datang. |
| FR-13 | Staf dapat cancel atau terminate antrean. |
| FR-14 | Staf dapat memindahkan pelanggan ke belakang antrean. |
| FR-15 | Staf dapat mengubah status pembayaran. |
| FR-16 | Sistem mencatat waktu pemanggilan, waktu sesi, dan status akhir. |
| FR-17 | Manajemen dapat melihat statistik antrean. |
| FR-18 | Manajemen dapat melihat efektivitas notifikasi, minimal dalam bentuk data dummy atau simulasi. |
| FR-19 | Staf dapat mendaftarkan pelanggan dari dashboard staf. |

---

## 14. Non-Functional Expectations untuk Prototype

Walaupun prototype belum production-ready, tetap perhatikan kualitas berikut.

### 14.1 Performance

1. Perubahan status harus terasa cepat.
2. Estimasi harus langsung berubah setelah aksi staf.
3. Jangan buat interaksi yang terasa lambat.

Target prototype:
- Perubahan UI maksimal 1 detik setelah klik.
- Reload halaman tidak diperlukan untuk melihat perubahan jika menggunakan state management.

### 14.2 Usability Pelanggan

1. Tampilan mobile-first.
2. Nomor antrean dan countdown harus paling menonjol.
3. Bahasa harus sederhana.
4. Jangan tampilkan terlalu banyak informasi.

### 14.3 Usability Staf

1. Aksi utama maksimal 2 klik dari dashboard.
2. Tombol aksi harus jelas.
3. Gunakan label tombol eksplisit, bukan ikon saja.
4. Konfirmasi hanya untuk aksi berisiko.

### 14.4 Security Simulation

1. Data kontak pelanggan hanya tampil di dashboard staf.
2. Halaman pelanggan tidak boleh menampilkan kontak pelanggan lain.
3. Login staf boleh dummy, tetapi harus ada pembeda antara public page dan staff page.

### 14.5 Maintainability

1. Gunakan struktur komponen yang rapi.
2. Pisahkan logic antrean dari UI.
3. Pisahkan data dummy dari komponen tampilan.
4. Simpan settings di state/global store/local storage.

---

## 15. Use Case Flow yang Wajib Bisa Didemokan

### 15.1 Flow 1: Pelanggan Daftar Antrean

Langkah:

1. Pelanggan membuka halaman pendaftaran.
2. Pelanggan mengisi nama, kontak, dan status pembayaran.
3. Pelanggan klik “Masuk Antrean”.
4. Sistem membuat nomor antrean.
5. Sistem menampilkan halaman status antrean.
6. Pelanggan melihat nomor antrean, status, estimasi, countdown, dan instruksi.

Expected result:
- Data pelanggan masuk ke antrean.
- Nomor antrean muncul.
- Estimasi dihitung berdasarkan posisi antrean.

---

### 15.2 Flow 2: Antrean Berjalan Normal

Langkah:

1. Staf membuka dashboard.
2. Staf melihat pelanggan yang sedang menunggu.
3. Staf klik “Panggil” pada pelanggan berikutnya.
4. Status pelanggan berubah menjadi Dipanggil.
5. Staf klik “Mulai Sesi”.
6. Status pelanggan berubah menjadi Dalam Sesi.
7. Staf klik “Selesai”.
8. Status pelanggan berubah menjadi Selesai.
9. Estimasi pelanggan lain diperbarui.

Expected result:
- Status berubah sesuai transisi.
- Pelanggan berikutnya maju.
- Estimasi antrean berubah.

---

### 15.3 Flow 3: Pelanggan Tidak Datang

Langkah:

1. Staf klik “Panggil” pada pelanggan.
2. Pelanggan tidak hadir.
3. Setelah simulasi toleransi, staf klik “Skip”.
4. Status pelanggan berubah menjadi Tidak Datang.
5. Antrean berikutnya maju.
6. Estimasi pelanggan aktif diperbarui.

Expected result:
- Pelanggan tidak datang tidak dihitung lagi dalam estimasi.
- Statistik tidak datang bertambah.
- Activity log mencatat aksi skip.

---

### 15.4 Flow 4: Pelanggan Dipindahkan ke Belakang

Langkah:

1. Staf memanggil pelanggan.
2. Pelanggan belum siap atau teman belum berkumpul.
3. Antrean sedang pendek.
4. Staf klik “Pindah ke Belakang”.
5. Pelanggan dipindahkan ke urutan terakhir antrean aktif.
6. Status kembali menjadi Menunggu setelah tercatat sebagai Dipindahkan ke Belakang.
7. Estimasi seluruh pelanggan aktif diperbarui.

Expected result:
- Urutan antrean berubah.
- Pelanggan lain maju.
- Pelanggan yang dipindahkan berada di posisi terakhir.
- Activity log mencatat aksi pindah.

---

### 15.5 Flow 5: Cancel atau Terminate Antrean

Langkah:

1. Staf memilih pelanggan tertentu.
2. Staf klik “Cancel” atau “Terminate”.
3. Sistem menampilkan konfirmasi.
4. Staf menyetujui.
5. Status pelanggan berubah menjadi Dibatalkan.
6. Estimasi pelanggan lain diperbarui.

Expected result:
- Pelanggan dibatalkan tidak dihitung dalam antrean aktif.
- Statistik dibatalkan bertambah.
- Activity log mencatat pembatalan.

---

### 15.6 Flow 6: Evaluasi Manajemen

Langkah:

1. Manajemen membuka dashboard laporan.
2. Sistem menampilkan summary event.
3. Sistem menampilkan statistik status akhir pelanggan.
4. Sistem menampilkan tabel riwayat antrean.
5. Manajemen melihat rata-rata durasi sesi, jumlah tidak datang, dan jumlah dibatalkan.

Expected result:
- Statistik sesuai data antrean.
- Tabel riwayat memuat data penting.
- Ada tombol export dummy.

---

## 16. Acceptance Criteria Prototype

Prototype dianggap cukup jika memenuhi kriteria berikut.

### 16.1 Customer View

- Pelanggan dapat mengisi form pendaftaran.
- Pelanggan mendapat nomor antrean.
- Pelanggan melihat status antrean.
- Pelanggan melihat estimasi waktu.
- Pelanggan melihat countdown.
- Pelanggan melihat simulasi notifikasi.
- Tampilan nyaman di mobile.

### 16.2 Staff Dashboard

- Staf dapat melihat daftar antrean.
- Staf dapat melihat kontak pelanggan.
- Staf dapat melihat status pembayaran.
- Staf dapat melakukan panggil.
- Staf dapat memulai sesi.
- Staf dapat menyelesaikan sesi.
- Staf dapat skip pelanggan.
- Staf dapat cancel atau terminate pelanggan.
- Staf dapat memindahkan pelanggan ke belakang.
- Staf dapat mengubah status pembayaran.
- Estimasi berubah setelah aksi staf.
- Activity log bertambah setelah aksi staf.

### 16.3 Management Dashboard

- Manajemen dapat melihat total pelanggan.
- Manajemen dapat melihat jumlah selesai.
- Manajemen dapat melihat jumlah tidak datang.
- Manajemen dapat melihat jumlah dibatalkan.
- Manajemen dapat melihat rata-rata durasi sesi.
- Manajemen dapat melihat tabel riwayat antrean.
- Manajemen dapat melihat efektivitas notifikasi dalam bentuk simulasi atau dummy metric.

### 16.4 Settings

- User dapat mengubah durasi sesi default.
- User dapat mengubah waktu notifikasi.
- User dapat mengubah toleransi terlambat.
- Perubahan settings memengaruhi estimasi atau indikator.

---

## 17. Rekomendasi Implementasi Teknis

Bagian ini bukan requirement mutlak, tetapi rekomendasi agar prototype cepat selesai.

### 17.1 Stack yang Disarankan

Gunakan salah satu:

1. Next.js + React + Tailwind CSS.
2. Vite + React + Tailwind CSS.
3. Vue + Tailwind CSS.

Untuk prototype cepat, React + Tailwind sudah cukup.

### 17.2 State Management

Gunakan salah satu:

1. Local component state.
2. Zustand.
3. Context API.
4. Local storage untuk persistensi sederhana.

Tidak wajib menggunakan backend. Jika ingin menggunakan backend ringan, gunakan JSON server atau mock API.

### 17.3 UI Component

Gunakan komponen sederhana:

1. Button.
2. Card.
3. Badge.
4. Table.
5. Modal.
6. Toast.
7. Tabs.
8. Form input.
9. Select.
10. Progress indicator.

### 17.4 Chart

Untuk dashboard manajemen, gunakan chart sederhana atau card statistik. Jika chart terlalu memakan waktu, cukup gunakan summary card dan tabel.

### 17.5 Real-Time Simulation

Jika tidak menggunakan WebSocket, cukup gunakan shared state dan auto recalculation. Untuk demo, ini sudah cukup.

---

## 18. Style dan UX Direction

### 18.1 Visual Style

Gunakan gaya modern, clean, dan event-friendly.

Karakter visual:
1. Ringkas.
2. Mobile-first untuk pelanggan.
3. Dashboard jelas untuk staf.
4. Statistik mudah dibaca untuk manajemen.
5. Tidak terlalu ramai.

### 18.2 Warna Status

Gunakan warna atau badge untuk membedakan status. Warna bebas, tetapi konsisten.

Contoh:
- Menunggu: abu-abu atau biru.
- Dipanggil: kuning atau oranye.
- Dalam Sesi: ungu atau biru terang.
- Selesai: hijau.
- Tidak Datang: merah.
- Dibatalkan: merah tua atau abu-abu gelap.
- Dipindahkan ke Belakang: biru muda atau oranye.

### 18.3 Copywriting

Gunakan bahasa Indonesia yang sederhana.

Hindari istilah teknis untuk pelanggan. Contoh:
- Gunakan “Giliran kamu sekitar 10 menit lagi”, bukan “estimated start time”.
- Gunakan “Kumpulkan temanmu”, bukan “prepare your group members”.
- Gunakan “Sedang dipanggil”, bukan “called state”.

Untuk staf, istilah operasional boleh lebih langsung:
- Panggil.
- Mulai Sesi.
- Selesai.
- Skip.
- Cancel.
- Pindah ke Belakang.
- Ubah Pembayaran.

---

## 19. Prioritas Pembangunan

Jika waktu terbatas, kerjakan berdasarkan prioritas berikut.

### Prioritas 1: Core Queue Flow

1. Data dummy antrean.
2. Halaman register pelanggan.
3. Halaman status pelanggan.
4. Dashboard staf.
5. Aksi panggil, mulai sesi, selesai.
6. Recalculation estimasi.

### Prioritas 2: Exception Handling

1. Skip pelanggan.
2. Cancel atau terminate.
3. Pindah ke belakang.
4. Status pembayaran.
5. Activity log.

### Prioritas 3: Notification Simulation

1. Toast notifikasi 5 menit.
2. Toast notifikasi 2 menit.
3. Status “Sedang Dipanggil” di halaman pelanggan.

### Prioritas 4: Management Dashboard

1. Summary cards.
2. Tabel riwayat.
3. Statistik status akhir.
4. Efektivitas notifikasi dummy.

### Prioritas 5: Settings

1. Durasi sesi default.
2. Waktu notifikasi.
3. Toleransi terlambat.
4. Threshold antrean panjang dan pendek.

---

## 20. Hal yang Tidak Boleh Dilakukan

1. Jangan membuat prototype hanya berupa landing page.
2. Jangan hanya membuat desain statis tanpa simulasi perubahan antrean.
3. Jangan mencampur halaman pelanggan dan data internal staf.
4. Jangan menampilkan kontak pelanggan lain di halaman publik.
5. Jangan membuat alur terlalu kompleks sampai mengaburkan tujuan utama antrean.
6. Jangan menambahkan fitur besar yang tidak ada dalam konteks, seperti payment gateway penuh, loyalty system, atau marketplace.
7. Jangan mengabaikan aksi skip, cancel, terminate, dan pindah ke belakang karena itu bagian penting dari kebutuhan staf.
8. Jangan membuat estimasi sebagai angka statis yang tidak berubah setelah status antrean berubah.
9. Jangan membuat status antrean bebas tanpa aturan.
10. Jangan menggunakan bahasa Inggris untuk UI utama jika konteksnya pengguna Indonesia.

---

## 21. Deliverable yang Diharapkan dari AI Developer

AI developer harus menghasilkan:

1. Prototype website yang dapat dijalankan.
2. Struktur project yang rapi.
3. Halaman pelanggan, staf, manajemen, dan settings.
4. Data dummy yang cukup untuk demo.
5. Logic antrean:
   - Tambah antrean.
   - Hitung estimasi.
   - Update status.
   - Skip.
   - Cancel.
   - Pindah ke belakang.
   - Update pembayaran.
6. Simulasi notifikasi.
7. Activity log.
8. README singkat berisi:
   - Cara menjalankan project.
   - Daftar fitur.
   - Route halaman.
   - Akun login dummy staf.
   - Batasan prototype.

---

## 22. Definisi Sukses Prototype

Prototype berhasil jika dalam demo dapat memperlihatkan cerita berikut:

Pelanggan mendaftar antrean melalui website, lalu mendapatkan nomor antrean, estimasi, dan countdown. Pelanggan tidak perlu menunggu di area photobooth karena akan mendapat notifikasi simulasi sebelum giliran. Staf dapat memantau semua antrean dari dashboard, memanggil pelanggan, memulai dan menyelesaikan sesi, serta menangani pelanggan yang terlambat atau tidak datang dengan skip, cancel, terminate, atau pindah ke belakang. Setiap perubahan langsung memperbarui estimasi pelanggan lain. Manajemen dapat melihat statistik sederhana untuk mengevaluasi operasional event.

Jika cerita tersebut dapat didemokan secara jelas, maka prototype sudah memenuhi tujuan validasi requirement.

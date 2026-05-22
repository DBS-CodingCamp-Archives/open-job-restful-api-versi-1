# OpenJob RESTful API Versi 1

Proyek ini merupakan submission pertama untuk kelas "Belajar Fundamental Backend dengan JavaScript" (Dicoding) yang dibuat sebagai bagian dari program Coding Camp Powered by DBS Foundation. Submission ini menunjukkan pemahaman dasar pada modul awal termasuk pembuatan endpoint RESTful, konfigurasi server, dan operasi CRUD sederhana.

## Fitur

- Endpoint CRUD untuk data lowongan pekerjaan (create, read, update, delete).
- Validasi input dasar dan handling error sederhana.
- Konfigurasi melalui environment variables.
- Struktur proyek sederhana untuk pembelajaran (server, routes, model/penyimpanan sederhana).

## Prasyarat

- Node.js (versi 14+ direkomendasikan)
- npm atau yarn

## Instalasi

1. Clone repo atau salin folder proyek ke komputer Anda.
2. Masuk ke direktori proyek:

   cd belajar-fundamental-back-end-dengan-javascript/OpenJob-RESTful-API-Versi-1

3. Install dependensi:

   npm install

4. Siapkan file environment jika diperlukan (contoh: `.env`).

## Menjalankan server

Jalankan server dalam mode development:

    npm start

Server akan berjalan di port yang dikonfigurasi (default biasanya `3000`), atau sesuai `PORT` pada environment.

## Struktur Proyek (ringkasan)

- `server.js` — Entrypoint aplikasi, konfigurasi server dan middleware.
- `routes.js` — Definisi route/endpoint API.
- `package.json` — Informasi package dan script.
- `model/` atau penyimpanan sederhana — tempat logika penyimpanan data (jika ada).

Catatan: struktur ini dibuat untuk keperluan latihan; silakan eksplorasi lebih lanjut untuk menyesuaikan arsitektur produksi.

## Contoh Endpoints

Berikut contoh endpoint umum yang biasanya tersedia di API lowongan pekerjaan:

- `GET /jobs` — Ambil semua lowongan
- `GET /jobs/:id` — Ambil satu lowongan berdasarkan `id`
- `POST /jobs` — Buat lowongan baru (body: `title`, `company`, `location`, `description`)
- `PUT /jobs/:id` — Update lowongan
- `DELETE /jobs/:id` — Hapus lowongan

Sesuaikan nama dan path endpoint dengan implementasi di `routes.js`.

## Environment Variables

Contoh variable yang mungkin digunakan:

- `PORT` — Port dimana server berjalan
- `NODE_ENV` — `development` atau `production`

## Kontribusi

Proyek ini dibuat untuk pembelajaran. Jika Anda ingin mengembangkan lebih lanjut:

- Tambahkan validasi yang lebih baik (mis. `ajv`, `joi`).
- Gunakan database nyata (MongoDB, PostgreSQL) alih-alih penyimpanan in-memory atau file.
- Tambahkan autentikasi dan otorisasi.

## Lisensi

Proyek ini bersifat latihan — gunakan sesuai kebutuhan pribadi atau pembelajaran.

## Kontak

Jika ada pertanyaan, hubungi pembuat/kontributor proyek.

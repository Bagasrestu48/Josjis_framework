---
id: development-log
title: Development Log
sidebar_position: 3
---

import Gambar from './index.js';

# Dokemntasi job kelompok

Laporan dokumentasi pengerjaan proyek TAPAKE per job.

---

## Frontend

**Penanggung jawab:** Selfana

<Gambar job="frontend" file="fe-beranda.png" />

**Gambar 1. Halaman beranda**

> **Keterangan:** Tampilan halaman beranda TAPAKE yang menampilkan informasi umum dan kategori produk.

<Gambar job="frontend" file="fe-daftar-produk.png" />

**Gambar 2. Halaman daftar produk**

> **Keterangan:** Daftar produk sepatu beserta foto, nama, dan harga.

<Gambar job="frontend" file="fe-detail-produk.png" />

**Gambar 3. Halaman detail produk**

> **Keterangan:** Detail produk: foto, nama, harga, ukuran, warna, dan deskripsi.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## Backend

**Penanggung jawab:** Desta 

<Gambar job="backend" file="be-api-produk.png" />

**Gambar 4. Response API daftar produk**

> **Keterangan:** Response API daftar produk dalam format JSON.

<Gambar job="backend" file="be-health.png" />

**Gambar 5. Endpoint /health**

> **Keterangan:** Endpoint GET /health mengembalikan status bahwa backend hidup.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## DevOps

**Penanggung jawab:** Bagas 

<Gambar job="devops" file="configure render.png" />

**Gambar 6. File .env.example**

> **Keterangan:** File .env.example berisi nama variabel dengan nilai contoh. Secret tidak ditulis di repository.

<Gambar job="devops" file="p12-dockerfile.png" />

**Gambar 7. Dockerfile**

> **Keterangan:** Dockerfile untuk mengemas aplikasi agar dapat dijalankan secara konsisten.

<Gambar job="devops" file="p12-docker-ps.png" />

**Gambar 8. Container berjalan**

> **Keterangan:** Container aplikasi berjalan, dibuktikan dengan perintah docker ps.

<Gambar job="devops" file="p12-health.png" />

**Gambar 9. Response /health**

> **Keterangan:** Response endpoint /health dari aplikasi yang berjalan di container.

**Gambar 10. Workflow CI berhasil**

> **Keterangan:** Workflow CI di GitHub Actions berhasil menjalankan install, test atau lint, dan build.

<Gambar job="devops" file="p13-backend-health.png" />

**Gambar 11. Backend online**

> **Keterangan:** Backend online di platform cloud dan /health dapat diakses lewat URL publik.

<Gambar job="devops" file="p13-frontend-online.png" />

**Gambar 12. Frontend online**

> **Keterangan:** Frontend dapat dibuka lewat URL publik.

<Gambar job="devops" file="p13-core-flow.png" />

**Gambar 13. Core flow online**

> **Keterangan:** Fitur utama berjalan di environment online: frontend, backend, dan database saling terhubung.

<Gambar job="devops" file="p13-render-log.png" />

**Gambar 14. Log backend**

> **Keterangan:** Log backend yang dapat dibaca di dashboard platform.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## Testing

**Penanggung jawab:** Faqih 

<Gambar job="testing" file="te-hasil-fitur.png" />

**Gambar 15. Hasil pengujian fitur**

> **Keterangan:** Hasil pengujian fitur utama: beranda, kategori Sport dan Casual, daftar produk, detail produk, dan pencarian.

<Gambar job="testing" file="te-responsive.png" />

**Gambar 16. Pengujian tampilan responsive**

> **Keterangan:** Hasil pengujian tampilan website pada laptop dan HP.

<Gambar job="testing" file="te-bug.png" />

**Gambar 17. Bug yang ditemukan**

> **Keterangan:** Bug yang ditemukan saat pengujian beserta langkah untuk mengulanginya.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## Database

**Penanggung jawab:** Asri 

<Gambar job="database" file="db-skema.png" />

**Gambar 18. Skema tabel produk**

> **Keterangan:** Skema tabel produk: id_produk, nama_produk, kategori, harga, ukuran, warna, gambar, dan deskripsi.

<Gambar job="database" file="db-tabel-produk.png" />

**Gambar 19. Isi tabel produk**

> **Keterangan:** Isi tabel produk di database cloud.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |
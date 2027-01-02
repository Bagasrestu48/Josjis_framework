---
id: development-log
title: Development Log
sidebar_position: 3
---

import Gambar from './index.js';

# Dokementasi job kelompok

Laporan dokumentasi pengerjaan proyek TAPAKE per job.

---

## Frontend

**Penanggung jawab:** Selfana

<Gambar job="frontend" file="localhost_5173_.png" />

**Gambar 1. Halaman beranda**

> **Keterangan:** Tampilan halaman beranda TAPAKE yang menampilkan informasi umum dan kategori produk.

<Gambar job="frontend" file="localhost_5173_admin_dashboard.png" />

**Gambar 2. Halaman dasboard**

> **Keterangan:** Daftar produk sepatu beserta foto, nama, dan harga.

<Gambar job="frontend" file="localhost_5173_katalog.png" />

**Gambar 3. Halaman katalog**

> **Keterangan:** berisi beberapa produk yang dapat dilihat

<Gambar job="frontend" file="localhost_5173_kontak(1).png" />

**Gambar 3. Halaman kontak**

> **Keterangan:** Informasi untuk menghubungi pihak TAPAKE apabila ada pertanyaan ataupun ingin menyampaikan kritik dan saran.

<Gambar job="frontend" file="localhost_5173_login(1).png" />

**Gambar 3. Halaman login**
> **Keterangan:** Hanya admin yang dapat mengelola data produk serta crud.
 <Gambar job="frontend" file="localhost_5173_tentang-kami.png" />

**Gambar 3. Halaman tentang kami**

> **Keterangan:** Informasi mengenai profil, tujuan, dan latar belakang TAPAKE.

 <Gambar job="frontend" file="localhost_5173_kontak(1).png" />


### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## Backend

**Penanggung jawab:** Desta 

**Gambar 1. Inisialisasi Express**

> **Keterangan:** Menunjukkan proses inisialisasi aplikasi backend menggunakan Express.js, termasuk pemanggilan modul dan pengaturan port server.

<Gambar job="backend" file="01_inisialisasi_Express.png" />

**Gambar 2. Middleware CORS dan JSON**

> **Keterangan:** Menunjukkan konfigurasi middleware CORS untuk mengizinkan komunikasi frontend dengan backend serta express.json() untuk membaca data berformat JSON.

<Gambar job="backend" file="02_middleware_CORS_JSON.png" />

**Gambar 3. Server Port**

> **Keterangan:** Menuunjukkan proses menjalankan server backend menggunakan fungsi app.listen() pada port yang telah ditentukan

<Gambar job="backend" file="03_Server_Port.png" />

**Gambar 4. Koneksi Database PostgreSQL**

> **Keterangan:** mMenunjukkan konfigurasi koneksi backend dengan database PostgreSQL menggunakan library pg dan Pool.

<Gambar job="backend" file="04_Koneksi_Database.png" />

**Gambar 5. Bukti Koneksi Database**

> **Keterangan:** Menunjukkan bukti bahwa backend berhasil terhubung dengan databse dan dapat mengambil data yang tersimpan.

<Gambar job="backend" file="05_Pengujian_Endpoint.png" />

**Gambar 6A. GET Data Sepatu Endpoint**

> **Keterangan:** Menunjukkan endpoint untuk mengambil seluruh data sepatu dari database

<Gambar job="backend" file="06A_GET_Data_Sepatu_Endpoint.png" />

**Gambar 6B. EGET Data Sepatu Filter**

> **Keterangan:** Menunjukkan penerapan fitur filter atau parameter untuk mengatur data sepatu yang ditampilkan.

<Gambar job="backend" file="06B_GET_Data_Sepatu_Filter.png" />

**Gambar 6C. GET Data Sepatu Response**

> **Keterangan:** Menunjukkan format repons JSON yang dikirimkan backend setelah berhasil mengambil data sepatu.

<Gambar job="backend" file="06C_GET_Data_Sepatu_Response.png" />

**Gambar 7. GET Detail Sepatu**

> **Keterangan:** Menunjukkan endpoint untuk mengambil informasi detail sepatu berdasarkan ID tertentu.

<Gambar job="backend" file="07_GET_Detail_Sepatu.png" />

**Gambar 8A. POST Tambah Sepatu Validasi**

> **Keterangan:** Menunjukkan proses validasi data sepatu sebelum data baru disimpan ke database.

<Gambar job="backend" file="08A_POST_Tambah_Sepatu_Validasi.png" />

**Gambar 8B. POST Tambah Sepatu Insert**

> **Keterangan:** Menunjukkan proses penambahan data sepatu ke database menggunakan perintah SQL INSERT.

<Gambar job="backend" file="08B_POST_Tambah_Sepatu_Insert.png" />

**Gambar 9A. PUT Updtae Sepatu Pengecekan**

> **Keterangan:** Menunjukkan proses pemeriksaan data sepatu berdasarkan ID sebelum dilakukan perubahan

<Gambar job="backend" file="09A_PUT_Update_Sepatu_Pengecekan.png" />

**Gambar 9B. PUT Update Sepatu Query**

> **Keterangan:** Menunjukkan proses pembaruan data sepatu menggunakan perintah SQL UPDATE.

<Gambar job="backend" file="09B_PUT_Update_Sepatu_Query.png" />

**Gambar 9C. PUT Update Sepatu Response**

> **Keterangan:** Menunjukkan respons backend setelah proses pembaruan data sepatu berhasil dilakukan.

<Gambar job="backend" file="09C_PUT_Update_Sepatu_Respons.png" />

**Gambar 10. DELETE Data Sepatu**

> **Keterangan:** Menunjukkan proses penghapusan data sepatu berdasarkan ID menggunakan endpoint DELETE

<Gambar job="backend" file="10_DELETE_Data_Sepatu.png" />

**Gambar 11. GET Semua Data Supplier**

> **Keterangan:** Menunjukkan endpoint untuk mengambil seluruh data supplier dari database

<Gambar job="backend" file="11_GET_Semua_Data_Supplier.png" />

**Gambar 12. GET Detail Supplier**

> **Keterangan:** Menunjukkan endpoint untuk mengambil informasi supplier berdasarkan ID tertentu.

<Gambar job="backend" file="12_GET_Detail_Supplier.png" />

**Gambar 13. POST Tambah Data Supplier**

> **Keterangan:** Menunjukkan proses penambahan data supplier baru ke dalam database.

<Gambar job="backend" file="13_POST_Tambah_Data_Supplier.png" />

**Gambar 14. PUT Update Data Supplier**

> **Keterangan:** Menunjukkan proses pembaruan informasi supplier berdasarkan ID

<Gambar job="backend" file="14_PUT_Update_Data_Supplier.png" />

**Gambar 15. DELETE Data Supplier**

> **Keterangan:** Menunjukkan proses penghapusan data supplier dari database berdasarkan ID.

<Gambar job="backend" file="15_PUT_Update_Data_Supplier.png" />

**Gambar Login Admin JWT**

> **Keterangan:** Menunjukkan proses autentikasi admin menggunakan usernmae dan password serta pembuatan token JWT setelah login berhasil.

<Gambar job="backend" file="16_Login_Admin_JWT.png" />

**Gambar 17. Middleware AdminOnly JWT**

> **Keterangan:** Menunjukkan middleware untuk memeriksa token JWT sehingga hanya admin yang memiliki akses dapat menggunakan endpoint tertentu.

<Gambar job="backend" file="17_Middleware_AdminOnly_JWT.png" />

**Gambar 18. Validasi Data Sepatu**

> **Keterangan:** Menunjukkan fungsi validasi untuk memastikan data sepatu yang diterima sesuai dengaan ketentuan sebelum diproses.

<Gambar job="backend" file="18_Validasi_Data_Sepatu.png" />

**Gambar 19. VAlidasi ID**

> **Keterangan:** Menunjukkan fungsi pemeriksaan ID untuk memastikan ID yang digunakan memeiliki format yang valid.

<Gambar job="backend" file="19_Validasi_ID.png" />

**Gambar 20. Helper Response OK dan Fail**

> **Keterangan:** Menunjukkan fungsi bantuan untuk menghasilkan format respons berhasil maupun gagal secara konsisten.

<Gambar job="backend" file="20_Helper_Response_OK_Fail.png" />

**Gambar 21 Asyns Error Handling Wrap**

> **Keterangan:** Menunjukkan fungsi wrap() untuk menangani kesalahan pada proses asynchronous dan meneruskan ke error handler.

<Gambar job="backend" file="21_Async_Error_Handling_Wrap.png" />

**Gambar 22. Central Error Handler**

> **Keterangan:** Menunjukkan penanganan kesalahan secara terpusat agar backend dapat memberikan respons error yang terstruktur.

<Gambar job="backend" file="22_Central_Error_Handler.png" />

**Gambar 23. POST Login Admin Request Response**

> **Keterangan:** Menunjukkan pengujian login admin melalui POstman serta respons yang berisi token JWT ketika autentikasi berhasil.

<Gambar job="backend" file="23_POST_Login_Admin_Request_Response.png" />

**Gambar 21. GET Semua Data Sepatu Request Response**

> **Keterangan:** Menunjukkan pengujian pengambilan seluruh data sepatu melalui Postman dan respons dari data backend.

<Gambar job="backend" file="24_GET_Semua_Data_Sepatu_Request_Response.png" />

**Gambar 25. POST Tambah Data Sepatu Request Response**

> **Keterangan:** Menunjukkan pengujian penambahan data sepatu melalui Postman dengan mengirimkan data dalam format JSON

<Gambar job="backend" file="25_POST_Tambah_Data_Sepatu_Request_Response.png" />

**Gambar 26. PUT Update Data Sepatu Request Response**

> **Keterangan:** 26	PUT Update Data Sepatu Request Response	Menunjukkan pengujian pembaruan informasi sepatu berdasarkan ID melalui Postman.

<Gambar job="backend" file="26_PUT_Update_Data_Sepatu_Request_Response.png" />

**Gambar 27. DELETE Data Sepatu Request Response**

> **Keterangan:** 27	DELETE Data Sepatu Request Response	Menunjukkan pengujian penghapusan data sepatu berdasarkan ID melalui Postman.

<Gambar job="backend" file="27_DELETE_Data_Sepatu_Request_Response.png" />

**Gambar 28. GET Semua Data Supplier Request Response**

> **Keterangan:** Menunjukkan pengujian pengambilan seluruh data supplier dan respons yang diberikan backend.

<Gambar job="backend" file="28_GET_Semua_Data_Supplier_Request_Response.png" />

**Gambar 29. POST Tambah Data Supplier Request Response**

> **Keterangan:** 29	POST Tambah Data Supplier Request Response	Menunjukkan pengujian penambahan data supplier baru melalui Postman.

<Gambar job="backend" file="29_POST_Tambah_Data_Supplier_Request_Response.png" />

**Gambar 30. PUT Update Data Supplier Request Response**

> **Keterangan:** Menunjukkan pengujian pembaruan data supplier berdasarkan ID melalui Postman

<Gambar job="backend" file="30_PUT_Update_Data_Supplier_Request_Response.png" />

**Gambar 31A. DELETE Supplier Conflict**

> **Keterangan:** Menunjukkan pengujian penghapusan supplier yang masih digunakan oleh data sepatu sehingga penghapusan ditolak oleh backend.

<Gambar job="backend" file="31A_DELETE_Supplier_Conflict.png" />

**Gambar 31B. DELETE Supplier Success**

> **Keterangan:** Menunjukkan pengujian penghapusan supplier yang tidak memiliki keterkaitan dengan data sepatu sehingga penghapusan berhasil.

<Gambar job="backend" file="31B_DELETE_Supplier_Success.png" />

**Gambar 32. Negative GET Detail Sepatu ID Tidak Valid**

> **Keterangan:** Menunjukkan pengujian ketika endpoint detail sepatu menerima ID dengan format yang tidak valid

<Gambar job="backend" file="32_NEGATIVE_GET_Detail_Sepatu_ID_Tidak_Valid.png" />

**Gambar 33. Negative GET Supplier Tanpa Token JWT**

> **Keterangan:** Menunjukkan pengujian akses endpoint supplier tanpa menyertakan token JWT sehingga akses ditolak.

<Gambar job="backend" file="33_NEGATIVE_GET_Supplier_Tanpa_Token_JWT.png" />

**Gambar 34. Negative GET Supplier Token JWT Tidak Valid**

> **Keterangan:** Menunjukkan pengujian akses endpoint supplier menggunakan token JWT yang tidak valid.

<Gambar job="backend" file="34_NEGATIVE_GET_Supplier_Token_JWT_Tidak_Valid.png" />

**Gambar 35. Negative POST Sepatu Data Tidak Valid**

> **Keterangan:** Menunjukkan pengujian penambahan data sepatu dengan input yang tidak memenuhi aturan validasi

<Gambar job="backend" file="35_NEGATIVE_POST_Sepatu_Data_Tidak_Valid.png" />

**Gambar 36. Negative POST Supplier Data Tidak Valid**

> **Keterangan:** Menunjukkan pengujian penambahan data supplier dengan input yang tidak sesuai ketentuan

<Gambar job="backend" file="36_NEGATIVE_POST_Supplier_Data_Tidak_Valid.png" />

**Gambar 37. Negative GET Detail Sepatu ID Tidak Ditemukan**

> **Keterangan:** 37	Negative GET Detail Sepatu ID Tidak Ditemukan	Menunjukkan pengujian pencarian detail sepatu menggunakan ID yang valid tetapi tidak ditemukan dalam database.

<Gambar job="backend" file="37_NEGATIVE_GET_Detail_Sepatu_ID_Tidak_Ditemukan.png" />

**Gambar 38. Negative DELETE Supplier Masih Digunakan**

> **Keterangan:** Menunjukkan pengujian penghapusan supplier yang masih memiliki keterkaitan dengan data sepatu dan menghasilkan respons penolakan.

<Gambar job="backend" file="38_NEGATIVE_DELETE_Supplier_Masih_Digunakan.png" />

**Gambar 39. Negative POST JSON Tidak Valid**

> **Keterangan:** Menunjukkan pengujian pengiriman data dengan format JSON yang tidak valid sehingga backend memberikan respons kesalahan.

<Gambar job="backend" file="39_NEGATIVE_POST_JSON_Tidak_Valid.png" />

**Gambar 40. Rekap Hasil Pengujian API**

> **Keterangan:** Menunjukkan rangkuman hasil pengujian API, meliputi skenario pengujian, jenis pengujian, dan status respons yang diperoleh.

<Gambar job="backend" file="40_Rekap_Hasil_Pengujian_API.png" />


### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |

---

## DevOps

**Penanggung jawab:** Bagas

<Gambar job="devops" file="instalasi tools.png" />

**Gambar 1. Instalasi tools**

> **Keterangan:** Menginstal Node.js, Git, dan Docusaurus.

<Gambar job="devops" file="repo.png" />

**Gambar 2. Repository GitHub**

> **Keterangan:** Membuat repository proyek di GitHub.

<Gambar job="devops" file="docu ke github.png" />

**Gambar 3. Docusaurus ke GitHub**

> **Keterangan:** Menghubungkan proyek Docusaurus ke repository GitHub.

<Gambar job="devops" file="collab.png" />

**Gambar 4. Kolaborasi tim**

> **Keterangan:** Menambahkan anggota tiap job sebagai collaborator di repository.

<Gambar job="devops" file="folder perjob.png" />

**Gambar 5. Folder per job**

> **Keterangan:** Membuat folder untuk masing-masing job.

<Gambar job="devops" file="trello.png" />

**Gambar 6. Kanban Trello**

> **Keterangan:** Membuat papan Kanban di Trello untuk memantau tugas tim.

<Gambar job="devops" file="configure render.png" />

**Gambar 7. Akses GitHub ke Render**

> **Keterangan:** Memberi Render akses ke repository GitHub.

<Gambar job="devops" file="edit docusaurus.png" />

**Gambar 8. Penyesuaian Docusaurus**

> **Keterangan:** Mengubah tampilan bawaan Docusaurus menjadi wadah dokumentasi.

<Gambar job="devops" file="devops-health-kode.png" />

**Gambar 9. Kode endpoint /health**

> **Keterangan:** Endpoint GET /health pada backend untuk mengecek server berjalan.

<Gambar job="devops" file="devops-dockerfile.png" />

**Gambar 10. Dockerfile**

> **Keterangan:** Dockerfile berisi langkah mengemas backend menggunakan Node.js 24.

<Gambar job="devops" file="devops-dockerignore.png" />

**Gambar 11. File .dockerignore**

> **Keterangan:** Mengecualikan node_modules dan .env dari image Docker.

<Gambar job="devops" file="devops-docker-desktop.png" />

**Gambar 13. Docker Desktop**

> **Keterangan:** Docker Desktop terpasang dan dijalankan.

<Gambar job="devops" file="devops-docker-ps.png" />

**Gambar 15. Container berjalan**

> **Keterangan:** Hasil docker ps menunjukkan container backend berjalan.

<Gambar job="devops" file="devops-docker-log.png" />

**Gambar 16. Log container**

> **Keterangan:** Log aplikasi dari container backend.

<Gambar job="devops" file="devops-health-lokal.png" />

**Gambar 17. Health check lokal**

> **Keterangan:** Endpoint /health merespons status ok di localhost.

<Gambar job="devops" file="devops-ci-yml.png" />

**Gambar 18. Workflow CI**

> **Keterangan:** File ci.yml untuk pengecekan otomatis setiap push ke branch master.

<Gambar job="devops" file="devops-actions.png" />

**Gambar 19. Hasil GitHub Actions**

> **Keterangan:** Workflow CI berhasil dijalankan.

<Gambar job="devops" file="devops-supabase.png" />

**Gambar 20. Project Supabase**

> **Keterangan:** Membuat database PostgreSQL online di region Singapore.

<Gambar job="devops" file="devops-supabase-tabel.png" />

**Gambar 21. Tabel database**

> **Keterangan:** Tabel supplier, sepatu, dan admin_tapake di Supabase.

<Gambar job="devops" file="devops-render-kartu.png" />

**Gambar 22. Kendala Render**

> **Keterangan:** Render meminta kartu kredit, sehingga deployment dipindah ke Vercel.

<Gambar job="devops" file="devops-vercel-backend.png" />

**Gambar 23. Deploy backend**

> **Keterangan:** Backend berhasil di-deploy ke Vercel.

<Gambar job="devops" file="devops-health-online.png" />

**Gambar 24. Health check online**

> **Keterangan:** Endpoint /health dapat diakses secara publik.

<Gambar job="devops" file="devops-api-sepatu.png" />

**Gambar 25. Koneksi database**

> **Keterangan:** Endpoint /api/sepatu menampilkan total 48 sepatu dari database.

<Gambar job="devops" file="devops-vercel-frontend.png" />

**Gambar 26. Deploy frontend**

> **Keterangan:** Frontend berhasil di-deploy ke Vercel.

<Gambar job="devops" file="devops-katalog.png" />

**Gambar 27. Katalog online**

> **Keterangan:** Katalog menampilkan data dan foto sepatu dari server.

<Gambar job="devops" file="devops-login-error.png" />

**Gambar 28. Log error login**

> **Keterangan:** Log menunjukkan format JWT_EXPIRES_IN yang salah.

<Gambar job="devops" file="devops-login-berhasil.png" />

**Gambar 29. Login admin berhasil**

> **Keterangan:** Dashboard admin tampil setelah konfigurasi diperbaiki.

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Unduhan WSL gagal | Memasang WSL dari file .msi |
| Render meminta kartu kredit | Memakai Vercel |
| Build frontend gagal | Menyusun file ke folder src dan mengambil file login |
| Foto sepatu tidak muncul | Menaruh foto di folder public dan menyesuaikan nama di database |
| Login admin error | Memperbaiki JWT_EXPIRES_IN menjadi 1h |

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

## UI/ UX

**Penanggung jawab:** Nanda 

<Gambar job="ui_ux" file="colour-pallate.png" />

**Gambar 18. colour pallate**

> **Keterangan:** Ada 7 macam warna yang digunakan dalam web, yang  terdiri dari warna green forest sebagai warna utama lalu lime untuk warna tombol off white, white, soft sage, charchoal,border gray

<Gambar job="ui_ux" file="typhografi.png" />

**Gambar 19. typografi**

> **Keterangan:** berbaagai jenis kalimat yang terdapat untuk web menggunakan inter dengan bberbagai jenis tipe bold dan ukuran yang berbeda 

<Gambar job="ui_ux" file="ui.png" />

**Gambar 19. user interface **

> **Keterangan:** desain yang sudah dilengkapi dengan warna dan gambar agar terllihat lebih menarik 

<Gambar job="ui_ux" file="wireframe.png" />

**Gambar 19. wireframe **

> **Keterangan:** desain yang masih kosong bellum terdapat colour pallate dan typografi masih desain dasar

<Gambar job="ui_ux" file="Admin flow.png" />

**Gambar 20. admin flow**

> **Keterangan:** hasik dari protoype halaman admin

<Gambar job="ui_ux" file="Prototype.png" />

**Gambar 21. prototype**

> **Keterangan:** alur yang menguhubungkan antar halaman menggunakan garis garis

<Gambar job="ui_ux" file="Visitor flow.png" />

**Gambar 22. visitor flow**

> **Keterangan:** hasil dari prototype halaman pengguna 

### Kendala dan solusi

| Kendala | Solusi |
|---|---|
| Tulis kendala, atau Tidak ada | Tulis cara mengatasinya |
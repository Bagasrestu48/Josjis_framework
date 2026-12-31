import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './tentangkami.css';

const API_URL = 'http://localhost:3000/api';

function TentangKami() {
  const [pesanApi, setPesanApi] = useState('');
  const [jumlahProduk, setJumlahProduk] = useState(0);
  const [jumlahKategori, setJumlahKategori] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mengambil informasi dari backend
  useEffect(() => {
    const ambilData = async () => {
      try {
        setLoading(true);
        setError('');

        // Mengambil informasi halaman Tentang Kami
        const responseTentang = await fetch(
          `${API_URL}/tentang-kami`
        );

        if (!responseTentang.ok) {
          throw new Error('Gagal mengambil informasi Tentang Kami.');
        }

        const dataTentang = await responseTentang.text();
        setPesanApi(dataTentang);

        // Mengambil jumlah produk
        const responseProduk = await fetch(
          `${API_URL}/sepatu?limit=1`
        );

        if (!responseProduk.ok) {
          throw new Error('Gagal mengambil jumlah produk.');
        }

        const dataProduk = await responseProduk.json();

        setJumlahProduk(
          Number(dataProduk.meta?.total ?? dataProduk.data?.length ?? 0)
        );

        // Mengambil kategori
        const responseKategori = await fetch(
          `${API_URL}/kategori`
        );

        if (!responseKategori.ok) {
          throw new Error('Gagal mengambil kategori.');
        }

        const dataKategori = await responseKategori.json();

        const daftarKategori = Array.isArray(dataKategori.data)
          ? dataKategori.data
          : Array.isArray(dataKategori)
            ? dataKategori
            : [];

        setJumlahKategori(daftarKategori.length);

      } catch (err) {
        console.error('Kesalahan mengambil data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    ambilData();
  }, []);

  return (
    <div className="about-page">

      <main className="about-main">

        {/* BREADCRUMB */}
        <div className="about-breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <span>Tentang Kami</span>
        </div>

        {/* INFORMASI API */}
        {!loading && pesanApi && (
          <p className="api-response">
            {pesanApi}
          </p>
        )}

        {/* BAGIAN PERKENALAN */}
        <section className="about-hero">

          <div className="about-intro">

            <span className="about-label">
              TENTANG TAPAKE
            </span>

            <h1>
              Setiap langkah
              <br />
              dimulai dari
              <br />
              mengenal.
            </h1>

            <p className="about-lead">
              Ruang untuk memahami sepatu, bukan sekadar
              melihat tampilannya.
            </p>

            <p>
              TAPAKE adalah website informasi sepatu yang
              mempertemukan rasa ingin tahu dengan referensi
              produk dari supplier eksternal. Kami bukan
              produsen sepatu dan tidak menjual produk.
            </p>

            <p>
              Kami percaya informasi yang jelas membantu
              setiap orang mengenali pilihan yang sesuai
              dengan aktivitas, kebutuhan, dan karakter
              personalnya.
            </p>

          </div>

          <div className="about-hero-image">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=85"
              alt="Referensi sepatu untuk website Tapake"
            />
          </div>

        </section>

        {/* STATISTIK */}
        <section className="about-stats">

          <div className="stat-item">
            <strong>
              {loading ? '...' : jumlahKategori}
            </strong>

            <div>
              <h3>Kategori utama</h3>
              <p>Casual & Sport</p>
            </div>
          </div>

          <div className="stat-item">
            <strong>04</strong>

            <div>
              <h3>Referensi merek</h3>
              <p>Nike, Adidas, Puma, New Balance</p>
            </div>
          </div>

          <div className="stat-item">
            <strong>
              {loading ? '...' : jumlahProduk}
            </strong>

            <div>
              <h3>Produk dalam katalog</h3>
              <p>
                {loading
                  ? 'Memuat data produk...'
                  : 'Produk tersedia untuk dijelajahi'}
              </p>
            </div>
          </div>

        </section>

        {/* PESAN ERROR */}
        {!loading && error && (
          <p className="api-response">
            {error}
          </p>
        )}

        {/* PRINSIP TAPAKE */}
        <section className="about-principles">

          <h2>Yang kami utamakan</h2>

          <div className="principle-grid">

            <article className="principle-card">
              <span>01 / PRINSIP KAMI</span>

              <h3>Mengenal, bukan menjual.</h3>

              <p>
                Kami berfokus pada informasi. Tidak ada
                keranjang, pembayaran, atau transaksi
                pembelian di TAPAKE.
              </p>
            </article>

            <article className="principle-card">
              <span>02 / PRINSIP KAMI</span>

              <h3>Detail yang berarti.</h3>

              <p>
                Mulai dari material, siluet, hingga fungsi.
                Informasi disusun ringkas agar karakter
                setiap sepatu lebih mudah dipahami.
              </p>
            </article>

            <article className="principle-card">
              <span>03 / PRINSIP KAMI</span>

              <h3>Beragam sudut pandang.</h3>

              <p>
                Kami merangkum sepatu dari berbagai
                supplier eksternal agar kamu bisa
                menjelajahi lebih dari satu merek
                dan kategori.
              </p>
            </article>

          </div>

        </section>

        {/* REFERENSI MEREK */}
        <section className="about-brands">

          <div className="brands-description">
            <h2>Referensi lintas merek.</h2>

            <p>
              Produk dan merek merupakan milik masing-masing
              pemiliknya. TAPAKE tidak mewakili supplier.
            </p>
          </div>

          <div className="brand-list">
            <span>Nike</span>
            <span>Adidas</span>
            <span>Puma</span>
            <span>New Balance</span>
          </div>

        </section>

        {/* INFORMASI TRANSPARANSI */}
        <section className="about-notice">

          <span className="notice-icon">ⓘ</span>

          <div>
            <h3>Transparan tentang peran kami.</h3>

            <p>
              Konten TAPAKE bersifat referensi. Untuk
              informasi resmi terbaru, ketersediaan produk,
              atau pertanyaan pembelian, hubungi supplier
              yang bersangkutan secara langsung.
            </p>
          </div>

        </section>

        {/* KONTAK */}
        <section className="about-contact">

          <div>
            <h2>Punya pertanyaan atau masukan?</h2>

            <p>
              Bantu kami menjadikan informasi sepatu lebih
              jelas dan bermanfaat.
            </p>
          </div>

          <Link className="contact-button" to="/kontak">
            Hubungi kami <span>→</span>
          </Link>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="about-footer">

        <div className="footer-brand">
          <h2>TAPAKE®</h2>

          <p>
            Referensi sepatu untuk langkah yang lebih
            terarah. Kenali produk dari berbagai supplier,
            tanpa transaksi di sini.
          </p>
        </div>

        <div className="footer-column">
          <h3>JELAJAHI</h3>

          <Link to="/">Beranda</Link>
          <Link to="/katalog">Katalog</Link>
          <Link to="/katalog/casual">Casual</Link>
          <Link to="/katalog/sport">Sport</Link>
        </div>

        <div className="footer-column">
          <h3>TAPAKE</h3>

          <Link to="/tentang-kami">Tentang Kami</Link>
          <Link to="/kontak">Kontak</Link>
          <a href="mailto:halo@tapake.id">
            halo@tapake.id
          </a>
        </div>

        <div className="footer-column">
          <h3>BUKAN TOKO ONLINE</h3>

          <p>
            Informasi independen. Merek dan produk dimiliki
            oleh masing-masing pemiliknya.
          </p>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 TAPAKE. Ruang informasi sepatu.
          </span>

          <span>
            Dibuat untuk mengenal, bukan membeli.
          </span>
        </div>

      </footer>

    </div>
  );
}

export default TentangKami;
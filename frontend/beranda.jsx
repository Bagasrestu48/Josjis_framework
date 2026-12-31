import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./beranda.css";

import nbImage from "../assets/NB_1.jpeg";
import pmImage from "../assets/PUMA_6.jpg";
import pummaImage from "../assets/PUMA_5.jpg";

const API_URL = "http://localhost:3000/api";
const SERVER_URL = "http://localhost:3000";

// Mengubah alamat gambar dari backend
function getImageUrl(gambar) {
  if (!gambar) return "";

  if (
    gambar.startsWith("http://") ||
    gambar.startsWith("https://")
  ) {
    return gambar;
  }

  return `${SERVER_URL}${gambar.startsWith("/") ? "" : "/"}${gambar}`;
}

const Beranda = () => {
  const [produk, setProduk] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil produk terbaru dari database PostgreSQL
  useEffect(() => {
    const ambilProdukTerbaru = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/sepatu?limit=4`
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil produk terbaru.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(
            result.message || "Data produk tidak berhasil dimuat."
          );
        }

        setProduk(result.data || []);
      } catch (err) {
        console.error("Kesalahan mengambil produk:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    ambilProdukTerbaru();
  }, []);

  return (
    <div className="landing-page">

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-text-card">
          <span className="hero-subtitle">
            REFERENSI SEPATU FOKUS 2026
          </span>

          <h1 className="hero-title">
            Kenali sepatu.<br />
            Temukan<br />
            karaktermu.
          </h1>

          <p className="hero-description">
            Dari kebutuhan sehari-hari hingga performa olahraga.
            Jelajahi informasi sepatu pilihan dari berbagai
            supplier dalam satu tempat.
          </p>

          <div className="hero-footer-note">
            INDEPENDEN, INFORMATIF, TANPA TRANSAKSI.
          </div>
        </div>

        <div className="hero-image-card">
          <img src={nbImage} alt="Sepatu New Balance" />
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="categories-section">
        <div className="section-header">
          <h2>Dua cara melangkah.</h2>
          <span className="section-meta">
            Ramah kategorinya ↗
          </span>
        </div>

        <div className="categories-grid">

          {/* Kategori Casual */}
          <Link
            to="/katalog/casual"
            className="category-card"
          >
            <div className="category-image">
              <img src={pmImage} alt="Casual Shoes" />
            </div>

            <div className="category-content">
              <div>
                <span className="card-number">
                  01 / UNTUK SETIAP HARI
                </span>

                <h3>Casual</h3>

                <p>Siluet klasik. Karakter personal.</p>
              </div>
            </div>
          </Link>

          {/* Kategori Sport */}
          <Link
            to="/katalog/sport"
            className="category-card"
          >
            <div className="category-image">
              <img src={pummaImage} alt="Sport Shoes" />
            </div>

            <div className="category-content">
              <div>
                <span className="card-number">
                  02 / UNTUK TERUS BERGERAK
                </span>

                <h3>Sport</h3>

                <p>Teknologi yang mengikuti ritmemu.</p>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* LATEST PRODUCTS SECTION */}
      <section className="products-section">
        <div className="section-header">
          <h2>Produk Terbaru</h2>

          <Link to="/katalog" className="link-all">
            Lihat semua produk ↗
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <p>Memuat produk terbaru...</p>
        )}

        {/* Error */}
        {!loading && error && (
          <p>
            {error}
            <br />
            Pastikan backend dan database sudah berjalan.
          </p>
        )}

        {/* Data produk dari database */}
        {!loading && !error && (
          <>
            <div className="products-grid">
              {produk.map((item) => (
                <Link
                  to={`/katalog/${(item.kategori || "").toLowerCase()}/detail/${item.id_sepatu}`}
                  className="product-card"
                  key={item.id_sepatu}
                  style={{
                    textDecoration: "none",
                    color: "inherit"
                  }}
                >
                  <div className="product-image">
                    {item.gambar ? (
                      <img
                        src={getImageUrl(item.gambar)}
                        alt={item.nama_produk}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <span>Gambar belum tersedia</span>
                    )}
                  </div>

                  <div className="product-info">
                    <div className="product-brand-cat">
                      <span>
                        {item.warna || "Warna tidak tersedia"}
                      </span>

                      <span className="cat-badge">
                        {item.kategori}
                      </span>
                    </div>

                    <h4>{item.nama_produk}</h4>

                    <p className="product-spec">
                      Rp{" "}
                      {Number(item.harga || 0).toLocaleString("id-ID")}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {produk.length === 0 && (
              <p>Belum ada produk yang tersedia.</p>
            )}
          </>
        )}
      </section>

      {/* ABOUT BANNER AND FOOTER */}
      <div className="footer-combined-section">

        {/* ABOUT BANNER */}
        <div className="about-banner-inner">
          <div className="about-left">
            <h2>
              Bukan sekadar tampilan.<br />
              Kenali cerita di balik sepatu.
            </h2>
          </div>

          <div className="about-right">
            <p>
              TAPAKE adalah website informasi sepatu dari supplier
              eksternal, bukan produsen atau toko online. Kami
              membantu kamu memahami karakter, material, dan
              fungsi setiap produk.
            </p>
          </div>
        </div>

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

    </div>
  );
};

export default Beranda;
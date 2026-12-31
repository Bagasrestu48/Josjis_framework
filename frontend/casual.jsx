import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Casual.css';

const API_URL = 'http://localhost:3000/api';

export default function Casual() {
  const [shoes, setShoes] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState('Semua supplier');
  const [sortBy, setSortBy] = useState('pilihan');

  useEffect(() => {
    const fetchCasualShoes = async () => {
      try {
        const response = await fetch(`${API_URL}/sepatu?limit=100`);

        if (!response.ok) {
          throw new Error('Gagal mengambil data sepatu');
        }

        const result = await response.json();

        // Mengambil data sepatu dari response backend
        const data = result.data || [];

        // Filter hanya kategori Casual
        const casualProducts = data.filter(
          (shoe) => shoe.kategori?.toLowerCase() === 'casual'
        );

        setShoes(casualProducts);
      } catch (error) {
        console.error('Gagal mengambil data Casual:', error);
      }
    };

    fetchCasualShoes();
  }, []);

  // Daftar supplier berdasarkan data dari database
  const suppliers = [
    'Semua supplier',
    ...new Set(
      shoes
        .map((shoe) => shoe.nama_supplier)
        .filter(Boolean)
    )
  ];

  // Filter supplier dan pengurutan produk
  const filteredShoes = shoes
    .filter((shoe) => {
      if (selectedSupplier === 'Semua supplier') return true;

      return (
        shoe.nama_supplier?.toLowerCase() ===
        selectedSupplier.toLowerCase()
      );
    })
    .sort((a, b) => {
      if (sortBy === 'nama-az') {
        return (a.nama_produk || '').localeCompare(b.nama_produk || '');
      }

      if (sortBy === 'nama-za') {
        return (b.nama_produk || '').localeCompare(a.nama_produk || '');
      }

      return 0;
    });

  return (
    <div className="casual-page">
      
      {/* Main Container */}
      <div className="casual-container">
        {/* Breadcrumb */}
        <div className="casual-breadcrumb">
          <Link to="/">Beranda</Link> / <Link to="/katalog">Katalog</Link> / <span>Casual</span>
        </div>

        {/* Hero Banner Hijau */}
        <section className="casual-hero-banner">
          <div className="casual-hero-left">
            <span className="casual-hero-tag">KOLEKSI SEHARI-HARI</span>
            <h1>Casual Collection</h1>
            <p>
              Untuk rutinitas yang tidak pernah sama. Kenali sepatu dengan siluet ikonis,
              material pilihan, dan karakter yang mudah dipadukan.
            </p>
          </div>

          <div className="casual-hero-right">
            <img
              src="https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80"
              alt="Casual shoes collection"
            />
          </div>
        </section>

        {/* Konten Utama: Sidebar Kiri + Grid Produk Kanan */}
        <div className="casual-content-grid">
          {/* Sidebar Supplier */}
          <aside className="casual-sidebar">
            <div className="sidebar-box">
              <div className="sidebar-title">Supplier</div>
              <ul className="supplier-list">
                {suppliers.map((sup) => (
                  <li key={sup}>
                    <button
                      type="button"
                      className={`supplier-btn ${selectedSupplier === sup ? 'active' : ''}`}
                      onClick={() => setSelectedSupplier(sup)}
                    >
                      {sup}
                    </button>
                  </li>
                ))}
              </ul>

              <Link to="/katalog/sport" className="sport-switch-link">
                Sport Collection
              </Link>

              <div className="sidebar-note">
                <h4>Kenali sebelum memilih.</h4>
                <p>
                  Buka detail produk untuk melihat deskripsi, material, dan spesifikasinya.
                </p>
              </div>
            </div>
          </aside>

          {/* Kolom Kanan: Info Bar + Grid Sepatu */}
          <div className="casual-catalog-col">
            <div className="catalog-meta-bar">
              <span>
                {filteredShoes.length} produk / {selectedSupplier}
              </span>

              <div className="sort-control">
                <label htmlFor="casualSortSelect">Urutkan:</label>
                <select
                  id="casualSortSelect"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="pilihan">Pilihan TAPAKE</option>
                  <option value="nama-az">Nama (A–Z)</option>
                  <option value="nama-za">Nama (Z–A)</option>
                </select>
              </div>
            </div>

            <div className="casual-shoes-grid">
              {filteredShoes.map((shoe) => (
                <Link
                  to={`/katalog/casual/detail/${shoe.id_sepatu}`}
                  className="casual-card"
                  key={shoe.id_sepatu}
                >
                  <div className="casual-card-image">
                    {shoe.gambar ? (
                      <img src={shoe.gambar} alt={shoe.nama_produk} />
                    ) : (
                      <span className="shoe-placeholder-label">
                        {shoe.nama_produk}
                      </span>
                    )}
                  </div>

                  <div className="casual-card-body">
                    <div className="card-top-meta">
                      <span className="card-supplier">
                        {shoe.nama_supplier || 'Supplier'}
                      </span>
                      <span className="card-category">
                        {shoe.kategori || 'Casual'}
                      </span>
                    </div>

                    <div className="card-title-row">
                      <h3>{shoe.nama_produk}</h3>
                      <span className="card-arrow">→</span>
                    </div>

                    <p className="card-spec">
                      {shoe.warna || 'Informasi warna belum tersedia'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="catalog-bottom-bar">
              <span>
                Menampilkan {filteredShoes.length} dari {shoes.length} produk
              </span>
              <span className="page-indicator">1</span>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <section className="info-transaction-banner">
          <span className="info-icon">ⓘ</span>
          <div>
            <strong>Informasi, bukan transaksi.</strong>
            <p>
              TAPAKE merangkum informasi produk dari supplier eksternal. Ketersediaan, harga,
              dan pembelian dapat dikonfirmasi langsung kepada supplier terkait.
            </p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="casual-footer">
        <div className="footer-main-grid">
          <div className="footer-brand-col">
            <h3>TAPAKE<sup>®</sup></h3>
            <p>
              Referensi sepatu untuk langkah yang lebih terarah. Kenali produk dari
              berbagai supplier, tanpa transaksi di sini.
            </p>
          </div>

          <div className="footer-links-col">
            <span className="footer-heading">JELAJAHI</span>
            <Link to="/">Beranda</Link>
            <Link to="/katalog">Katalog</Link>
            <Link to="/katalog/casual">Casual</Link>
            <Link to="/katalog/sport">Sport</Link>
          </div>

          <div className="footer-links-col">
            <span className="footer-heading">TAPAKE</span>
            <Link to="/tentang-kami">Tentang Kami</Link>
            <Link to="/kontak">Kontak</Link>
            <a href="mailto:halo@tapake.id">halo@tapake.id</a>
          </div>

          <div className="footer-info-col">
            <span className="footer-heading">BUKAN TOKO ONLINE</span>
            <p>
              Informasi independen. Merek dan produk dimiliki oleh masing-masing
              pemiliknya.
            </p>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 TAPAKE. Ruang informasi sepatu.</span>
          <span>Dibuat untuk mengenal, bukan membeli.</span>
        </div>
      </footer>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./katalog.css";

const API_URL = "http://localhost:3000/api";
const SERVER_URL = "http://localhost:3000";

// Mengubah alamat gambar dari backend agar bisa ditampilkan di frontend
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

export default function Katalog() {
  const [produk, setProduk] = useState([]);
  const [pencarian, setPencarian] = useState("");
  const [kategori, setKategori] = useState("Semua");
  const [urutan, setUrutan] = useState("default");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mengambil data produk dari database PostgreSQL
  useEffect(() => {
    const ambilProduk = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/sepatu?limit=100`);

        if (!response.ok) {
          throw new Error("Gagal mengambil data produk dari server.");
        }

        const result = await response.json();

        if (!result.success) {
          throw new Error(result.message || "Data produk gagal dimuat.");
        }

        setProduk(result.data || []);
      } catch (err) {
        console.error("Kesalahan mengambil produk:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    ambilProduk();
  }, []);

  // Filter dan pencarian produk
  const hasilFilter = produk
    .filter((item) => {
      const kataKunci = pencarian.toLowerCase();

      const namaProduk = (item.nama_produk || "").toLowerCase();
      const warnaProduk = (item.warna || "").toLowerCase();
      const kategoriProduk = (item.kategori || "").toLowerCase();

      const cocokPencarian =
        namaProduk.includes(kataKunci) ||
        warnaProduk.includes(kataKunci);

      const cocokKategori =
        kategori === "Semua" ||
        kategoriProduk === kategori.toLowerCase();

      return cocokPencarian && cocokKategori;
    })
    .sort((a, b) => {
      if (urutan === "nama") {
        return (a.nama_produk || "").localeCompare(
          b.nama_produk || ""
        );
      }

      if (urutan === "harga_asc") {
        return Number(a.harga || 0) - Number(b.harga || 0);
      }

      if (urutan === "harga_desc") {
        return Number(b.harga || 0) - Number(a.harga || 0);
      }

      return Number(a.id_sepatu || 0) - Number(b.id_sepatu || 0);
    });

  function resetFilter() {
    setPencarian("");
    setKategori("Semua");
    setUrutan("default");
  }

  return (
    <div className="katalog-page">
      <main className="katalog-main">
        <div className="katalog-breadcrumb">
          <Link to="/">Beranda</Link> / Katalog
        </div>

        <section className="katalog-intro">
          <div>
            <span className="katalog-label">
              REFERENSI / SEMUA KOLEKSI
            </span>

            <h1>Satu tempat. Banyak karakter.</h1>

            <p>
              Jelajahi referensi sepatu casual dan sport.
              Temukan informasi produk yang relevan untuk langkahmu.
            </p>
          </div>

          <span className="katalog-total">
            {hasilFilter.length} PRODUK TERSEDIA
          </span>
        </section>

        <section className="katalog-filter">
          <div className="filter-search">
            <label htmlFor="cari-sepatu">CARI PRODUK</label>

            <input
              id="cari-sepatu"
              type="text"
              placeholder="Cari nama sepatu atau warna..."
              value={pencarian}
              onChange={(e) => setPencarian(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="filter-kategori">KATEGORI</label>

            <select
              id="filter-kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
            >
              <option value="Semua">Semua kategori</option>
              <option value="Casual">Casual</option>
              <option value="Sport">Sport</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="filter-urutan">URUTKAN</label>

            <select
              id="filter-urutan"
              value={urutan}
              onChange={(e) => setUrutan(e.target.value)}
            >
              <option value="default">Pilihan TAPAKE</option>
              <option value="nama">Nama A–Z</option>
              <option value="harga_asc">Harga terendah</option>
              <option value="harga_desc">Harga tertinggi</option>
            </select>
          </div>

          <div className="filter-tabs">
            <button
              type="button"
              className={kategori === "Semua" ? "aktif" : ""}
              onClick={() => setKategori("Semua")}
            >
              Semua ({produk.length})
            </button>

            <button
              type="button"
              className={kategori === "Casual" ? "aktif" : ""}
              onClick={() => setKategori("Casual")}
            >
              Casual
            </button>

            <button
              type="button"
              className={kategori === "Sport" ? "aktif" : ""}
              onClick={() => setKategori("Sport")}
            >
              Sport
            </button>

            <button
              type="button"
              className="reset-filter"
              onClick={resetFilter}
            >
              Reset filter
            </button>
          </div>
        </section>

        <div className="katalog-result-row">
          <p>
            Menampilkan {hasilFilter.length} dari {produk.length} produk
          </p>

          <span>Pilih produk untuk melihat referensi lebih lanjut.</span>
        </div>

        {loading && (
          <div className="katalog-empty">
            Memuat produk...
          </div>
        )}

        {!loading && error && (
          <div className="katalog-empty">
            {error}
            <p>Pastikan server backend dan database sudah berjalan.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <section className="katalog-grid">
              {hasilFilter.map((item) => {
                const kategoriSlug = (item.kategori || "").toLowerCase();

                return (
                  <Link
                    to={`/katalog/${kategoriSlug}/detail/${item.id_sepatu}`}
                    className="katalog-card"
                    key={item.id_sepatu}
                    style={{
                      textDecoration: "none",
                      color: "inherit"
                    }}
                  >
                    <div className="katalog-image">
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

                    <div className="katalog-card-info">
                      <div className="katalog-card-meta">
                        <span>
                          {item.warna || "Warna tidak tersedia"}
                        </span>

                        <span>{item.kategori}</span>
                      </div>

                      <h2>{item.nama_produk}</h2>

                      <p>
                        Rp{" "}
                        {Number(item.harga || 0).toLocaleString("id-ID")}
                      </p>

                      <div className="katalog-card-bottom">
                        <span>Referensi produk</span>
                        <span className="katalog-arrow">↗</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </section>

            {hasilFilter.length === 0 && (
              <div className="katalog-empty">
                Produk tidak ditemukan. Coba kata kunci lain.
              </div>
            )}
          </>
        )}

        <div className="katalog-notice">
          <strong>ⓘ Informasi, bukan transaksi.</strong>

          <p>
            TAPAKE menyajikan informasi produk sebagai referensi.
            Ketersediaan, harga, dan pembelian dapat dikonfirmasi
            langsung kepada supplier terkait.
          </p>
        </div>
      </main>

      <footer className="katalog-footer">
        <div className="katalog-footer-main">
          <div className="katalog-footer-brand">
            <h2>TAPAKE®</h2>

            <p>
              Referensi sepatu untuk langkah yang lebih terarah.
              Kenali ragam dan karakter sepatu, temukan referensi
              sesuai kebutuhanmu.
            </p>
          </div>

          <div className="katalog-footer-column">
            <h3>JELAJAHI</h3>
            <Link to="/">Beranda</Link>
            <Link to="/katalog">Katalog</Link>
            <Link to="/katalog/casual">Casual</Link>
            <Link to="/katalog/sport">Sport</Link>
          </div>

          <div className="katalog-footer-column">
            <h3>TAPAKE</h3>
            <Link to="/tentang-kami">Tentang Kami</Link>
            <Link to="/kontak">Kontak</Link>
            <a href="mailto:halo@tapake.id">halo@tapake.id</a>
          </div>

          <div className="katalog-footer-column">
            <h3>INFORMASI WEBSITE</h3>
            <p>Referensi independen</p>
            <p>Informasi produk pilihan</p>
            <p>Kami tidak menjual sepatu secara langsung.</p>
          </div>
        </div>

        <div className="katalog-footer-bottom">
          <p>© 2026 TAPAKE. Semua hak dilindungi.</p>
          <p>Informasi untuk langkahmu.</p>
        </div>
      </footer>
    </div>
  );
}
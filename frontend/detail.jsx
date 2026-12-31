
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./detail.css";

const API_URL = "http://localhost:3000/api";
const SERVER_URL = "http://localhost:3000";

const getImageUrl = (gambar) => {
  if (!gambar) return "";

  if (gambar.startsWith("http://") || gambar.startsWith("https://")) {
    return gambar;
  }

  return `${SERVER_URL}${gambar.startsWith("/") ? "" : "/"}${gambar}`;
};

function Detail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/sepatu/${id}`);
        const result = await response.json();

        if (!response.ok || !result.success || !result.data) {
          throw new Error(result.message || "Produk tidak ditemukan.");
        }

        const data = result.data;

        setProduct({
          id: data.id_sepatu,
          name: data.nama_produk,
          category: data.kategori,
          price: data.harga,
          size: data.ukuran,
          color: data.warna,
          image: getImageUrl(data.gambar),
          description: data.deskripsi,
          supplier: data.nama_supplier || "-"
        });
      } catch (err) {
        setError(err.message || "Gagal mengambil data produk.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/sepatu?limit=100`);
        const result = await response.json();

        if (!response.ok || !result.success) return;

        const products = (result.data || []).filter(
          (item) =>
            String(item.id_sepatu) !== String(id) &&
            item.kategori === product?.category
        );

        setRelatedProducts(products.slice(0, 4));
      } catch (err) {
        console.error("Gagal mengambil produk terkait:", err);
      }
    };

    if (product) {
      fetchRelatedProducts();
    }
  }, [id, product]);

  if (loading) {
    return <div className="detail-container">Memuat produk...</div>;
  }

  if (error || !product) {
    return (
      <div className="detail-container">
        <p>{error || "Produk tidak ditemukan."}</p>
        <Link to="/katalog">Kembali ke Katalog</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="detail-container">

        <div className="detail-breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <Link to="/katalog">Katalog</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="detail-content">

          {/* FOTO PRODUK SATU SAJA */}
          <div className="detail-gallery-col">
            <div className="detail-main-image">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                />
              ) : (
                <span className="detail-img-placeholder">
                  Gambar belum tersedia
                </span>
              )}
            </div>

            <p className="detail-gallery-note">
              Foto referensi produk.
            </p>
          </div>

          {/* INFORMASI PRODUK */}
          <div className="detail-info-col">
            <p className="detail-category">{product.category}</p>

            <h1 className="detail-title">{product.name}</h1>

            <h2 className="detail-price">
              Rp {Number(product.price || 0).toLocaleString("id-ID")}
            </h2>

            <div className="detail-description">
              <h3>Deskripsi Produk</h3>
              <p>{product.description || "Belum ada deskripsi produk."}</p>
            </div>

            <div className="detail-specifications">
              <h3>Informasi Produk</h3>

              <div className="detail-spec-row">
                <span>Kategori</span>
                <span>{product.category}</span>
              </div>

              <div className="detail-spec-row">
                <span>Ukuran</span>
                <span>{product.size}</span>
              </div>

              <div className="detail-spec-row">
                <span>Warna</span>
                <span>{product.color}</span>
              </div>

              <div className="detail-spec-row">
                <span>Supplier</span>
                <span>{product.supplier}</span>
              </div>
            </div>

            <p className="detail-notice">
              Informasi produk ini disediakan sebagai referensi,
              bukan untuk transaksi pembelian.
            </p>

            <Link to="/katalog" className="detail-back-button">
              Kembali ke Katalog
            </Link>
          </div>
        </div>

        {/* PRODUK TERKAIT */}
        {relatedProducts.length > 0 && (
          <section className="detail-related">
            <h2>Produk Lainnya</h2>

            <div className="detail-related-grid">
              {relatedProducts.map((item) => (
                <Link
                  to={`/katalog/${String(item.kategori).toLowerCase()}/detail/${item.id_sepatu}`}
                  className="detail-related-card"
                  key={item.id_sepatu}
                >
                  <div className="detail-related-image">
                    {item.gambar ? (
                      <img
                        src={getImageUrl(item.gambar)}
                        alt={item.nama_produk}
                      />
                    ) : (
                      <span>Gambar belum tersedia</span>
                    )}
                  </div>

                  <h3>{item.nama_produk}</h3>

                  <p>
                    Rp {Number(item.harga || 0).toLocaleString("id-ID")}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

export default Detail;

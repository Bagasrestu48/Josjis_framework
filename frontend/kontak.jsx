import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Kontak.css';

const API_URL = 'http://localhost:3000/api';

export default function Kontak() {
  const [kontak, setKontak] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const ambilKontak = async () => {
      try {
        const response = await fetch(`${API_URL}/kontak`);

        if (!response.ok) {
          throw new Error('Gagal mengambil informasi kontak.');
        }

        const result = await response.json();
        setKontak(result.data || result);

      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    ambilKontak();
  }, []);

  return (
    <div className="kontak-page">

      {/* HEADER */}
      <div className="kontak-header-section">
        <span className="breadcrumb">
          <Link to="/">Beranda</Link> / Kontak
        </span>

        <span className="sub-tag">
          KONTAK / MARI TERHUBUNG
        </span>

        <h1>Ada yang ingin kamu ketahui?</h1>

        <p>
          Temukan informasi kontak TAPAKE untuk mengenal
          lebih dekat dan mendapatkan informasi seputar
          website kami.
        </p>
      </div>

      {/* INFORMASI KONTAK */}
      <div className="kontak-main-container">

        <div className="kontak-info-box">
          <h2>Informasi kontak TAPAKE.</h2>

          {loading ? (
            <p>Memuat informasi kontak...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <>
              <div className="info-group">
                <span className="info-label">EMAIL</span>
                <span className="info-value">
                  {kontak?.email || 'halo@tapake.id'}
                </span>
              </div>

              <div className="info-group">
                <span className="info-label">INSTAGRAM</span>
                <span className="info-value">
                  {kontak?.instagram || '@tapake.info'}
                </span>
              </div>

              <div className="info-group">
                <span className="info-label">LOKASI REDAKSI</span>
                <span className="info-value">
                  {kontak?.lokasi || 'Jakarta, Indonesia'}
                </span>
              </div>

              <div className="info-group">
                <span className="info-label">WAKTU OPERASIONAL</span>
                <span className="info-value">
                  {kontak?.waktu_respon || 'Senin–Jumat, 09.00-17.00 WIB'}
                </span>
              </div>
            </>
          )}

          <p className="footer-note">
            TAPAKE merupakan website informasi dan referensi
            sepatu, bukan toko online. Untuk informasi
            ketersediaan, harga, dan pembelian produk,
            silakan menghubungi supplier terkait.
          </p>
        </div>

      </div>

      {/* FAQ */}
      <div className="faq-section">

        <div className="faq-title-col">
          <span className="faq-sub">
            INFORMASI UMUM
          </span>

          <h3>Hal yang perlu diketahui.</h3>
        </div>

        <div className="faq-list-col">

          <div className="faq-item">
            <h4>Apakah TAPAKE merupakan toko online?</h4>
            <p>
              Tidak. TAPAKE merupakan website informasi
              dan referensi sepatu, bukan platform transaksi
              jual beli.
            </p>
          </div>

          <div className="faq-item">
            <h4>Dari mana informasi produk diperoleh?</h4>
            <p>
              Informasi produk berasal dari referensi
              supplier dan merek sepatu yang ditampilkan
              dalam katalog TAPAKE.
            </p>
          </div>

          <div className="faq-item">
            <h4>Bagaimana jika ingin membeli produk?</h4>
            <p>
              Pengunjung dapat menghubungi supplier terkait
              untuk memperoleh informasi lebih lanjut
              mengenai produk.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
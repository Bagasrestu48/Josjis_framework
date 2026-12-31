import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

// Alamat API backend TAPAKE
const API_URL = "http://localhost:3000/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // Proses login admin melalui backend
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Username atau password salah."
        );
      }

      // Mengambil JWT token dari respons backend
      const token = result.token || result.data?.token;

      if (!token) {
        throw new Error("Token login tidak ditemukan dari server.");
      }

      // Menyimpan token untuk autentikasi admin
      localStorage.setItem("token", token);

      // Login berhasil
      navigate("/admin/dashboard");

    } catch (err) {
      console.error("Kesalahan login:", err);
      setError(err.message || "Terjadi kesalahan saat login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* Bagian Kiri */}
      <div className="login-left">
        <div className="login-brand">
          <h2></h2>
        </div>

        <div className="login-intro">
          <span></span>
          <h1>
            Every detail.<br />
            One clear source.
          </h1>
          <p>
            Temukan informasi sepatu dengan lebih mudah
            dan kenali setiap detail dari pilihanmu.
          </p>
        </div>

        

        <div className="login-caption">
          <p>Explore every detail, discover every step.</p>
        </div>
      </div>

      {/* Bagian Kanan */}
      <div className="login-right">
        <div className="login-form-container">

          <span className="login-label">
            WEBSITE INFORMASI SEPATU
          </span>

          <h1>Admin Login</h1>

          <p className="login-description">
            Masuk untuk mengelola website dan informasi
            produk TAPAKE.
          </p>

          <form onSubmit={handleLogin}>

            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="forgot-password">
              <a href="#" onClick={(e) => e.preventDefault()}>
                Lupa password?
              </a>
            </div>

            {/* Pesan error login */}
            {error && (
              <p style={{ color: "red", marginBottom: "15px" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "MEMPROSES..." : "LOGIN"}
            </button>

          </form>

          <p className="login-note">
            Halaman ini khusus untuk administrator TAPAKE.
          </p>

        </div>
      </div>

      {/* Footer */}
      <footer className="login-footer">

        <div className="footer-brand">
          <h2>TAPAKE®</h2>
          <p>
            Temukan informasi sepatu melalui satu sumber
            yang jelas dan terpercaya.
          </p>
        </div>

        <div className="footer-column">
          <h4>HALAMAN</h4>
          <span>Beranda</span>
          <span>Katalog</span>
          <span>Tentang Kami</span>
          <span>Kontak</span>
        </div>

        <div className="footer-column">
          <h4>INFORMASI</h4>
          <span>Informasi Produk</span>
          <span>Kategori Sepatu</span>
          <span>Panduan</span>
        </div>

        <div className="footer-column">
          <h4>HUBUNGI KAMI</h4>
          <span>halo@tapake.id</span>
          <span>Indonesia</span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TAPAKE. All Rights Reserved.</span>
          <span>Every detail. One clear source.</span>
        </div>

      </footer>

    </div>
  );
}

export default Login;
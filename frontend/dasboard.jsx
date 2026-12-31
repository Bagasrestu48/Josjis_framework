import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./dasboard.css";

const API_URL = "http://localhost:3000/api";
const SERVER_URL = "http://localhost:3000";

export default function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [shoes, setShoes] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  const [dashboardStats, setDashboardStats] = useState({
    total_sepatu: 0,
    total_supplier: 0,
    total_kategori: 0,
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [selectedShoe, setSelectedShoe] = useState(null);
  const [isAddMode, setIsAddMode] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    supplier: "",
    category: "Casual",
    price: "",
    description: "",
    imageName: "",
    ukuran: "",
    warna: "",
  });

  // Mengubah path gambar menjadi URL yang bisa ditampilkan
  const getImageUrl = (gambar) => {
    if (!gambar) return "";

    if (gambar.startsWith("http://") || gambar.startsWith("https://")) {
      return gambar;
    }

    return `${SERVER_URL}${gambar.startsWith("/") ? "" : "/"}${gambar}`;
  };

  // Mengambil token login
  const getToken = () => {
    return localStorage.getItem("token");
  };

  // Komunikasi dengan backend
  const apiRequest = async (endpoint, options = {}) => {
    const token = getToken();

    if (!token) {
      navigate("/login");
      throw new Error("Sesi login tidak ditemukan. Silakan login kembali.");
    }

    const headers = {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    };

    // Jangan memasang Content-Type JSON jika mengirim FormData.
    // Browser akan mengatur multipart/form-data secara otomatis.
    if (!(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await response.json();

    if (response.status === 401 || response.status === 403) {
      localStorage.removeItem("token");
      navigate("/login");
      throw new Error("Sesi login berakhir. Silakan login kembali.");
    }

    if (!response.ok || result.success === false) {
      throw new Error(result.message || "Terjadi kesalahan pada server.");
    }

    return result;
  };

  // Mengambil data Dashboard
  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [shoeResult, supplierResult, statsResult] = await Promise.all([
        apiRequest("/admin/sepatu"),
        apiRequest("/admin/supplier"),
        apiRequest("/admin/dashboard"),
      ]);

      const shoeData = Array.isArray(shoeResult.data)
        ? shoeResult.data
        : [];

      const supplierData = Array.isArray(supplierResult.data)
        ? supplierResult.data
        : [];

      setShoes(shoeData);
      setSuppliers(supplierData);

      setDashboardStats(
        statsResult.data || {
          total_sepatu: shoeData.length,
          total_supplier: supplierData.length,
          total_kategori: 0,
        }
      );

      if (shoeData.length > 0) {
        const shoe = shoeData[0];

        setSelectedShoe(shoe);

        setFormData({
          name: shoe.nama_produk || "",
          supplier: String(shoe.id_supplier || ""),
          category: shoe.kategori || "Casual",
          price: shoe.harga ?? "",
          description: shoe.deskripsi || "",
          imageName: shoe.gambar || "",
          ukuran: shoe.ukuran || "",
          warna: shoe.warna || "",
        });

        setImagePreview(getImageUrl(shoe.gambar));
      } else {
        setSelectedShoe(null);
        setImagePreview("");
      }

      setSelectedImage(null);
    } catch (err) {
      console.error("Gagal mengambil data dashboard:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  // Filter data sepatu
  const filteredShoes = shoes.filter((shoe) => {
    const nama = (shoe.nama_produk || "").toLowerCase();
    const supplier = (shoe.nama_supplier || "").toLowerCase();

    const matchSearch =
      nama.includes(searchTerm.toLowerCase()) ||
      supplier.includes(searchTerm.toLowerCase());

    const matchCategory =
      filterCategory === "All" ||
      shoe.kategori === filterCategory;

    return matchSearch && matchCategory;
  });

  // Memilih sepatu untuk diedit
  const handleEditClick = (shoe) => {
    setIsAddMode(false);
    setSelectedShoe(shoe);
    setSelectedImage(null);

    setFormData({
      name: shoe.nama_produk || "",
      supplier: String(shoe.id_supplier || ""),
      category: shoe.kategori || "Casual",
      price: shoe.harga ?? "",
      description: shoe.deskripsi || "",
      imageName: shoe.gambar || "",
      ukuran: shoe.ukuran || "",
      warna: shoe.warna || "",
    });

    setImagePreview(getImageUrl(shoe.gambar));

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setMessage("");
    setError("");
  };

  // Mode tambah sepatu
  const handleAddNewMode = () => {
    setIsAddMode(true);
    setSelectedShoe(null);
    setSelectedImage(null);
    setImagePreview("");

    setFormData({
      name: "",
      supplier: suppliers.length > 0
        ? String(suppliers[0].id_supplier)
        : "",
      category: "Casual",
      price: "",
      description: "",
      imageName: "",
      ukuran: "",
      warna: "",
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setMessage("");
    setError("");
  };

  // Membuka pilihan gambar dari komputer
  const handleChangeImage = () => {
    fileInputRef.current?.click();
  };

  // Memilih file gambar
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("File harus berupa gambar.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Ukuran gambar maksimal 5 MB.");
      e.target.value = "";
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));

    setFormData((prev) => ({
      ...prev,
      imageName: file.name,
    }));

    setError("");
    setMessage("");
  };

  // Menyimpan data sepatu
  const handleSaveShoe = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (!formData.supplier) {
        throw new Error("Silakan pilih supplier terlebih dahulu.");
      }

      if (!isAddMode && !selectedShoe) {
        throw new Error("Pilih sepatu yang ingin diedit.");
      }

      if (isAddMode && !selectedImage) {
        throw new Error("Silakan pilih gambar sepatu terlebih dahulu.");
      }

      if (!isAddMode && !selectedImage && !formData.imageName) {
        throw new Error("Gambar sepatu wajib diisi.");
      }

      const dataSepatu = new FormData();

      dataSepatu.append("nama_produk", formData.name);
      dataSepatu.append("kategori", formData.category);

      // Backend memvalidasi harga sebagai bilangan bulat.
      dataSepatu.append(
        "harga",
        formData.price === "" ? "0" : String(Number(formData.price))
      );

      dataSepatu.append("ukuran", formData.ukuran);
      dataSepatu.append("warna", formData.warna);
      dataSepatu.append("deskripsi", formData.description);
      dataSepatu.append("id_supplier", String(Number(formData.supplier)));

      if (selectedImage) {
        dataSepatu.append("gambar_file", selectedImage);
      } else {
        // Saat edit tanpa mengganti gambar, gunakan gambar lama.
        dataSepatu.append("gambar", formData.imageName);
      }

      if (isAddMode) {
        await apiRequest("/admin/sepatu", {
          method: "POST",
          body: dataSepatu,
        });

        setMessage("Sepatu berhasil ditambahkan.");
      } else {
        await apiRequest(`/admin/sepatu/${selectedShoe.id_sepatu}`, {
          method: "PUT",
          body: dataSepatu,
        });

        setMessage("Data sepatu berhasil diperbarui.");
      }

      setSelectedImage(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      await fetchDashboard();
      setIsAddMode(false);
    } catch (err) {
      console.error("Gagal menyimpan sepatu:", err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // Menghapus sepatu
  const handleDeleteShoe = async (id) => {
    const konfirmasi = window.confirm(
      "Apakah kamu yakin ingin menghapus sepatu ini?"
    );

    if (!konfirmasi) return;

    try {
      setError("");
      setMessage("");

      await apiRequest(`/admin/sepatu/${id}`, {
        method: "DELETE",
      });

      setMessage("Sepatu berhasil dihapus.");

      await fetchDashboard();
      setIsAddMode(false);
    } catch (err) {
      console.error("Gagal menghapus sepatu:", err);
      setError(err.message);
    }
  };

  // Logout admin
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="dash-sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <h2>
              TAPAKE<sup>®</sup>
            </h2>
            <span>ADMIN PANEL</span>
          </div>

          <div className="sidebar-menu">
            <span className="menu-group-label">WORKSPACE</span>

            <button className="menu-item active" type="button">
              Shoe Management
            </button>

            <span className="menu-stat">
              {dashboardStats.total_sepatu} SHOES ·{" "}
              {dashboardStats.total_supplier} SUPPLIERS
            </span>

            <button
              className="logout-btn"
              onClick={handleLogout}
              type="button"
            >
              Logout →
            </button>
          </div>
        </div>

        <div className="sidebar-bottom">
          <p>
            Authorized access only. Keep catalog details accurate.
          </p>
          <span>© 2026 TAPAKE</span>
        </div>
      </aside>

      {/* Area Utama */}
      <main className="dash-main">

        {/* Topbar */}
        <header className="dash-topbar">
          <span>ADMIN / SHOE MANAGEMENT</span>
          <span>admin.tapake / Administrator</span>
        </header>

        {/* Judul Dashboard */}
        <div className="dash-header-row">
          <div>
            <h1>Admin Dashboard</h1>

            <p>
              Manage shoe information from external suppliers.
              No transactions here.
            </p>

            <span className="summary-pills">
              {dashboardStats.total_sepatu} SHOES &nbsp;·&nbsp;
              {dashboardStats.total_supplier} SUPPLIERS &nbsp;·&nbsp;
              {dashboardStats.total_kategori} CATEGORIES
            </span>
          </div>

          <button
            className="btn-lime"
            onClick={handleAddNewMode}
            type="button"
          >
            + Add Shoe
          </button>
        </div>

        {/* Pesan Status */}
        {loading && <p>Memuat data dashboard...</p>}

        {error && (
          <p style={{ color: "red", margin: "10px 0" }}>
            {error}
          </p>
        )}

        {message && (
          <p style={{ color: "green", margin: "10px 0" }}>
            {message}
          </p>
        )}

        {/* Konten Dashboard */}
        <div className="dash-content-grid">

          {/* Tabel Sepatu */}
          <div className="dash-table-section">

            <div className="table-controls">
              <input
                type="text"
                placeholder="Search shoe name or supplier"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
              >
                <option value="All">All categories</option>
                <option value="Casual">Casual</option>
                <option value="Sport">Sport</option>
              </select>
            </div>

            <table className="shoe-table">
              <thead>
                <tr>
                  <th>IMAGE</th>
                  <th>SHOE NAME</th>
                  <th>SUPPLIER</th>
                  <th>CATEGORY</th>
                  <th>PRICE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredShoes.map((shoe) => (
                  <tr
                    key={shoe.id_sepatu}
                    className={
                      selectedShoe?.id_sepatu === shoe.id_sepatu &&
                      !isAddMode
                        ? "row-selected"
                        : ""
                    }
                  >
                    <td>
                      <div className="thumb-box">
                        {shoe.gambar && (
                          <img
                            src={getImageUrl(shoe.gambar)}
                            alt={shoe.nama_produk}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                      </div>
                    </td>

                    <td className="fw-bold">
                      {shoe.nama_produk}
                    </td>

                    <td>{shoe.nama_supplier || "-"}</td>

                    <td>{shoe.kategori}</td>

                    <td className="text-muted">
                      {shoe.harga
                        ? `Rp ${Number(shoe.harga).toLocaleString("id-ID")}`
                        : "—"}
                    </td>

                    <td className="action-cell">
                      <button
                        className={`btn-edit ${
                          selectedShoe?.id_sepatu === shoe.id_sepatu &&
                          !isAddMode
                            ? "active"
                            : ""
                        }`}
                        onClick={() => handleEditClick(shoe)}
                        type="button"
                      >
                        Edit
                      </button>

                      <button
                        className="btn-delete"
                        onClick={() => handleDeleteShoe(shoe.id_sepatu)}
                        type="button"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}

                {!loading && filteredShoes.length === 0 && (
                  <tr>
                    <td colSpan="6" style={{ textAlign: "center" }}>
                      Tidak ada data sepatu.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="table-pagination">
              <span>
                Showing {filteredShoes.length} of {shoes.length} shoes
              </span>

              <div className="page-buttons">
                <button disabled type="button">Previous</button>
                <button className="active-page" type="button">1</button>
                <button disabled type="button">Next</button>
              </div>
            </div>
          </div>

          {/* Form Tambah dan Edit */}
          <div className="dash-form-panel">
            <h3>Add / Edit Shoe</h3>

            <p className="panel-sub">
              Use form for new or existing shoe details.
            </p>

            <div className="mode-toggle">
              <button
                type="button"
                className={isAddMode ? "active" : ""}
                onClick={handleAddNewMode}
              >
                Add Shoe
              </button>

              <button
                type="button"
                className={!isAddMode ? "active" : ""}
                onClick={() => {
                  if (shoes.length > 0) {
                    handleEditClick(selectedShoe || shoes[0]);
                  }
                }}
              >
                Edit Shoe
              </button>
            </div>

            <form onSubmit={handleSaveShoe}>

              {/* Nama Sepatu */}
              <div className="panel-group">
                <label>Shoe name *</label>

                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* Supplier */}
              <div className="panel-group">
                <label>Supplier *</label>

                <select
                  value={formData.supplier}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      supplier: e.target.value,
                    })
                  }
                  required
                >
                  <option value="">Pilih supplier</option>

                  {suppliers.map((supplier) => (
                    <option
                      key={supplier.id_supplier}
                      value={supplier.id_supplier}
                    >
                      {supplier.nama_supplier}
                    </option>
                  ))}
                </select>
              </div>

              {/* Kategori */}
              <div className="panel-group">
                <label>Category *</label>

                <div className="category-selector">
                  <button
                    type="button"
                    className={
                      formData.category === "Casual" ? "selected" : ""
                    }
                    onClick={() =>
                      setFormData({
                        ...formData,
                        category: "Casual",
                      })
                    }
                  >
                    Casual
                  </button>

                  <button
                    type="button"
                    className={
                      formData.category === "Sport" ? "selected" : ""
                    }
                    onClick={() =>
                      setFormData({
                        ...formData,
                        category: "Sport",
                      })
                    }
                  >
                    Sport
                  </button>
                </div>
              </div>

              {/* Harga */}
              <div className="panel-group">
                <label>Price (IDR)</label>

                <input
                  type="number"
                  min="0"
                  placeholder="Masukkan harga"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      price: e.target.value,
                    })
                  }
                />
              </div>

              {/* Ukuran */}
              <div className="panel-group">
                <label>Size *</label>

                <input
                  type="text"
                  placeholder="Contoh: 38, 39, 40"
                  value={formData.ukuran}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ukuran: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* Warna */}
              <div className="panel-group">
                <label>Color *</label>

                <input
                  type="text"
                  placeholder="Masukkan warna sepatu"
                  value={formData.warna}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      warna: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* Deskripsi */}
              <div className="panel-group">
                <label>Shoe description *</label>

                <textarea
                  rows="3"
                  maxLength="100"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      description: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* Upload Gambar */}
              <div className="panel-group">
                <label>Shoe image *</label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  style={{ display: "none" }}
                />

                <div className="image-upload-row">
                  <div className="thumb-preview">
                    {imagePreview && (
                      <img
                        src={imagePreview}
                        alt="Preview sepatu"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    )}
                  </div>

                  <div>
                    <span className="file-name">
                      {selectedImage
                        ? selectedImage.name
                        : formData.imageName || "no-image.jpg"}
                    </span>

                    <button
                      type="button"
                      className="change-img-btn"
                      onClick={handleChangeImage}
                    >
                      Change image
                    </button>
                  </div>
                </div>

                <small>
                  Format JPG, PNG, atau WEBP. Maksimal 5 MB.
                </small>
              </div>

              {/* Tombol Form */}
              <div className="panel-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={handleAddNewMode}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn-save"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Shoe"}
                </button>
              </div>

            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
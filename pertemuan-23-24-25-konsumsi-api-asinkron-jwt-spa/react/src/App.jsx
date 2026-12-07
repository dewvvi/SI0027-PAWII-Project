// Mini Project - Pertemuan 23-24-25: Konsumsi API sungguhan (Axios) & Autentikasi JWT
// Component tree (sudah lengkap dari Pertemuan 17-22): App (state) -> PageHeader, LoginForm|MahasiswaForm, SearchBar, MahasiswaList -> MahasiswaCard
// Routing ("/" & "/tentang") sudah lengkap.
// TODO 3: lengkapi pengambilan data (GET) dan pengiriman data (POST) di bawah ini.

import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";
import api from "./api/axiosInstance";

import PageHeader from "./components/PageHeader";
import SearchBar from "./components/SearchBar";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";
import LoginForm from "./components/LoginForm";
import Tentang from "./components/Tentang";

// DITAMBAHKAN LATIHAN BAGIAN B: Impor komponen Prodi dari folder components
import ProdiForm from "./components/ProdiForm";
import ProdiList from "./components/ProdiList";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ==========================================
// 1. HALAMAN UTAMA MAHASISWA (BAGIAN A)
// ==========================================
function DaftarMahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  // DITAMBAHKAN LATIHAN BAGIAN A: State untuk menampung data mahasiswa yang sedang diedit
  const [editingMahasiswa, setEditingMahasiswa] = useState(null);

  useEffect(() => {
    // KODE LAMA DOSEN:
    // api.get('/mahasiswa')
    // .then((res) => setMahasiswa(res.data.data))
    // .catch(()=> setError('Gagal memuat data mahasiswa'))
    // .finally(() => setLoading(false))

    // DIBERBAIKI (PETUNJUK SLIDE): Tambahkan limit=100 agar data baru tidak terpotong default 10
    api
      .get("/mahasiswa?limit=100")
      .then((res) => setMahasiswa(res.data.data || res.data))
      .catch(() => setError("Gagal memuat data mahasiswa"))
      .finally(() => setLoading(false));
  }, []);

  /* --- KODE LAMA DOSEN (DIKOMENTARI) ---
  async function handleTambah(mahasiswaBaru) {
    try {
      const res = await api.post('/mahasiswa', mahasiswaBaru);
      setMahasiswa((prev) => [...prev, res.data]);
    } catch(err) {
      alert('Gagal menambah data (pastikan Anda sudah login)');
    }
  }
  ----------------------------------------- */

  // DITAMBAHKAN (SESUAI SLIDE BAGIAN A): Handler Tambah & Edit Mahasiswa
  async function handleSubmitMahasiswa(formData) {
    try {
      if (editingMahasiswa) {
        // PUT /mahasiswa/:id
        const res = await api.put(`/mahasiswa/${editingMahasiswa._id}`, formData);
        setMahasiswa((prev) =>
          prev.map((item) => (item._id === editingMahasiswa._id ? res.data : item))
        );
        setEditingMahasiswa(null); // Kembali ke mode Tambah
      } else {
        // POST /mahasiswa
        const res = await api.post("/mahasiswa", formData);
        setMahasiswa((prev) => [...prev, res.data]);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Sesi Anda telah berakhir. Silakan login kembali.");
        handleLogout();
      } else {
        alert(err.response?.data?.message || "Gagal menyimpan data mahasiswa");
      }
    }
  }

  // DITAMBAHKAN (SESUAI SLIDE BAGIAN A): Handler Hapus Mahasiswa
  async function handleDeleteMahasiswa(id) {
    try {
      await api.delete(`/mahasiswa/${id}`); // Response 204 No Content (tanpa body)
      setMahasiswa((prev) => prev.filter((item) => item._id !== id));

      // Jika data yang dihapus sedang terbuka di form edit, riset form
      if (editingMahasiswa && editingMahasiswa._id === id) {
        setEditingMahasiswa(null);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Sesi Anda telah berakhir. Silakan login kembali.");
        handleLogout();
      } else {
        alert(err.response?.data?.message || "Gagal menghapus data mahasiswa");
      }
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  // Mencegah error jika data mahasiswa belum termuat (null/undefined)
  const mahasiswaTersaring = (mahasiswa || []).filter((m) =>
    m.nama?.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      {isLoggedIn ? (
        <>
          {/* KODE LAMA DOSEN: <MahasiswaForm onTambah={handleTambah} /> */}
          <MahasiswaForm
            onSubmit={handleSubmitMahasiswa}
            editData={editingMahasiswa}
            onBatal={() => setEditingMahasiswa(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        /* KODE LAMA DOSEN: <MahasiswaList mahasiswa={mahasiswaTersaring} /> */
        <MahasiswaList
          mahasiswa={mahasiswaTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(mhs) => setEditingMahasiswa(mhs)}
          onDelete={handleDeleteMahasiswa}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

// ==========================================
// 2. HALAMAN PROGRAM STUDI (BAGIAN B)
// ==========================================
function DaftarProdiPage() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [editingProdi, setEditingProdi] = useState(null);

  useEffect(() => {
    // GET /prodi mengembalikan array langsung
    api
      .get("/prodi")
      .then((res) => setProdi(res.data))
      .catch(() => setError("Gagal memuat data program studi"))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmitProdi(formData) {
    try {
      if (editingProdi) {
        // PUT /prodi/:id
        const res = await api.put(`/prodi/${editingProdi._id}`, formData);
        setProdi((prev) =>
          prev.map((item) => (item._id === editingProdi._id ? res.data : item))
        );
        setEditingProdi(null);
      } else {
        // POST /prodi
        const res = await api.post("/prodi", formData);
        setProdi((prev) => [...prev, res.data]);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Sesi Anda telah berakhir. Silakan login kembali.");
        handleLogout();
      } else {
        alert(err.response?.data?.message || "Gagal menyimpan data prodi");
      }
    }
  }

  async function handleDeleteProdi(id) {
    try {
      await api.delete(`/prodi/${id}`); // Response 204 No Content
      setProdi((prev) => prev.filter((item) => item._id !== id));
      if (editingProdi && editingProdi._id === id) {
        setEditingProdi(null);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        alert("Sesi Anda telah berakhir. Silakan login kembali.");
        handleLogout();
      } else {
        alert(err.response?.data?.message || "Gagal menghapus data prodi");
      }
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  }

  const prodiTersaring = (prodi || []).filter((p) =>
    p.nama?.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <>
      <h2>Modul Program Studi</h2>
      {isLoggedIn ? (
        <>
          <ProdiForm
            onSubmit={handleSubmitProdi}
            editData={editingProdi}
            onBatal={() => setEditingProdi(null)}
          />
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
        </>
      ) : (
        <LoginForm onLoginBerhasil={() => setIsLoggedIn(true)} />
      )}

      <SearchBar keyword={keyword} onSearch={setKeyword} />

      {loading && <p>Memuat...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <ProdiList
          data={prodiTersaring}
          isLoggedIn={isLoggedIn}
          onEdit={(p) => setEditingProdi(p)}
          onDelete={handleDeleteProdi}
        />
      )}

      <footer className="env-footer">Terhubung ke: {API_BASE_URL}</footer>
    </>
  );
}

// ==========================================
// 3. KOMPONEN UTAMA ROUTING
// ==========================================
function App() {
  return (
    <div className="app">
      <PageHeader judul="Daftar Mahasiswa" />
      <Routes>
        <Route path="/" element={<DaftarMahasiswaPage />} />
        {/* RUTE BARU DITAMBAHKAN SESUAI SLIDE BAGIAN B */}
        <Route path="/prodi" element={<DaftarProdiPage />} />
        <Route path="/tentang" element={<Tentang />} />
      </Routes>
    </div>
  );
}

export default App;

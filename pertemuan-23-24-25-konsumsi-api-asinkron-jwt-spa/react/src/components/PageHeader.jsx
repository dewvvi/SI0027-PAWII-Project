import React from "react";
import { Link, useLocation } from "react-router-dom";

function PageHeader() {
  const location = useLocation();

  const getJudul = () => {
    if (location.pathname === "/prodi") return "Daftar Program Studi";
    if (location.pathname === "/tentang") return "Tentang Aplikasi";
    return "Daftar Mahasiswa";
  };

  return (
    <header className="page-header">
      <h1>{getJudul()}</h1>
      <nav>
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Mahasiswa
        </Link>
        <Link to="/prodi" className={location.pathname === "/prodi" ? "active" : ""}>
          Program Studi
        </Link>
        <Link to="/tentang" className={location.pathname === "/tentang" ? "active" : ""}>
          Tentang
        </Link>
      </nav>
    </header>
  );
}

export default PageHeader;

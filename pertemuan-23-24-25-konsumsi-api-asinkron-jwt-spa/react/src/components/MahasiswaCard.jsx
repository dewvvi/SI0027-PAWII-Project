import React from "react";

function MahasiswaCard({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  function handleDelete() {
    // Konfirmasi penghapusan sesuai instruksi slide (menyebutkan nama mahasiswa)
    if (window.confirm(`Apakah Anda yakin ingin menghapus data ${mahasiswa.nama}?`)) {
      onDelete(mahasiswa._id);
    }
  }

  return (
    <div className="mahasiswa-card">
      <div className="card-info">
        <h4>{mahasiswa.nama}</h4>
        <p>NIM: {mahasiswa.nim}</p>
      </div>
      {isLoggedIn && (
        <div className="card-actions">
          <button onClick={() => onEdit(mahasiswa)} className="btn-edit">
            Edit
          </button>
          <button onClick={handleDelete} className="btn-hapus">
            Hapus
          </button>
        </div>
      )}
    </div>
  );
}

export default MahasiswaCard;

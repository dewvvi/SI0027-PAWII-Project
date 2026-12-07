import React from "react";

function ProdiItem({ prodi, isLoggedIn, onEdit, onDelete }) {
  function handleDelete() {
    if (window.confirm(`Apakah Anda yakin ingin menghapus prodi ${prodi.nama}?`)) {
      onDelete(prodi._id);
    }
  }

  return (
    <div className="prodi-item">
      <div>
        <strong>{prodi.nama}</strong> ({prodi.jenjang})
      </div>
      {isLoggedIn && (
        <div className="card-actions">
          <button onClick={() => onEdit(prodi)} className="btn-edit">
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

export default ProdiItem;

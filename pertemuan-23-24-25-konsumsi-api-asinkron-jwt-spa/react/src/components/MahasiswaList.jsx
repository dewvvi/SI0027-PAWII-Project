import React from "react";
import MahasiswaCard from "./MahasiswaCard";

function MahasiswaList({ mahasiswa, isLoggedIn, onEdit, onDelete }) {
  if (!mahasiswa || mahasiswa.length === 0) {
    return <p className="empty-message">Tidak ada data mahasiswa.</p>;
  }

  return (
    <div className="mahasiswa-list">
      {mahasiswa.map((mhs) => (
        <MahasiswaCard
          key={mhs._id}
          mahasiswa={mhs}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;

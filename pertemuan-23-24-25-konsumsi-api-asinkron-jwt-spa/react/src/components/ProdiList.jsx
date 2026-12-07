import React from "react";
import ProdiItem from "./ProdiItem";

function ProdiList({ data, isLoggedIn, onEdit, onDelete }) {
  if (!data || data.length === 0) {
    return <p className="empty-message">Belum ada data Program Studi.</p>;
  }

  return (
    <div className="prodi-list">
      {data.map((item) => (
        <ProdiItem
          key={item._id}
          prodi={item}
          isLoggedIn={isLoggedIn}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProdiList;

// Mini Project - Pertemuan 23-24-25: Controlled form dengan validasi sisi klien (sudah lengkap dari Pertemuan 21-22)
// onTambah kini memanggil API sungguhan lewat Axios di App.jsx.

import { useState, useEffect } from "react";

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama wajib diisi";
  if (!/^\d{7}$/.test(form.nim)) errors.nim = "NIM harus 7 digit angka";
  return errors;
}

/* KODE LAMA DOSEN: function MahasiswaForm({ onTambah }) { */
function MahasiswaForm({ onSubmit, editData, onBatal }) {
  const [form, setForm] = useState({ nama: "", nim: "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // DITAMBAHKAN: Mengisi data lama ke form saat tombol Edit diklik
  useEffect(() => {
    if (editData) {
      setForm({ nama: editData.nama || "", nim: editData.nim || "" });
    } else {
      setForm({ nama: "", nim: "" });
    }
    setTouched({});
    setErrors({});
  }, [editData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(e) {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({ nama: true, nim: true });
    if (Object.keys(validationErrors).length > 0) return;

    /* KODE LAMA DOSEN: onTambah({ ...form }); */
    onSubmit({ ...form });
    setForm({ nama: "", nim: "" });
    setTouched({});
    setErrors({});
  }

  function handleCancel() {
    setForm({ nama: "", nim: "" });
    setTouched({});
    setErrors({});
    if (onBatal) onBatal();
  }

  return (
    <form className="mahasiswa-form" onSubmit={handleSubmit} noValidate>
      <h3>{editData ? "Edit Mahasiswa" : "Tambah Mahasiswa"}</h3>

      <div className="field">
        <input
          name="nama"
          placeholder="Nama"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <input
          name="nim"
          placeholder="NIM (7 digit)"
          value={form.nim}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nim && errors.nim && <span className="error">{errors.nim}</span>}
      </div>

      <div className="button-group">
        <button type="submit" disabled={Object.keys(validate(form)).length > 0}>
          {editData ? "Simpan" : "Tambah"}
        </button>

        {editData && (
          <button type="button" onClick={handleCancel} className="btn-batal">
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default MahasiswaForm;


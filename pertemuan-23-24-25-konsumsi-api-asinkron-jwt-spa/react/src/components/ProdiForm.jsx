import { useState, useEffect } from "react";

function validate(form) {
  const errors = {};
  if (!form.nama.trim()) errors.nama = "Nama prodi wajib diisi";
  return errors;
}

function ProdiForm({ onSubmit, editData, onBatal }) {
  const [form, setForm] = useState({ nama: "", jenjang: "S1" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (editData) {
      setForm({ nama: editData.nama || "", jenjang: editData.jenjang || "S1" });
    } else {
      setForm({ nama: "", jenjang: "S1" });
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
    setTouched({ nama: true });
    if (Object.keys(validationErrors).length > 0) return;

    onSubmit({ ...form });
    setForm({ nama: "", jenjang: "S1" });
    setTouched({});
    setErrors({});
  }

  function handleCancel() {
    setForm({ nama: "", jenjang: "S1" });
    setTouched({});
    setErrors({});
    if (onBatal) onBatal();
  }

  return (
    <form className="prodi-form" onSubmit={handleSubmit} noValidate>
      <h3>{editData ? "Edit Program Studi" : "Tambah Program Studi"}</h3>

      <div className="field">
        <input
          name="nama"
          placeholder="Nama Program Studi"
          value={form.nama}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {touched.nama && errors.nama && <span className="error">{errors.nama}</span>}
      </div>

      <div className="field">
        <select name="jenjang" value={form.jenjang} onChange={handleChange}>
          <option value="D3">D3</option>
          <option value="S1">S1</option>
          <option value="S2">S2</option>
        </select>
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

export default ProdiForm;

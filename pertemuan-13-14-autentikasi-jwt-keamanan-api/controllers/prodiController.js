// Mini Project - Pertemuan 13-14: Controller Prodi (disesuaikan untuk Pertemuan 23-24-25)

const Prodi = require("../models/Prodi"); // atau "../models/prodiModel"

/* --- KODE LAMA PERTEMUAN 13-14 (DIKOMENTARI) ---
exports.getAll = async (req, res) => {
  const data = await Prodi.find();
  res.json(data);
};

exports.create = async (req, res) => {
  const prodi = await Prodi.create(req.body);
  res.status(201).json(prodi);
};
-------------------------------------------------- */

// KODE BARU LATIHAN PERTEMUAN 23-24-25

// GET /prodi (Publik - Mengembalikan array langsung)
exports.getAll = async (req, res) => {
  try {
    const data = await Prodi.find();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /prodi/:id (Publik - 404 jika tidak ditemukan)
exports.getById = async (req, res) => {
  try {
    const prodi = await Prodi.findById(req.params.id);
    if (!prodi) {
      return res.status(404).json({ message: "Data Program Studi tidak ditemukan" });
    }
    res.status(200).json(prodi);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /prodi (Terproteksi Token)
exports.create = async (req, res) => {
  try {
    const prodi = await Prodi.create(req.body);
    res.status(201).json(prodi);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// PUT /prodi/:id (Terproteksi Token)
exports.update = async (req, res) => {
  try {
    const prodi = await Prodi.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Memastikan validasi enum Mongoose berjalan saat update
    );
    if (!prodi) {
      return res.status(404).json({ message: "Data Program Studi tidak ditemukan" });
    }
    res.status(200).json(prodi);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE /prodi/:id (Terproteksi Token - Response Status 204 No Content)
exports.remove = async (req, res) => {
  try {
    const prodi = await Prodi.findByIdAndDelete(req.params.id);
    if (!prodi) {
      return res.status(404).json({ message: "Data Program Studi tidak ditemukan" });
    }
    res.status(204).send(); // Response 204 tanpa body
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

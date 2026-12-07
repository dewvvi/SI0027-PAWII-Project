// Mini Project - Pertemuan 13-14: Model Prodi (disesuaikan untuk Pertemuan 23-24-25)

const mongoose = require("mongoose");

/* --- KODE LAMA PERTEMUAN 13-14 (DIKOMENTARI) ---
const prodiSchema = new mongoose.Schema({
  nama: { type: String, required: true },
  jenjang: { type: String, default: "S1" },
});
-------------------------------------------------- */

// KODE BARU LATIHAN PERTEMUAN 23-24-25
const prodiSchema = new mongoose.Schema(
  {
    nama: {
      type: String,
      required: [true, "Nama prodi wajib diisi"],
      trim: true,
    },
    jenjang: {
      type: String,
      required: [true, "Jenjang prodi wajib diisi"],
      enum: {
        values: ["D3", "S1", "S2"], // Hanya boleh D3, S1, atau S2
        message: "Jenjang harus D3, S1, atau S2",
      },
      default: "S1",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prodi", prodiSchema);

// Mini Project - Pertemuan 13-14: Route Prodi (disesuaikan untuk Pertemuan 23-24-25)

const express = require("express");
const router = express.Router();
const prodiController = require("../controllers/prodiController");

// DITAMBAHKAN: Middleware autentikasi token JWT
const verifyToken = require("../middleware/verifyToken");

/* --- KODE LAMA PERTEMUAN 13-14 (DIKOMENTARI) ---
router.get("/", prodiController.getAll);
router.post("/", prodiController.create);
-------------------------------------------------- */

// KODE BARU LATIHAN PERTEMUAN 23-24-25

// Route Publik (tanpa token)
router.get("/", prodiController.getAll);
router.get("/:id", prodiController.getById);

// Route Terproteksi Token JWT
router.post("/", verifyToken, prodiController.create);
router.put("/:id", verifyToken, prodiController.update);
router.delete("/:id", verifyToken, prodiController.remove);

module.exports = router;

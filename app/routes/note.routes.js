const express = require("express");
const router = express.Router();
const noteController = require("../controllers/note.controller");
const verifierToken = require("../middlewares/verifierToken");
const upload = require("../middlewares/upload");

// Route test authentification (optionnelle)
router.get("/test-auth", verifierToken, (req, res) => {
  res.json({ message: "Authentification OK", user: req.user });
});

// Liste paginée et triée des notes
router.get("/notes", verifierToken, noteController.getAllNotes);

// Upload d’un fichier
router.post("/upload", verifierToken, (req, res, next) => {
  upload.single("fichier")(req, res, function (err) {
    if (err) {
      // Gestion des erreurs Multer
      return res.status(400).json({ message: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ message: "Aucun fichier envoyé." });
    }

    const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
    res.status(200).json({
      message: "Fichier uploadé avec succès.",
      fileUrl
    });
  });
});

module.exports = router;

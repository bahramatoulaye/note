const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Créer dossier upload s'il n'existe pas
const uploadDir = "uploads/";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // sécuriser le nom : timestamp + extension seulement
    const ext = path.extname(file.originalname);
    const safeName = Date.now() + ext;
    cb(null, safeName);
  }
});

// Exemple : filtrer seulement certains types de fichiers (images, pdf, docx)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Type de fichier non supporté"), false);
  }
};

module.exports = multer({ storage, fileFilter });

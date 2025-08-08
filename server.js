const express = require("express");
const mongoose = require("mongoose");
const noteRoutes = require("./app/routes/note.routes");
const helmet = require("helmet");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

const JWT_SECRET = "SECRET_KEY"; // Ta clé secrète ici

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rendre les fichiers uploadés accessibles
app.use("/uploads", express.static("uploads"));

// Connexion MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/notes-cours")
  .then(() => console.log("Connexion à MongoDB réussie"))
  .catch((err) => console.error("Erreur MongoDB :", err));

// Route pour générer un token (simulation de login)
app.post("/login", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email requis" });
  }

  // Payload = données à stocker dans le token
  const payload = { email };

  // Génération du token valable 1h
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "1h" });

  res.json({ message: "Connexion réussie", token });
});

// Routes protégées
app.use("/api", noteRoutes);

// Middleware global de gestion d’erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Erreur serveur" });
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

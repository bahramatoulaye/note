const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.SECRET_KEY || "SECRET_KEY"; // À mettre dans .env

function verifierToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  
  if (!authHeader) {
    return res.status(401).json({ message: "Token manquant" });
  }

  // Vérifier que le header commence bien par "Bearer "
  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Format du token invalide" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Token invalide ou expiré" });
    }
    req.user = user;
    next();
  });
}

module.exports = verifierToken;

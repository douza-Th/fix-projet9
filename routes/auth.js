const express = require("express");
const bcrypt = require("bcryptjs");
const { accessToken } = require("../utils/jwt.js");

const router = express.Router();

const userDB = {
  id: 1,
  email: "admin@test.com",
  passwordHash: "$2b$10$wGGNKQLIgBIYd1cJlLYRJuHu9j42oaSHUM36/OMeSnR4KwUQj45fK", // Hash de "kh@dy999"
  role: "admin",
};

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== userDB.email)
    return res.status(404).json({ message: "Utilisateur introuvable" });

  const valid = await bcrypt.compare(password, userDB.passwordHash);
  if (!valid)
    return res.status(401).json({ message: "Email ou mot de passe incorrect" });

  res.json({
    message: "Connexion réussie",
    token: accessToken(userDB),
  });
});

// Route de déconnexion
router.post("/logout", (req, res) => {
  res.json({ message: "Déconnexion réussie" });
});

module.exports = router;

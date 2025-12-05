require("dotenv").config();
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.js");
const adminRoutes = require("./routes/admin.js");

const app = express();

app.use(cors());
app.use(express.json());

// Servir les fichiers statiques du dossier public
app.use(express.static("public"));

// Route racine - rediriger vers la page de login
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/login.html");
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.listen(3000, () => {
  console.log("Server running!");
});

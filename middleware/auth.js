let jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    req.user = jwt.verify(token, process.env.ACCESS_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Token invalide" });
  }
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Accès refusé, administrateur uniquement" });
  }
  next();
};

module.exports = { protect, isAdmin };

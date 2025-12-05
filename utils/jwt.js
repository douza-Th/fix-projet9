const jwt = require("jsonwebtoken");

const accessToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.ACCESS_SECRET, {
    expiresIn: "15m",
  });

const verifyToken = (token) => jwt.verify(token, process.env.ACCESS_SECRET);

module.exports = { accessToken, verifyToken };

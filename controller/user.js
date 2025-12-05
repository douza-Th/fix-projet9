let jwt = require("jsonwebtoken");

exports.login = (req, res) => {
  if (req.body.email === "khady@gmail.com" && req.body.password === "1234") {
    let token = jwt.sign({ mail: req.body.email }, "RANDOM_TOKEN_SECRET", {
      expiresIn: "24h",
    });
    res.status(200).json({
      userId: 1,
      token: token,
    });
  } else {
    res.status(401).json({ message: "Login ou password incorrect" });
  }
};

exports.test = (req, res) => {
  res.status(200).json({ message: "Test réussi, accès autorisé" });
};

const express = require("express");
const router = express.Router();

const user = require("../controller/user");
const auth = require("../middleware/auth");

router.post("/login", user.login);
router.get("/test", auth, user.test);

module.exports = router;

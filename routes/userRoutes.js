const {
  currentUser,
  loginUser,
  registerUser,
} = require("../controllers/userController");
const express = require("express");
const router = express.Router();
const validateToken = require("../middlewares/validateToken")

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get("/current", validateToken, currentUser);

module.exports = router;

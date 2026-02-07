const express = require("express");
const router = express.Router();
const { login } = require("../controllers/authController");

const bcrypt = require("bcryptjs");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({ message: "Admin Created Successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error creating admin" });
  }
});

router.post("/login", login);
module.exports = router;

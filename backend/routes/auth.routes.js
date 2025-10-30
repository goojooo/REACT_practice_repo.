const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Send OTP to mobile (mock only)
const otps = {}; // Store OTPs in-memory (use Redis/DB in production)

// Register route
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Email already registered." });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.json({ message: "User registered successfully", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during registration" });
  }
});

// Login route
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    // Optional: generate token
    const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1d" });

    res.json({ message: "Login successful", user, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error during login" });
  }
});



router.post("/send-otp", async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) return res.status(400).json({ message: "Mobile number required" });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otps[mobile] = otp;
  console.log(`Sending OTP to ${mobile}: ${otp}`);

  res.json({ message: "OTP sent (mock)", otp }); // Remove `otp` in production
});

router.post("/verify-otp", async (req, res) => {
  const { mobile, otp } = req.body;
  if (otps[mobile] !== otp) return res.status(400).json({ message: "Invalid OTP" });

  let user = await User.findOne({ mobile });
  if (!user) {
    user = new User({ mobile });
    await user.save();
  }

  delete otps[mobile]; // Remove used OTP
  res.json({ message: "Login successful", userId: user._id });
});

router.post("/register-email", async (req, res) => {
  const { email, password } = req.body;
  let user = await User.findOne({ email });
  if (user) return res.status(400).json({ message: "User already exists" });

  user = new User({ email, password });
  await user.save();

  res.json({ message: "Registered successfully", userId: user._id });
});

router.post("/login-email", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login successful", userId: user._id });
});


module.exports = router;

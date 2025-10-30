// const express = require("express");
// const router = express.Router();

// // ⚠️ Hardcoded credentials for now (we'll move to .env later)
// const ADMIN_EMAIL = "admin@carwash.com";
// const ADMIN_PASSWORD = "admin123";

// // POST /api/admin/login
// router.post("/login", (req, res) => {
//   const { email, password } = req.body;

//   if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
//     return res.json({ success: true, role: "admin" });
//   }

//   return res.status(401).json({ message: "Invalid admin credentials" });
// });

// module.exports = router;

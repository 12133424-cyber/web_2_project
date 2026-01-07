// erp-backend/routes/auth.routes.js
const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// GET TOKEN FROM HEADER
function getToken(req) {
  const header = req.headers.authorization || "";
  return header.startsWith("Bearer ") ? header.slice(7) : null;
}

// POST /api/auth/signup
// ✅ SECURITY: Signup always creates role="user" (no manager creation from signup)
// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { fullName, email, password, managerCode } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: "fullName, email, password required" });
    }

    // ✅ Role decision
    // - If correct managerCode => manager
    // - Else => user
    const role =
      managerCode && managerCode === process.env.MANAGER_CODE
        ? "manager"
        : "user";

    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO users (fullName, email, passwordHash, role) VALUES (?, ?, ?, ?)",
      [fullName, email, passwordHash, role]
    );

    res.status(201).json({
      message: "User created",
      id: result.insertId,
      role,
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(400).json({ error: "Email already exists" });
    }
    res.status(500).json({ error: err.message });
  }
});


// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body;

    email = (email || "").trim().toLowerCase();
    password = password || "";

    if (!email || !password) {
      return res.status(400).json({ error: "email and password required" });
    }

    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid login" });
    }

    const user = rows[0];

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: "Invalid login" });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "JWT_SECRET is missing in .env" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, fullName: user.fullName, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me
// ✅ Works: returns user info if token valid
router.get("/me", async (req, res) => {
  try {
    const token = getToken(req);
    if (!token) return res.status(401).json({ error: "Missing token" });

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "JWT_SECRET is missing in .env" });
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // return payload user info (no need DB call)
    res.json({
      id: payload.id,
      fullName: payload.fullName,
      email: payload.email,
      role: payload.role,
    });
  } catch (err) {
    return res.status(401).json({ error: "Invalid/expired token" });
  }
});

module.exports = router;

import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

function signToken(user) {
  return jwt.sign(
    {
      userId: user._id,
      email: user.email,
      name: user.name,
      gender: user.gender, // ✅ optional: include gender in token too
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// ✅ SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, gender } = req.body; // ✅ add gender

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please fill all fields." });
    }

    // ✅ if you want gender required, uncomment:
    // if (!gender) {
    //   return res.status(400).json({ message: "Please select gender." });
    // }

    // ✅ if gender is provided, validate it
    if (gender && gender !== "male" && gender !== "female") {
      return res.status(400).json({ message: "Gender must be male or female." });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters." });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: "Email already in use." });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      passwordHash,
      gender: gender || "female", // ✅ default if you want (or remove this line)
    });

    const token = signToken(user);

    return res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gender: user.gender, // ✅ return gender to frontend
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please fill all fields." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = signToken(user);

    return res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gender: user.gender, // ✅ return gender to frontend
      },
    });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

export default router;

import express from "express";
import Kindness from "../models/Kindness.js";
import auth from "../middleware/auth.js";

const router = express.Router();

/**
 * GET /api/kindness
 * Get all stars for logged-in user
 */
router.get("/", auth, async (req, res) => {
  try {
    const userId = req.user.userId;

    const items = await Kindness.find({ userId })
      .sort({ createdAt: 1 })
      .lean();

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to load kindness stars" });
  }
});

/**
 * POST /api/kindness
 * Body: { text, x, y }
 */
router.post("/", auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    const { text, x, y } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({ message: "Text is required" });
    }
    if (typeof x !== "number" || typeof y !== "number") {
      return res.status(400).json({ message: "x and y must be numbers" });
    }

    const created = await Kindness.create({
      userId,
      text: text.trim(),
      x,
      y,
    });

    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ message: "Failed to create kindness star" });
  }
});

/**
 * DELETE /api/kindness
 * Clear stars for logged-in user
 */
router.delete("/", auth, async (req, res) => {
  try {
    const userId = req.user.userId;
    await Kindness.deleteMany({ userId });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: "Failed to clear kindness stars" });
  }
});

export default router;

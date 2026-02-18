import express from "express";
import auth from "../middleware/auth.js";
import Charity from "../models/Charity.js";

const router = express.Router();

// GET my charity data (locked)
router.get("/", auth, async (req, res) => {
  const userId = req.user.userId;

  let doc = await Charity.findOne({ userId });
  if (!doc) {
    doc = await Charity.create({ userId, currency: "USD", goal: 0, total: 0 });
  }

  res.json(doc);
});

// PUT update my charity data (locked)
router.put("/", auth, async (req, res) => {
  const userId = req.user.userId;
  const { currency, goal, total } = req.body;

  const doc = await Charity.findOneAndUpdate(
    { userId },
    { $set: { currency, goal, total } },
    { new: true, upsert: true }
  );

  res.json(doc);
});

export default router;

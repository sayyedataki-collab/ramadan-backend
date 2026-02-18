import express from "express";
import auth from "../middleware/auth.js";
import DayEntry from "../models/DayEntry.js";

const router = express.Router();

// GET saved data for a day (Day 1, Day 2, etc.)
router.get("/:dayNumber", auth, async (req, res) => {
  try {
    const dayNumber = Number(req.params.dayNumber);
    const userId = req.user.userId;

    const doc = await DayEntry.findOne({ userId, dayNumber });
    return res.json(doc || null);
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});

// SAVE (upsert) data for a day
router.put("/:dayNumber", auth, async (req, res) => {
  try {
    const dayNumber = Number(req.params.dayNumber);
    const userId = req.user.userId;

    const update = {
      userId,
      dayNumber,

      playlistName: req.body.playlistName ?? "",
      playlistNotes: req.body.playlistNotes ?? "",

      hydrationCount: req.body.hydrationCount ?? 0,
      ibadahDone: req.body.ibadahDone ?? [],

      verseReflection: req.body.verseReflection ?? "",

      goalText: req.body.goalText ?? "",
      goalDone: req.body.goalDone ?? false,
      goalStreak: req.body.goalStreak ?? 0,
    };

    const doc = await DayEntry.findOneAndUpdate(
      { userId, dayNumber },
      { $set: update },
      { new: true, upsert: true }
    );

    return res.json(doc);
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;

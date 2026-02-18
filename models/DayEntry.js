import mongoose from "mongoose";

const DayEntrySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    dayNumber: { type: Number, required: true }, // 1..30

    playlistName: { type: String, default: "" },
    playlistNotes: { type: String, default: "" },

    hydrationCount: { type: Number, default: 0 },

    ibadahDone: { type: [String], default: [] },

    verseReflection: { type: String, default: "" },

    goalText: { type: String, default: "" },
    goalDone: { type: Boolean, default: false },
    goalStreak: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// one doc per user per day
DayEntrySchema.index({ userId: 1, dayNumber: 1 }, { unique: true });

export default mongoose.model("DayEntry", DayEntrySchema);

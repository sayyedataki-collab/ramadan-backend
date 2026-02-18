import mongoose from "mongoose";

const KindnessSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, required: true, trim: true, maxlength: 500 },
    x: { type: Number, required: true, min: 0, max: 1 }, // position (0..1)
    y: { type: Number, required: true, min: 0, max: 1 },
  },
  { timestamps: true } // createdAt, updatedAt
);

export default mongoose.model("Kindness", KindnessSchema);

import mongoose from "mongoose";

const charitySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", unique: true, required: true },
    currency: { type: String, default: "USD" },
    goal: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Charity", charitySchema);

import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    gender: { type: String, enum: ["male", "female"] },

    passwordHash: { type: String, required: true }
    
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

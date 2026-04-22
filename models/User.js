import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["admin", "telecaller"],
    default: "telecaller",
  },
});

export default mongoose.model("User", userSchema);
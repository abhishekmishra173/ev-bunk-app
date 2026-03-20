import mongoose from "mongoose";

const BunkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    address: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    totalSlots: { type: Number, required: true },
    available: { type: Number, required: true },
  },
  { timestamps: true },
);

export default mongoose.models.Bunk || mongoose.model("Bunk", BunkSchema);

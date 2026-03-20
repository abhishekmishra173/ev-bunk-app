import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  bunkId: { type: String, required: true },
  bunkName: { type: String, required: true },
  slotNumber: { type: Number, required: true },
  bookingDate: { type: Date, default: Date.now },
});

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);

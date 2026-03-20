import dbConnect from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { NextResponse } from "next/server";

// GET all bookings (For Admin Dashboard)
export async function GET() {
  await dbConnect();
  const bookings = await Booking.find({}).sort({ createdAt: -1 });
  return NextResponse.json(bookings);
}

// POST new booking (For User Booking Page)
export async function POST(req) {
  try {
    await dbConnect();
    const data = await req.json();
    const newBooking = await Booking.create(data);
    return NextResponse.json(newBooking, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Booking sync failed" }, { status: 500 });
  }
}

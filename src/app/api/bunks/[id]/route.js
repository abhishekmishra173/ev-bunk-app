import dbConnect from "@/lib/mongodb";
import Bunk from "@/models/Bunk";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params; // Next.js 15 Fix
    const bunk = await Bunk.findById(id);
    if (!bunk)
      return NextResponse.json({ error: "Bunk not found" }, { status: 404 });
    return NextResponse.json(bunk);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params; // Next.js 15 Fix
    const data = await request.json();
    const updatedBunk = await Bunk.findByIdAndUpdate(id, data, { new: true });
    if (!updatedBunk)
      return NextResponse.json({ error: "Bunk not found" }, { status: 404 });
    return NextResponse.json(updatedBunk);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = await params; // Next.js 15 Fix
    const deletedBunk = await Bunk.findByIdAndDelete(id);
    if (!deletedBunk)
      return NextResponse.json({ error: "Bunk not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

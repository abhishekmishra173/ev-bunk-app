import dbConnect from "@/lib/mongodb";
import Bunk from "@/models/Bunk";
import { NextResponse } from "next/server";

// GET all bunks
export async function GET() {
  await dbConnect();
  const bunks = await Bunk.find({});
  return NextResponse.json(bunks);
}

// POST (Create) a new bunk
export async function POST(request) {
  await dbConnect();
  const data = await request.json();
  const newBunk = await Bunk.create(data);
  return NextResponse.json(newBunk, { status: 201 });
}

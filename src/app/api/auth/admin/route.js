import dbConnect from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const { email, password, action } = await req.json();

    if (action === "register") {
      const existing = await Admin.findOne({ email });
      if (existing)
        return NextResponse.json(
          { error: "Admin already exists" },
          { status: 400 },
        );
      const admin = await Admin.create({ email, password });
      return NextResponse.json(
        { message: "Admin Registered", id: admin._id },
        { status: 201 },
      );
    }

    if (action === "login") {
      const admin = await Admin.findOne({ email, password });
      if (!admin)
        return NextResponse.json(
          { error: "Invalid Admin Credentials" },
          { status: 401 },
        );
      return NextResponse.json({ success: true, role: "admin" });
    }
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

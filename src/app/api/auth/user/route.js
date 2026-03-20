import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const { email, password, name, action } = await req.json();

    if (action === "register") {
      const user = await User.create({ name, email, password });
      return NextResponse.json(
        { message: "User Registered", id: user._id },
        { status: 201 },
      );
    }

    if (action === "login") {
      const user = await User.findOne({ email, password });
      if (!user)
        return NextResponse.json({ error: "User not found" }, { status: 401 });
      return NextResponse.json({
        success: true,
        user: { id: user._id, name: user.name },
      });
    }
  } catch (err) {
    return NextResponse.json({ error: "Auth failed" }, { status: 500 });
  }
}

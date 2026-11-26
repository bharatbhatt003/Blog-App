import { NextResponse } from "next/server";
import connect from "../../../../utils/db";
import User from "../../../../models/User";
import bcrypt from "bcryptjs";

export const POST = async (request) => {
  const { name, email, password } = await request.json();

  if (!name || !email || !password) {
    return new NextResponse("All fields are required", { status: 400 });
  }

  try {
    await connect();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new NextResponse("Email is already registered", { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 5);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    return new NextResponse("User has been created", { status: 201 });
  } catch (err) {
    console.error("Register Error:", err);
    return new NextResponse(err.message || "Failed to create user", {
      status: 500,
    });
  }
};

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/model/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  console.log("1. Starting Seed Process...");
  
  try {
    await dbConnect();
    console.log("2. Database Connected");

    const email = "sauravs160@gmail.com";
    const password = "admin";
    const role = "admin";

    const existingUser = await User.findOne({ email });
    console.log("3. User check complete:", existingUser ? "User found" : "User not found");

    if (existingUser) {
        return NextResponse.json({ message: "Admin already exists" }, { status: 400 });
    }

    console.log("4. Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("5. Creating user document...");
    const newUser = await User.create({
        email,
        password: hashedPassword,
        role,
        name: "Super Admin"
    });

    console.log("6. User created:", newUser._id);
    return NextResponse.json({ message: "Admin created successfully", user: newUser }, { status: 201 });

  } catch (error: any) {
    console.error("SEED ERROR:", error);
    return NextResponse.json({ message: "Error in seeding", error: error.message }, { status: 500 });
  }
}
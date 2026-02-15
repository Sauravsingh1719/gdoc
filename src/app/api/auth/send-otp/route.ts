import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import User from '@/model/User';
import bcrypt from 'bcryptjs';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    await dbConnect();

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ message: "Invalid credentials" }, { status: 404 });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    const hashedOtp = await bcrypt.hash(otp, 10);
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    user.otpToken = hashedOtp;
    user.otpExpires = otpExpires;
    await user.save();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Gaurav Docs Admin" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Your Login OTP",
      text: `Your OTP is: ${otp}`,
      html: `<div style="font-family: Arial;">
               <h2>Admin Login OTP</h2>
               <p>Your One-Time Password is:</p>
               <h1 style="color: #2563eb; letter-spacing: 5px;">${otp}</h1>
               <p>This code expires in 5 minutes.</p>
             </div>`,
    });

    return NextResponse.json({ message: "OTP Sent" });
  } catch (error) {
    console.error("OTP Error:", error);
    return NextResponse.json({ message: "Failed to send OTP" }, { status: 500 });
  }
}
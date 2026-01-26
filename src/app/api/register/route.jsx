import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import prisma from "../../../lib/prisma";
import { sendVerificationEmail } from "../../../lib/mail";

export async function POST(req) {
  try {
    const {
      name,
      email,
      password,
      age,
      sex,
      address,
      phone,
      education,
      experience,
    } = await req.json();

    // Essential fields only
    const required = {
      email,
      password,
    };

    for (const [k, v] of Object.entries(required)) {
      if (
        v === undefined ||
        v === null ||
        (typeof v === "string" && v.trim() === "")
      ) {
        return NextResponse.json(
          { error: `Please enter your ${k}` },
          { status: 400 }
        );
      }
    }

    // Determine Name (fallback to email prefix if not provided)
    const finalName = name || email.split("@")[0];

    // Password Validation
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,20}$/;
    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        { error: "Password must be between 8 and 20 characters long and include 1 uppercase letter and 1 number." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "This email is already registered. Please login instead." },
        {
          status: 400,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update user in the database
    const user = await prisma.user.create({
      data: {
        name: finalName,
        email,
        password: hashedPassword,
        age: parseInt(age) || 0,
        sex: sex || "",
        address: address || "",
        phone: phone || "",
        education: education || "",
        experience: experience || "",
        emailVerified: null, // User starts unverified
      },
    });

    // Generate Verification Token
    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(new Date().getTime() + 24 * 60 * 60 * 1000); // 24 hours

    await prisma.verificationToken.create({
      data: {
        identifier: email,
        token,
        expires,
      },
    });

    // Send Verification Email
    try {
      await sendVerificationEmail(email, token);
    } catch (emailError) {
      console.error("❌ Failed to send verification email:", emailError);
      // We don't fail the request, but we log it. User is created.
      return NextResponse.json(
        {
          message: "User registered, but we failed to send the verification email. Please contact support.",
          user,
          emailError: emailError.message
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { message: "User registered. Please verify your email.", user },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Registration error:", error);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    if (error.code) console.error("Prisma error code:", error.code);
    if (error.meta) console.error("Prisma meta info:", error.meta);

    return NextResponse.json(
      { error: error.message || "Failed to register user" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}

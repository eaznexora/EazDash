import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import { User } from "@/models/User";

export async function POST(req: Request) {
  try {
    // 1. Unpack Request Body natively from the Edge App Router Context
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Registration failed: Please provide all required fields." },
        { status: 400 }
      );
    }

    await dbConnect();

    // 2. Defensive check for duplicate keys directly across MongoDB 
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      return NextResponse.json(
        { message: "Registration failed: A user with this email already exists." },
        { status: 409 }
      );
    }

    // 3. Hash the password algorithmically with standard cryptographic salts (Bcrypt cost-factor level 12)
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Finalize User execution seamlessly overriding the default EMPLOYEE role parameter
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    // Exclude the resulting hashed blob from the completion payload securely
    return NextResponse.json(
      { 
         message: "User registered securely via MongoDB payload.", 
         user: { 
             id: newUser._id, 
             name: newUser.name, 
             email: newUser.email, 
             role: newUser.role 
         } 
      },
      { status: 201 }
    );
    
  } catch (error: any) {
    console.error("[AUTH_REGISTER_ERROR]:", error);
    return NextResponse.json(
      { message: "Internal server error occurred executing the manual user schema." },
      { status: 500 }
    );
  }
}

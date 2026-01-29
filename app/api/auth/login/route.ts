import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { login } from "@/lib/auth";

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const { email, password, secretKey } = await request.json();

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Security Check: If user is Admin, verify secret key
        if (user.role !== "CUSTOMER") {
            const adminSecret = process.env.ADMIN_SECRET_KEY;
            if (!adminSecret || secretKey !== adminSecret) {
                return NextResponse.json(
                    { message: "Admin login requires a valid Secret Key" },
                    { status: 403 }
                );
            }
        }

        // Verify password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return NextResponse.json(
                { message: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Log in - convert ObjectId to string for JWT
        await login({
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role
        });

        return NextResponse.json(
            { message: "Logged in successfully", user: { id: user._id, name: user.name, email: user.email, role: user.role } },
            { status: 200 }
        );

    } catch (error: any) {
        console.error("Login Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

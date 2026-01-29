import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { login, getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const { name, email, password, role, secretKey } = await request.json();

        // Security Check: If trying to register as Admin
        if (role && role !== "CUSTOMER") {
            // Check if user is already logged in as an admin
            const session = await getSession();
            console.log("🔍 Session detected:", JSON.stringify(session, null, 2));

            const adminRoles = ["ADMIN1", "ADMIN2", "ADMIN3", "SUPER_ADMIN"];
            const isAdminCreatingAdmin = session && adminRoles.includes(session.role);

            console.log("✅ Is admin creating admin?", isAdminCreatingAdmin);
            console.log("📋 Current role:", session?.role);

            // If not an admin creating another admin, require secret key
            if (!isAdminCreatingAdmin) {
                console.log("❌ Not an admin, checking secret key...");
                const adminSecret = process.env.ADMIN_SECRET_KEY;
                if (!adminSecret || secretKey !== adminSecret) {
                    return NextResponse.json(
                        { message: "Invalid Admin Secret Key - Please contact administrator" },
                        { status: 403 }
                    );
                }
            } else {
                console.log("✅ Admin verified, skipping secret key check");
            }
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role: role || "CUSTOMER"
        });

        // Automatically log in - convert ObjectId to string for JWT
        await login({
            id: newUser._id.toString(),
            name: newUser.name,
            email: newUser.email,
            role: newUser.role
        });

        return NextResponse.json(
            { message: "User created successfully", user: { id: newUser._id, name, email, role: newUser.role } },
            { status: 201 }
        );

    } catch (error: any) {
        console.error("Registration Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

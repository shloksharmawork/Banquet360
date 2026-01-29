import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { decrypt } from "@/lib/auth";
import { UserRole } from "@/lib/roles";

export async function POST(request: NextRequest) {
    try {
        // 1. Authenticate Request
        const cookie = request.cookies.get("session")?.value;
        const session = cookie ? await decrypt(cookie).catch(() => null) : null;

        if (!session) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const creatorRole = session.role;
        const { name, email, password, role } = await request.json();

        // 2. Validate Hierarchy Permission
        let canCreate = false;

        // SUPER_ADMIN or ADMIN3 can create ADMIN1 and ADMIN2
        if (creatorRole === UserRole.SUPER_ADMIN || creatorRole === UserRole.ADMIN3) {
            if (role === UserRole.ADMIN1 || role === UserRole.ADMIN2) {
                canCreate = true;
            } else {
                return NextResponse.json({ message: "Admin3/SuperAdmin can only create Admin1 and Admin2 here." }, { status: 403 });
            }
        } else if (creatorRole === UserRole.ADMIN2) {
            if (role === UserRole.ADMIN1) {
                canCreate = true;
            } else {
                return NextResponse.json({ message: "Admin2 can only create Admin1." }, { status: 403 });
            }
        } else {
            return NextResponse.json({ message: "Insufficient permissions to create admins." }, { status: 403 });
        }

        if (!canCreate) {
            return NextResponse.json({ message: "Permission denied." }, { status: 403 });
        }

        // 3. Create User
        await connectDB();

        // Check existence
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create
        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });

        return NextResponse.json(
            { message: `${role} created successfully`, user: { id: newUser._id, name, email, role: newUser.role } },
            { status: 201 }
        );

    } catch (error: any) {
        console.error("Admin Creation Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

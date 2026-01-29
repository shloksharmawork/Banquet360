import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/auth";

export async function GET(request: NextRequest) {
    try {
        await connectDB();
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status");

        let query: any = {};

        // RBAC Logic
        if (session.role === "CUSTOMER") {
            query.customerId = session.id; // Already a string from JWT
        } else if (["ADMIN1", "ADMIN2", "ADMIN3"].includes(session.role)) {
            if (status) query.status = status;
            // Admins see all bookings matching the status
        }

        const bookings = await Booking.find(query).sort({ createdAt: -1 });

        return NextResponse.json({ bookings }, { status: 200 });

    } catch (error: any) {
        console.error("Booking List Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

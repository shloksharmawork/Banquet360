import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const session = await getSession();

        if (!session || !["ADMIN1", "ADMIN2", "ADMIN3"].includes(session.role)) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { bookingId, status, adminNotes } = await request.json();

        const updateData: any = { status, updatedAt: new Date() };
        if (adminNotes) updateData.adminNotes = adminNotes;

        const booking = await Booking.findByIdAndUpdate(
            bookingId,
            updateData,
            { new: true }
        );

        if (!booking) {
            return NextResponse.json(
                { message: "Booking not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { message: "Booking status updated", booking },
            { status: 200 }
        );

    } catch (error: any) {
        console.error("Booking Status Update Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

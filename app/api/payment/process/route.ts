import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/auth";
import { BookingStatus } from "@/lib/statuses";

export async function POST(request: NextRequest) {
    try {
        await connectDB();
        const session = await getSession();

        if (!session) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { bookingId, paymentDetails } = await request.json();

        // Find booking
        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return NextResponse.json(
                { message: "Booking not found" },
                { status: 404 }
            );
        }

        // Check ownership
        if (booking.customerId.toString() !== session.id) {
            return NextResponse.json(
                { message: "Forbidden: Not your booking" },
                { status: 403 }
            );
        }

        // Update status
        booking.status = BookingStatus.PAYMENT_REVIEW;
        booking.paymentStatus = "PAID";
        booking.updatedAt = new Date();
        await booking.save();

        return NextResponse.json(
            { message: "Payment processed successfully", booking },
            { status: 200 }
        );

    } catch (error: any) {
        console.error("Payment Processing Error:", error);
        return NextResponse.json(
            { message: "Payment failed", error: error.message },
            { status: 500 }
        );
    }
}

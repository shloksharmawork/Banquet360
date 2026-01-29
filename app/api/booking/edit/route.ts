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

        const { bookingId, guestCount, eventDate } = await request.json();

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

        // Check status - only allow edits if PENDING or CHANGE_REQUESTED
        if (![BookingStatus.PENDING, BookingStatus.CHANGE_REQUESTED].includes(booking.status)) {
            return NextResponse.json(
                { message: "Cannot edit booking in this stage" },
                { status: 400 }
            );
        }

        // Update fields
        if (guestCount) booking.guestCount = guestCount;
        if (eventDate) booking.eventDate = new Date(eventDate);

        // If it was CHANGE_REQUESTED, move back to PENDING for review
        if (booking.status === BookingStatus.CHANGE_REQUESTED) {
            booking.status = BookingStatus.PENDING;
        }

        booking.updatedAt = new Date();
        await booking.save();

        return NextResponse.json(
            { message: "Booking updated successfully", booking },
            { status: 200 }
        );

    } catch (error: any) {
        console.error("Booking Edit Error:", error);
        return NextResponse.json(
            { message: "Update failed", error: error.message },
            { status: 500 }
        );
    }
}

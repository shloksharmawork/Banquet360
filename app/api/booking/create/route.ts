import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/auth";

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

        const { hallIds, eventDate, guestCount, eventType, totalAmount } = await request.json();

        // Fallback for Demo: If hallIds is invalid/empty, try to find a real hall
        let finalHallIds = hallIds;
        if (!hallIds || !Array.isArray(hallIds) || hallIds.length === 0 || hallIds[0] === "sample-hall-id") {
            const Hall = (await import("@/models/Hall")).default;
            const firstHall = await Hall.findOne();
            if (firstHall) {
                finalHallIds = [firstHall._id];
            } else {
                // If no hall exists, create a dummy one for the demo
                const newHall = await Hall.create({
                    name: "Imperial Grand Ballroom",
                    description: "A placeholder hall for demo purposes.",
                    capacity: 500,
                    pricePerDay: 2500,
                    images: ["/halls/crystal-ballroom/center.jpg"]
                });
                finalHallIds = [newHall._id];
            }
        }

        const newBooking = await Booking.create({
            customerId: session.id, // Already a string from JWT
            hallIds: finalHallIds,
            eventDate,
            guestCount,
            eventType,
            totalAmount,
            status: "PENDING",
            paymentStatus: "NOT_PAID"
        });

        return NextResponse.json(
            { message: "Booking created successfully", booking: newBooking },
            { status: 201 }
        );

    } catch (error: any) {
        console.error("Booking Creation Error:", error);

        // Handle Mongoose Validation Errors
        if (error.name === "ValidationError") {
            const messages = Object.values(error.errors).map((val: any) => val.message);
            return NextResponse.json(
                { message: "Validation Error", error: messages.join(", ") },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

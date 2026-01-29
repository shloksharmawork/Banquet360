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

        const { paymentIntentId, bookingId } = await request.json();

        // Mock payment verification - in production, verify with payment gateway
        const paymentVerified = true;

        if (paymentVerified) {
            await Booking.findByIdAndUpdate(bookingId, {
                paymentStatus: "PAID",
                status: "PAYMENT_PAID"
            });

            return NextResponse.json(
                { message: "Payment verified successfully", verified: true },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { message: "Payment verification failed", verified: false },
            { status: 400 }
        );

    } catch (error: any) {
        console.error("Payment Verification Error:", error);
        return NextResponse.json(
            { message: "Internal Server Error", error: error.message },
            { status: 500 }
        );
    }
}

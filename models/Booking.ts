import mongoose, { Schema, model, models } from "mongoose";
import { BookingStatus } from "@/lib/statuses";

const BookingSchema = new Schema({
    customerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    hallIds: [{ type: Schema.Types.ObjectId, ref: "Hall", required: true }],
    eventDate: { type: Date, required: true },
    guestCount: { type: Number, required: true },
    eventType: { type: String, required: true },
    status: {
        type: String,
        enum: Object.values(BookingStatus),
        default: BookingStatus.PENDING
    },
    totalAmount: { type: Number, required: true },
    paymentStatus: { type: String, default: "NOT_PAID" },
    adminNotes: { type: String },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

// Force model recompilation in dev to pick up schema changes
if (process.env.NODE_ENV !== 'production') {
    delete models.Booking;
}

const Booking = models.Booking || model("Booking", BookingSchema);
export default Booking;

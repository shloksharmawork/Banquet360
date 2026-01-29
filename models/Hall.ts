import mongoose, { Schema, model, models } from "mongoose";

const HallSchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    capacity: { type: Number, required: true },
    pricePerDay: { type: Number, required: true },
    images: [{ type: String }],
    panoramaUrl: { type: String }, // For the 360 viewer
    hotspots: [{
        x: Number,
        y: Number,
        label: String,
        description: String
    }],
    isAvailable: { type: Boolean, default: true },
});

const Hall = models.Hall || model("Hall", HallSchema);
export default Hall;

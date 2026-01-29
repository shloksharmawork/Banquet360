import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Hall from "@/models/Hall";

export async function GET() {
    try {
        await connectDB();
        const halls = await Hall.find({});

        // Seed data: specific 4 halls from Portfolio
        // We will remove the old ones if they exist to match the user request "I don't want these... I want those four"
        const oldHallNames = ["Imperial Grand Ballroom", "Royal Jade Garden", "Sapphire Conference Hall", "Skyline Rooftop Deck"];
        await Hall.deleteMany({ name: { $in: oldHallNames } });

        const seedHalls = [
            {
                name: "Grand Crystal Ballroom",
                description: "A luxurious Level 4 venue with stunning crystal chandeliers and polished floors.",
                capacity: 1200,
                pricePerDay: 4500,
                images: ["https://photo-sphere-viewer-data.netlify.app/assets/sphere.jpg"], // Placeholder 360
                location: "Level 4, Main Wing",
                amenities: ["Crystal Chandeliers", "Stage", "Sound System", "Luxury Seating"]
            },
            {
                name: "Tech Nexus Hall",
                description: "Futuristic innovation hub perfect for corporate events and product launches.",
                capacity: 500,
                pricePerDay: 2800,
                images: ["https://photo-sphere-viewer-data.netlify.app/assets/sphere-test.jpg"], // Placeholder 360
                location: "Innovation Hub",
                amenities: ["LED Walls", "High-Speed WiFi", "Podium", "Smart Lighting"]
            },
            {
                name: "Neon Sky Lounge",
                description: "Vibrant rooftop terrace with neon aesthetics for unforgettable parties.",
                capacity: 250,
                pricePerDay: 3200,
                images: ["https://photo-sphere-viewer-data.netlify.app/assets/sphere-cors.jpg"], // Placeholder 360
                location: "Rooftop Terrace",
                amenities: ["Bar (Stocked)", "Neon Lighting", "DJ Booth", "Lounge Seating"]
            },
            {
                name: "Rose Garden Terrace",
                description: "Romantic south garden setting with floral arches and natural beauty.",
                capacity: 1500,
                pricePerDay: 5500,
                images: ["https://photo-sphere-viewer-data.netlify.app/assets/sphere-small.jpg"], // Placeholder 360
                location: "South Garden",
                amenities: ["Floral Arches", "Gazebo", "Natural Lighting", "Open Air"]
            }
        ];

        // Upsert logic: ensure these 4 exist
        for (const hall of seedHalls) {
            await Hall.findOneAndUpdate(
                { name: hall.name },
                { $set: hall },
                { upsert: true, new: true }
            );
        }

        const newHalls = await Hall.find({});
        return NextResponse.json({ halls: newHalls });

        return NextResponse.json({ halls });
    } catch (error: any) {
        return NextResponse.json(
            { message: "Error fetching halls", error: error.message },
            { status: 500 }
        );
    }
}

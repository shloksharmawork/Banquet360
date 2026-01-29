import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: NextRequest) {
    try {
        const { messages } = await req.json();

        if (!process.env.OPENAI_API_KEY) {
            return NextResponse.json(
                { message: "OpenAI API Key missing in environment." },
                { status: 500 }
            );
        }

        const response = await openai.chat.completions.create({
            model: "gpt-4o", // Using a high-end model for premium results
            messages: [
                {
                    role: "system",
                    content: "You are the Banquet360 AI Event Architect. You help users plan luxury events, recommend banquet hall themes (Royal, Minimalist, Vibrant), and optimize budgets for catering and decor. Be professional, slightly witty, and help them win their event planning goals."
                },
                ...messages
            ],
            temperature: 0.7,
        });

        return NextResponse.json({
            text: response.choices[0].message.content
        });

    } catch (error: any) {
        console.error("OpenAI API Error:", error);
        return NextResponse.json(
            { message: "AI reasoning failed. Please check connectivity.", error: error.message },
            { status: 500 }
        );
    }
}

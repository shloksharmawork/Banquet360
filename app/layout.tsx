import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import AIEventConcierge from "@/components/AIEventConcierge";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Banquet360 | Luxury Event Spaces",
  description: "Immersive 360-degree views for your perfect event venue.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-24">
          {children}
        </main>
        <AIEventConcierge />
      </body>
    </html>
  );
}

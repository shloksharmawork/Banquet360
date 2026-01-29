"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Loader2, Printer, Download } from "lucide-react";
import { BookingStatus } from "@/lib/statuses";

export default function InvoicePage() {
    const params = useParams();
    const id = params.id as string;
    const [booking, setBooking] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                // Reuse the list API or create a detail API. 
                // Since list API returns all user bookings, we can filter client-side or better, create a detail API.
                // For hackathon speed, let's use list and find. Ideally should be /api/booking/[id].
                const res = await fetch("/api/booking/list");
                const data = await res.json();
                if (data.bookings) {
                    const found = data.bookings.find((b: any) => b._id === id);
                    if (found) setBooking(found);
                }
            } catch (error) {
                console.error("Error fetching invoice:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchBooking();
    }, [id]);

    if (loading) return <div className="h-screen flex items-center justify-center bg-white"><Loader2 className="animate-spin text-black" size={40} /></div>;
    if (!booking) return <div className="h-screen flex items-center justify-center text-black font-bold">Invoice Not Found</div>;

    const invoiceDate = new Date().toLocaleDateString();

    return (
        <div className="min-h-screen bg-white text-black p-8 md:p-16 print:p-0">
            <div className="max-w-4xl mx-auto border border-gray-200 p-12 shadow-lg bg-white print:border-none print:shadow-none">
                {/* Header */}
                <div className="flex justify-between items-start mb-16">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter mb-2">BANQUET<span className="text-gray-400">360</span></h1>
                        <p className="text-sm font-medium text-gray-500">Premium Event Management</p>
                        <p className="text-sm text-gray-400 mt-4">
                            123 Luxury Lane, Beverley Hills<br />
                            California, 90210<br />
                            support@banquet360.com
                        </p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-3xl font-light text-gray-300 uppercase tracking-widest mb-4">Invoice</h2>
                        <div className="space-y-1">
                            <p className="font-bold">INV-{id.substring(id.length - 6).toUpperCase()}</p>
                            <p className="text-sm text-gray-500">Date: {invoiceDate}</p>
                            <p className="text-sm text-gray-500">Due Date: {new Date(booking.eventDate).toLocaleDateString()}</p>
                        </div>
                    </div>
                </div>

                {/* Bill To */}
                <div className="mb-16">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Bill To</h3>
                    <p className="font-bold text-xl">{booking.customerId ? "Customer ID: " + booking.customerId.substring(0, 8) : "Valued Customer"}</p>
                    <p className="text-gray-500">Event: {booking.eventType}</p>
                    <p className="text-gray-500">Guests: {booking.guestCount || "N/A"}</p>
                </div>

                {/* Table */}
                <div className="mb-12">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b-2 border-black">
                                <th className="py-4 font-black text-sm uppercase">Item Description</th>
                                <th className="py-4 font-black text-sm uppercase text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr>
                                <td className="py-4">
                                    <p className="font-bold">Venue Rental - {booking.eventType}</p>
                                    <p className="text-sm text-gray-500 mt-1">Date: {new Date(booking.eventDate).toLocaleDateString()}</p>
                                    {booking.hallIds && booking.hallIds.length > 0 && (
                                        <p className="text-xs text-gray-400 mt-1">Multi-Hall Booking ({booking.hallIds.length} halls)</p>
                                    )}
                                </td>
                                <td className="py-4 text-right font-medium">
                                    ${booking.totalAmount?.toLocaleString()}
                                </td>
                            </tr>
                            <tr>
                                <td className="py-4">
                                    <p className="font-bold">Service & Platform Fee</p>
                                </td>
                                <td className="py-4 text-right font-medium">
                                    Included
                                </td>
                            </tr>
                        </tbody>
                        <tfoot>
                            <tr className="border-t-2 border-black">
                                <td className="py-6 font-black text-xl">Total</td>
                                <td className="py-6 font-black text-xl text-right">${booking.totalAmount?.toLocaleString()}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* Status */}
                <div className="flex justify-end mb-16">
                    <div className={cn(
                        "px-6 py-2 border-2 text-sm font-black uppercase tracking-widest transform -rotate-12",
                        booking.paymentStatus === "PAID" || booking.status === BookingStatus.APPROVED_ADMIN3 ? "border-green-500 text-green-500" : "border-red-500 text-red-500"
                    )}>
                        {booking.paymentStatus === "PAID" ? "PAID IN FULL" : "PAYMENT PENDING"}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center pt-8 border-t border-gray-100 print:hidden">
                    <p className="text-xs text-gray-400">Thank you for choosing Banquet360. This is a computer generated invoice.</p>
                    <div className="flex gap-4">
                        <button onClick={() => window.print()} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition-colors">
                            <Printer size={16} />
                            <span>Print Invoice</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function cn(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(" ");
}

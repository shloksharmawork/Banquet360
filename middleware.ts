import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/auth";

// 1. Specify protected and public routes
const protectedRoutes = ["/dashboard", "/booking/new"];
const publicRoutes = ["/auth/login", "/auth/register", "/"];

export default async function middleware(req: NextRequest) {
    // 2. Check if the current route is protected or public
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.some(route => path.startsWith(route));
    const isPublicRoute = publicRoutes.includes(path);

    // 3. Decrypt the session from the cookie
    const cookie = req.cookies.get("session")?.value;
    const session = cookie ? await decrypt(cookie).catch(() => null) : null;

    // 5. Redirect to /auth/login if the user is not authenticated
    if (isProtectedRoute && !session) {
        return NextResponse.redirect(new URL("/auth/login", req.nextUrl));
    }

    // NEW: Prevent Admins from accessing /booking/new
    if (path.startsWith("/booking/new") && session && ["ADMIN1", "ADMIN2", "ADMIN3", "SUPER_ADMIN"].includes(session.role)) {
        if (session.role === "ADMIN1") return NextResponse.redirect(new URL("/dashboard/admin1", req.nextUrl));
        if (session.role === "ADMIN2") return NextResponse.redirect(new URL("/dashboard/admin2", req.nextUrl));
        if (session.role === "ADMIN3") return NextResponse.redirect(new URL("/dashboard/admin3", req.nextUrl));
        if (session.role === "SUPER_ADMIN") return NextResponse.redirect(new URL("/dashboard/admin3", req.nextUrl)); // SUPER_ADMIN uses admin3 dashboard for now
    }

    // 6. Redirect to /dashboard if the user is authenticated and trying to access a public route
    if (
        isPublicRoute &&
        session &&
        !path.startsWith("/dashboard")
    ) {
        const role = session.role;
        if (role === "ADMIN1") return NextResponse.redirect(new URL("/dashboard/admin1", req.nextUrl));
        if (role === "ADMIN2") return NextResponse.redirect(new URL("/dashboard/admin2", req.nextUrl));
        if (role === "ADMIN3") return NextResponse.redirect(new URL("/dashboard/admin3", req.nextUrl));
        if (role === "SUPER_ADMIN") return NextResponse.redirect(new URL("/dashboard/admin3", req.nextUrl));
        return NextResponse.redirect(new URL("/dashboard/customer", req.nextUrl));
    }

    return NextResponse.next();
}

// Routes Middleware should not run on
export const config = {
    matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};

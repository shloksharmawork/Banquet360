import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { UserRole } from "@/lib/roles";

export default async function DashboardPage() {
    const session = await getSession();

    if (!session) {
        redirect("/auth/login");
    }

    if (session.role === UserRole.ADMIN1) redirect("/dashboard/admin1");
    if (session.role === UserRole.ADMIN2) redirect("/dashboard/admin2");
    if (session.role === UserRole.ADMIN3) redirect("/dashboard/admin3");

    // Default to customer dashboard
    redirect("/dashboard/customer");
}

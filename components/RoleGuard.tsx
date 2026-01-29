"use client";

import { useEffect, useState } from "react";
import { getSession } from "@/lib/auth";
import { UserRole } from "@/lib/roles";

interface RoleGuardProps {
    children: React.ReactNode;
    allowedRoles: UserRole[];
}

export default function RoleGuard({ children, allowedRoles }: RoleGuardProps) {
    const [authorized, setAuthorized] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const session = await getSession();
            if (session && allowedRoles.includes(session.role as UserRole)) {
                setAuthorized(true);
            }
            setLoading(false);
        };
        checkAuth();
    }, [allowedRoles]);

    if (loading) return null;
    if (!authorized) return null;

    return <>{children}</>;
}

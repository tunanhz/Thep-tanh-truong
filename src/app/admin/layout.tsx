"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import AdminSidebar from "@/components/AdminSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  // Skip auth check for login page itself (handled by its own layout)
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) {
      setIsAuthChecking(false);
      return;
    }

    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        router.push("/admin/login");
      } else {
        setIsAuthChecking(false);
      }
    };

    checkAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === "SIGNED_OUT" || !session) {
          router.push("/admin/login");
        }
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [router, isLoginPage]);

  // If on login page, just render children directly (bypassing sidebar)
  if (isLoginPage) return <>{children}</>;

  if (isAuthChecking) {
    return (
      <div className="admin-loading-screen">
        <div className="admin-spinner" style={{ width: 40, height: 40, borderWidth: 4 }}></div>
        <p>Đang kiểm tra quyền truy cập...</p>
      </div>
    );
  }

  return (
    <div className="admin-root-layout">
      <AdminSidebar />
      <main className="admin-main-content">
        <div className="admin-content-inner">
          {children}
        </div>
      </main>
    </div>
  );
}

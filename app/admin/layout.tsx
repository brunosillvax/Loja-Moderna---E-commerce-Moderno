"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Não verificar autenticação na página de login
    if (pathname === "/admin/login") {
      return;
    }

    // Verificar autenticação em outras páginas admin
    const auth = localStorage.getItem("adminAuth");
    if (auth !== "true" && pathname?.startsWith("/admin")) {
      router.push("/admin/login");
    }
  }, [pathname, router]);

  return <>{children}</>;
}

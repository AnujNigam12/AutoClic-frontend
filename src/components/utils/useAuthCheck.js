"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

const useAuthCheck = () => {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("Token");
    const userData = localStorage.getItem("User");

    // 1️⃣ If no token → redirect to login
    if (!token) {
      if (pathname !== "/") {
        router.push("/");
      }
      return;
    }

// ⛔ If no user object → redirect to login
if (!userData) {
  router.push("/");
  return;
}

// ✔ Parse user JSON
const user = JSON.parse(userData);

    // 2️⃣ Identify user role
    const isSupplier = user.role === "Supplier";
    const isBuyer = user.role === "Buyer";
    console.log(isBuyer)
    console.log(isSupplier)

    // Define restricted route groups
    const supplierRoutes = pathname.startsWith("/dashboard/Supplier");
    const buyerRoutes = pathname.startsWith("/dashboard/Buyer");

    // 3️⃣ If supplier tries to access buyer pages → redirect to login
    if (isSupplier && buyerRoutes) {
      router.push("/");
      return;
    }

    // 4️⃣ If buyer tries to access supplier pages → redirect to login
    if (isBuyer && supplierRoutes) {
      router.push("/");
      return;
    }

  }, [router, pathname]);
};

export default useAuthCheck;

// C:\NativePOS\MyFirstApp\app\(driver)\_layout.tsx
import { useAuth } from "@/contexts/AuthContext";
import { BalanceProvider } from "@/contexts/BalanceContext";
import { Stack, useRouter } from "expo-router";
import React, { useEffect } from "react";

export default function DriverLayout() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user || user.type !== "DRIVER") {
      router.replace("/login");
    }
  }, [user]);

  return (
    <BalanceProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </BalanceProvider>
  );
}
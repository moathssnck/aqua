import type React from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthProvider } from "@/lib/auth";
import { OrdersProvider } from "@/lib/orders";
import { UserProfileProvider } from "@/lib/user-profile";
import "./globals.css";
import { AdminProvider } from "@/lib/admin";

export const metadata: Metadata = {
  title: "أكوا الطبيعية - توصيل المياه",
  description: "خدمة توصيل المياه الطبيعية عالية الجودة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <AuthProvider>
          <UserProfileProvider>
            <OrdersProvider>
              <AdminProvider>
                <Suspense fallback={null}>{children}</Suspense>
              </AdminProvider>
            </OrdersProvider>
          </UserProfileProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

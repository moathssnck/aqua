import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { AuthProvider } from "@/lib/auth"
import { OrdersProvider } from "@/lib/orders"
import { UserProfileProvider } from "@/lib/user-profile"
import { AdminProvider } from "@/lib/admin"
import "./globals.css"

export const metadata: Metadata = {
  title: "أكوا الطبيعية - توصيل المياه",
  description: "خدمة توصيل المياه الطبيعية عالية الجودة",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <AuthProvider>
          <UserProfileProvider>
            <OrdersProvider>
              <AdminProvider>
                <Suspense fallback={null}>{children}</Suspense>
                <Analytics />
              </AdminProvider>
            </OrdersProvider>
          </UserProfileProvider>
        </AuthProvider>
      </body>
    </html>
  )
}

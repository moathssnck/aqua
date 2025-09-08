"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AdminUser {
  id: string
  name: string
  email: string
  role: "admin" | "manager" | "staff"
  permissions: string[]
}

interface AdminStats {
  totalOrders: number
  todayOrders: number
  totalRevenue: number
  todayRevenue: number
  activeCustomers: number
  pendingOrders: number
  completedOrders: number
  cancelledOrders: number
}

interface AdminContextType {
  adminUser: AdminUser | null
  stats: AdminStats
  isLoading: boolean
  loginAdmin: (email: string, password: string) => Promise<boolean>
  logoutAdmin: () => void
  updateOrderStatus: (orderId: string, status: string) => void
  getOrdersByStatus: (status: string) => any[]
  getRevenueData: () => any[]
  getCustomerData: () => any[]
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<AdminStats>({
    totalOrders: 1247,
    todayOrders: 23,
    totalRevenue: 45680,
    todayRevenue: 1250,
    activeCustomers: 892,
    pendingOrders: 15,
    completedOrders: 1180,
    cancelledOrders: 52,
  })

  useEffect(() => {
    // Check for existing admin session
    const savedAdmin = localStorage.getItem("adminUser")
    if (savedAdmin) {
      setAdminUser(JSON.parse(savedAdmin))
    }
    setIsLoading(false)
  }, [])

  const loginAdmin = async (email: string, password: string): Promise<boolean> => {
    // Mock admin authentication
    if (email === "admin@aqua.com" && password === "admin123") {
      const admin: AdminUser = {
        id: "admin-1",
        name: "أحمد محمد",
        email: "admin@aqua.com",
        role: "admin",
        permissions: ["orders", "customers", "analytics", "products", "staff"],
      }
      setAdminUser(admin)
      localStorage.setItem("adminUser", JSON.stringify(admin))
      return true
    }
    return false
  }

  const logoutAdmin = () => {
    setAdminUser(null)
    localStorage.removeItem("adminUser")
  }

  const updateOrderStatus = (orderId: string, status: string) => {
    // Mock order status update
    console.log(`[v0] Updating order ${orderId} to status: ${status}`)
  }

  const getOrdersByStatus = (status: string) => {
    // Mock orders data
    return [
      {
        id: "ORD-001",
        customer: "سارة أحمد",
        items: ["مياه طبيعية 5 لتر × 6"],
        total: 45,
        status: status,
        date: new Date().toISOString(),
        address: "الرياض، حي النرجس",
      },
    ]
  }

  const getRevenueData = () => {
    return [
      { month: "يناير", revenue: 12000 },
      { month: "فبراير", revenue: 15000 },
      { month: "مارس", revenue: 18000 },
      { month: "أبريل", revenue: 22000 },
      { month: "مايو", revenue: 25000 },
      { month: "يونيو", revenue: 28000 },
    ]
  }

  const getCustomerData = () => {
    return [
      { month: "يناير", customers: 150 },
      { month: "فبراير", customers: 180 },
      { month: "مارس", customers: 220 },
      { month: "أبريل", customers: 280 },
      { month: "مايو", customers: 320 },
      { month: "يونيو", customers: 380 },
    ]
  }

  return (
    <AdminContext.Provider
      value={{
        adminUser,
        stats,
        isLoading,
        loginAdmin,
        logoutAdmin,
        updateOrderStatus,
        getOrdersByStatus,
        getRevenueData,
        getCustomerData,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}

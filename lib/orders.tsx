"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

interface Order {
  id: string
  items: any[]
  customer: {
    name: string
    phone: string
    email?: string
  }
  address: {
    full: string
    city: string
    area: string
    building?: string
    floor?: string
    apartment?: string
    notes?: string
  }
  delivery: {
    option: string
    date?: string
    time?: string
    fee: number
  }
  payment: {
    method: string
    subtotal: number
    deliveryFee: number
    discount: number
    total: number
  }
  status: "confirmed" | "preparing" | "on-way" | "delivered" | "cancelled"
  createdAt: string
  updatedAt?: string
  estimatedDelivery?: string
  driverInfo?: {
    name: string
    phone: string
    vehicle: string
  }
}

interface OrdersContextType {
  orders: Order[]
  addOrder: (order: Order) => void
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  getOrderById: (orderId: string) => Order | undefined
  getUserOrders: (userEmail?: string) => Order[]
  cancelOrder: (orderId: string) => void
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("aqua_orders")
      return saved ? JSON.parse(saved) : []
    }
    return []
  })

  const saveOrders = (newOrders: Order[]) => {
    setOrders(newOrders)
    if (typeof window !== "undefined") {
      localStorage.setItem("aqua_orders", JSON.stringify(newOrders))
    }
  }

  const addOrder = (order: Order) => {
    const newOrders = [order, ...orders]
    saveOrders(newOrders)
  }

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    const newOrders = orders.map((order) =>
      order.id === orderId
        ? {
            ...order,
            status,
            updatedAt: new Date().toISOString(),
            ...(status === "on-way" && {
              driverInfo: {
                name: "محمد أحمد",
                phone: "+962 79 123 4567",
                vehicle: "تويوتا كامري - ABC 123",
              },
            }),
          }
        : order,
    )
    saveOrders(newOrders)
  }

  const getOrderById = (orderId: string) => {
    return orders.find((order) => order.id === orderId)
  }

  const getUserOrders = (userEmail?: string) => {
    if (!userEmail) return orders
    return orders.filter((order) => order.customer.email === userEmail)
  }

  const cancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, "cancelled")
  }

  // Simulate order status progression
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((currentOrders) => {
        const updatedOrders = currentOrders.map((order) => {
          const orderAge = Date.now() - new Date(order.createdAt).getTime()
          const minutes = orderAge / (1000 * 60)

          if (order.status === "confirmed" && minutes > 2) {
            return { ...order, status: "preparing" as const, updatedAt: new Date().toISOString() }
          }
          if (order.status === "preparing" && minutes > 5) {
            return {
              ...order,
              status: "on-way" as const,
              updatedAt: new Date().toISOString(),
              driverInfo: {
                name: "محمد أحمد",
                phone: "+962 79 123 4567",
                vehicle: "تويوتا كامري - ABC 123",
              },
            }
          }
          if (order.status === "on-way" && minutes > 8) {
            return { ...order, status: "delivered" as const, updatedAt: new Date().toISOString() }
          }
          return order
        })

        // Only update if there are actual changes
        const hasChanges = updatedOrders.some((order, index) => order.status !== currentOrders[index]?.status)

        if (hasChanges && typeof window !== "undefined") {
          localStorage.setItem("aqua_orders", JSON.stringify(updatedOrders))
        }

        return hasChanges ? updatedOrders : currentOrders
      })
    }, 30000) // Check every 30 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <OrdersContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        getOrderById,
        getUserOrders,
        cancelOrder,
      }}
    >
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrdersProvider")
  }
  return context
}

"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface User {
  id: string
  name: string
  email: string
  photo?: string
  provider: "google" | "apple"
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signInGoogle: () => Promise<void>
  signInApple: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("aqua_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const signInGoogle = async () => {
    try {
      setLoading(true)
      // Simulate Google Sign-In (replace with actual implementation)
      const mockUser: User = {
        id: "google_" + Date.now(),
        name: "أحمد محمد",
        email: "ahmed@example.com",
        photo: "/placeholder.svg?height=64&width=64",
        provider: "google",
      }
      setUser(mockUser)
      localStorage.setItem("aqua_user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Google sign-in failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const signInApple = async () => {
    try {
      setLoading(true)
      // Simulate Apple Sign-In (replace with actual implementation)
      const mockUser: User = {
        id: "apple_" + Date.now(),
        name: "فاطمة أحمد",
        email: "fatima@icloud.com",
        photo: "/placeholder.svg?height=64&width=64",
        provider: "apple",
      }
      setUser(mockUser)
      localStorage.setItem("aqua_user", JSON.stringify(mockUser))
    } catch (error) {
      console.error("Apple sign-in failed:", error)
    } finally {
      setLoading(false)
    }
  }

  const signOut = async () => {
    try {
      setLoading(true)
      setUser(null)
      localStorage.removeItem("aqua_user")
    } catch (error) {
      console.error("Sign-out failed:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, signInGoogle, signInApple, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

"use client"

import type React from "react"

import { createContext, useContext, useState } from "react"

interface Address {
  id: string
  name: string
  fullAddress: string
  city: string
  area: string
  building?: string
  floor?: string
  apartment?: string
  notes?: string
  isDefault: boolean
  createdAt: string
}

interface UserPreferences {
  notifications: {
    orderUpdates: boolean
    promotions: boolean
    newsletter: boolean
    sms: boolean
  }
  delivery: {
    preferredTime: string
    specialInstructions: string
  }
  language: "ar" | "en"
  theme: "light" | "dark" | "auto"
}

interface UserProfile {
  personalInfo: {
    firstName: string
    lastName: string
    phone: string
    dateOfBirth?: string
    gender?: "male" | "female"
  }
  addresses: Address[]
  preferences: UserPreferences
  loyaltyPoints: number
  memberSince: string
  totalOrders: number
  totalSpent: number
}

interface UserProfileContextType {
  profile: UserProfile | null
  updatePersonalInfo: (info: Partial<UserProfile["personalInfo"]>) => void
  addAddress: (address: Omit<Address, "id" | "createdAt">) => void
  updateAddress: (id: string, address: Partial<Address>) => void
  deleteAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
  updatePreferences: (preferences: Partial<UserPreferences>) => void
  addLoyaltyPoints: (points: number) => void
  initializeProfile: (userEmail: string) => void
}

const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined)

export function UserProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null)

  const saveProfile = (newProfile: UserProfile) => {
    setProfile(newProfile)
    if (typeof window !== "undefined") {
      localStorage.setItem("aqua_user_profile", JSON.stringify(newProfile))
    }
  }

  const initializeProfile = (userEmail: string) => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("aqua_user_profile")
      if (saved) {
        setProfile(JSON.parse(saved))
      } else {
        // Create new profile
        const newProfile: UserProfile = {
          personalInfo: {
            firstName: "",
            lastName: "",
            phone: "",
          },
          addresses: [],
          preferences: {
            notifications: {
              orderUpdates: true,
              promotions: true,
              newsletter: false,
              sms: true,
            },
            delivery: {
              preferredTime: "anytime",
              specialInstructions: "",
            },
            language: "ar",
            theme: "light",
          },
          loyaltyPoints: 0,
          memberSince: new Date().toISOString(),
          totalOrders: 0,
          totalSpent: 0,
        }
        saveProfile(newProfile)
      }
    }
  }

  const updatePersonalInfo = (info: Partial<UserProfile["personalInfo"]>) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      personalInfo: { ...profile.personalInfo, ...info },
    }
    saveProfile(updatedProfile)
  }

  const addAddress = (addressData: Omit<Address, "id" | "createdAt">) => {
    if (!profile) return
    const newAddress: Address = {
      ...addressData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    // If this is the first address or marked as default, make it default
    if (profile.addresses.length === 0 || addressData.isDefault) {
      // Remove default from other addresses
      profile.addresses.forEach((addr) => (addr.isDefault = false))
    }

    const updatedProfile = {
      ...profile,
      addresses: [...profile.addresses, newAddress],
    }
    saveProfile(updatedProfile)
  }

  const updateAddress = (id: string, addressData: Partial<Address>) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      addresses: profile.addresses.map((addr) => (addr.id === id ? { ...addr, ...addressData } : addr)),
    }
    saveProfile(updatedProfile)
  }

  const deleteAddress = (id: string) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      addresses: profile.addresses.filter((addr) => addr.id !== id),
    }
    saveProfile(updatedProfile)
  }

  const setDefaultAddress = (id: string) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      addresses: profile.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      })),
    }
    saveProfile(updatedProfile)
  }

  const updatePreferences = (preferences: Partial<UserPreferences>) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      preferences: { ...profile.preferences, ...preferences },
    }
    saveProfile(updatedProfile)
  }

  const addLoyaltyPoints = (points: number) => {
    if (!profile) return
    const updatedProfile = {
      ...profile,
      loyaltyPoints: profile.loyaltyPoints + points,
    }
    saveProfile(updatedProfile)
  }

  return (
    <UserProfileContext.Provider
      value={{
        profile,
        updatePersonalInfo,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        updatePreferences,
        addLoyaltyPoints,
        initializeProfile,
      }}
    >
      {children}
    </UserProfileContext.Provider>
  )
}

export function useUserProfile() {
  const context = useContext(UserProfileContext)
  if (context === undefined) {
    throw new Error("useUserProfile must be used within a UserProfileProvider")
  }
  return context
}

"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { apiClient } from "./api-client"

export type UserRole = "passenger" | "driver" | "admin"

export 

) => Promise
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("busHub_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("Failed to parse stored user:", error)
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password, role) => {
    setIsLoading(true)
    try {
      const response = await apiClient.login(email, password)

      // Verify role matches
      if (response.role !== role) {
        throw new Error("Invalid role for this account")
      }

      const userData= {
        id: response.id,
        email: response.email,
        fullName: response.fullName,
        role: response.role,
        phone: response.phone,
        licenseNumber: response.licenseNumber,
        employeeId: response.employeeId,
      }

      setUser(userData)
      localStorage.setItem("busHub_user", JSON.stringify(userData))
    } finally {
      setIsLoading(false)
    }
  }

  const signup = async (userData: Partial & { password) => {
    setIsLoading(true)
    try {
      const response = await apiClient.signup({
        email: userData.email,
        password: userData.password,
        fullName: userData.fullName,
        role: userData.role,
        phone: userData.phone,
        licenseNumber: userData.licenseNumber,
        employeeId: userData.employeeId,
      })

      const newUser= {
        id: response.id,
        email: response.email,
        fullName: response.fullName,
        role: response.role,
        phone: response.phone,
        licenseNumber: response.licenseNumber,
        employeeId: response.employeeId,
      }

      setUser(newUser)
      localStorage.setItem("busHub_user", JSON.stringify(newUser))
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("busHub_user")
  }

  return <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

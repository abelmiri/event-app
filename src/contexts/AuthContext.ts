import { createContext } from "react"
import type { UserProfile } from "../types/domain"

export interface AuthContextValue {
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  pendingPhone: string | null
  requestOtp: (phone: string) => Promise<{ devCode: string }>
  verifyOtp: (code: string) => Promise<UserProfile>
  signInDemo: (role: "admin" | "operator") => Promise<UserProfile>
  signOut: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
)

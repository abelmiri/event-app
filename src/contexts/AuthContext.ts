import { createContext } from "react"
import type { AuthUser } from "../types/auth"

export interface AuthContextValue {
  user: AuthUser | null
  isAuthenticated: boolean
  signIn: (user: AuthUser) => void
  signOut: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined
)

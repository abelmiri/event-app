import { useCallback, useMemo, useState, type PropsWithChildren } from "react"
import { AuthContext } from "./AuthContext"
import type { AuthUser } from "../types/auth"

const AUTH_USER_STORAGE_KEY = "event-app-user"

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== "object") {
    return false
  }

  const user = value as Record<string, unknown>

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string"
  )
}

function getStoredUser(): AuthUser | null {
  const storedUser = localStorage.getItem(AUTH_USER_STORAGE_KEY)

  if (!storedUser) {
    return null
  }

  try {
    const user: unknown = JSON.parse(storedUser)
    return isAuthUser(user) ? user : null
  } catch {
    localStorage.removeItem(AUTH_USER_STORAGE_KEY)
    return null
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser)

  const signIn = useCallback((authenticatedUser: AuthUser) => {
    setUser(authenticatedUser)
    localStorage.setItem(
      AUTH_USER_STORAGE_KEY,
      JSON.stringify(authenticatedUser)
    )
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
    localStorage.removeItem(AUTH_USER_STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      signIn,
      signOut,
    }),
    [signIn, signOut, user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

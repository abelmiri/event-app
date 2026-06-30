import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react"
import { AuthContext } from "./AuthContext"
import { authService } from "../services/mockApi"
import type { UserProfile } from "../types/domain"

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [pendingPhone, setPendingPhone] = useState<string | null>(null)

  useEffect(() => {
    authService.restoreSession().then((session) => {
      setUser(session)
      setIsLoading(false)
    })
  }, [])

  const requestOtp = useCallback(async (phone: string) => {
    const result = await authService.requestOtp(phone)
    setPendingPhone(phone)
    return { devCode: result.devCode }
  }, [])

  const verifyOtp = useCallback(
    async (code: string) => {
      if (!pendingPhone) throw new Error("ابتدا شماره موبایل را وارد کن.")
      const authenticatedUser = await authService.verifyOtp(pendingPhone, code)
      setUser(authenticatedUser)
      setPendingPhone(null)
      return authenticatedUser
    },
    [pendingPhone]
  )

  const signInDemo = useCallback(async (role: "admin" | "operator") => {
    const phone = role === "admin" ? "09120000000" : "09121111111"
    const authenticatedUser = await authService.verifyOtp(phone, "12345")
    setUser(authenticatedUser)
    setPendingPhone(null)
    return authenticatedUser
  }, [])

  const signOut = useCallback(async () => {
    await authService.signOut()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: user !== null,
      isLoading,
      pendingPhone,
      requestOtp,
      verifyOtp,
      signInDemo,
      signOut,
    }),
    [isLoading, pendingPhone, requestOtp, signInDemo, signOut, user, verifyOtp]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

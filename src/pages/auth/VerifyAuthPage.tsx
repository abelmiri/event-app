import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Navigate, useNavigate } from "react-router-dom"
import { z } from "zod"
import { useAuth } from "../../hooks/useAuth"
import { usePageMotion } from "../../hooks/usePageMotion"

const schema = z.object({
  code: z.string().length(5, "کد پنج‌رقمی را وارد کن."),
})

export function VerifyAuthPage() {
  const { pendingPhone, verifyOtp, user } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { code: "12345" },
  })
  const scope = usePageMotion()

  if (user)
    return (
      <Navigate
        to={user.role === "user" ? "/app/waitlists" : "/admin"}
        replace
      />
    )
  if (!pendingPhone) return <Navigate to="/auth/phone" replace />

  const submit = async ({ code }: z.infer<typeof schema>) => {
    try {
      const user = await verifyOtp(code)
      navigate(user.role === "user" ? "/activities" : "/admin")
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "خطایی رخ داد.")
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card" ref={scope}>
        <p className="eyebrow">یک قدم مانده</p>
        <h1>کد تأیید را وارد کن</h1>
        <p dir="ltr">{pendingPhone}</p>
        <form onSubmit={handleSubmit(submit)}>
          <label>
            کد تأیید
            <input dir="ltr" inputMode="numeric" {...register("code")} />
          </label>
          {errors.code && (
            <span className="form-error">{errors.code.message}</span>
          )}
          {serverError && <span className="form-error">{serverError}</span>}
          <button className="button" disabled={isSubmitting}>
            {isSubmitting ? "در حال بررسی..." : "ورود"}
          </button>
        </form>
      </div>
    </section>
  )
}

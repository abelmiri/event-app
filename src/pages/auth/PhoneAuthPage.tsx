import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { z } from "zod"
import { useAuth } from "../../hooks/useAuth"
import { usePageMotion } from "../../hooks/usePageMotion"

const schema = z.object({
  phone: z.string().regex(/^09\d{9}$/, "شماره را مانند 09123456789 وارد کن."),
})

type FormData = z.infer<typeof schema>

export function PhoneAuthPage() {
  const { requestOtp, signInDemo, user } = useAuth()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState("")
  const [demoRole, setDemoRole] = useState<"admin" | "operator" | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })
  const scope = usePageMotion()

  if (user) {
    return (
      <Navigate
        to={user.role === "user" ? "/app/waitlists" : "/admin"}
        replace
      />
    )
  }

  const submit = async ({ phone }: FormData) => {
    try {
      setServerError("")
      await requestOtp(phone)
      navigate("/auth/verify")
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "خطایی رخ داد.")
    }
  }

  const loginDemo = async (role: "admin" | "operator") => {
    try {
      setServerError("")
      setDemoRole(role)
      await signInDemo(role)
      navigate("/admin", { replace: true })
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "خطایی رخ داد.")
    } finally {
      setDemoRole(null)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card" ref={scope}>
        <Link className="brand" to="/">
          هم‌رویداد
        </Link>
        <p className="eyebrow">ورود بدون رمز</p>
        <h1>شماره موبایلت را وارد کن</h1>
        <p>در نسخه دمو کد تأیید همیشه ۱۲۳۴۵ است.</p>
        <form onSubmit={handleSubmit(submit)}>
          <label>
            شماره موبایل
            <input
              dir="ltr"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="09123456789"
              {...register("phone")}
            />
          </label>
          {errors.phone && (
            <span className="form-error">{errors.phone.message}</span>
          )}
          {serverError && <span className="form-error">{serverError}</span>}
          <button
            className="button"
            disabled={isSubmitting || demoRole !== null}
          >
            {isSubmitting ? "در حال ارسال..." : "دریافت کد"}
          </button>
        </form>
        <div className="demo-logins">
          <button
            type="button"
            disabled={demoRole !== null}
            onClick={() => loginDemo("admin")}
          >
            {demoRole === "admin" ? "در حال ورود..." : "ورود سریع مدیر"}
          </button>
          <button
            type="button"
            disabled={demoRole !== null}
            onClick={() => loginDemo("operator")}
          >
            {demoRole === "operator" ? "در حال ورود..." : "ورود سریع اپراتور"}
          </button>
        </div>
      </div>
    </section>
  )
}

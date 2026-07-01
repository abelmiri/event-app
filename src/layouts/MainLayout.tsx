import { Link, Outlet } from "react-router-dom"
import { Header } from "../components/Header"
import { usePageMotion } from "../hooks/usePageMotion"

export function MainLayout() {
  const scope = usePageMotion()

  return (
    <>
      <Header />
      <main ref={scope}>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <strong className="brand">هم‌رویداد</strong>
            <p>آدم‌های نزدیک برای تجربه‌هایی که واقعاً دوست داری.</p>
          </div>
          <div>
            <Link to="/activities">فعالیت‌ها</Link>
            <Link to="/about">درباره ما</Link>
            <Link to="/auth/phone">ورود</Link>
          </div>
          <small>نسخه نمایشی با داده‌های Mock — ۱۴۰۵</small>
        </div>
      </footer>
    </>
  )
}

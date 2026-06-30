import { Outlet } from "react-router-dom"
import { Header } from "../components/Header"

export function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          هم‌رویداد؛ بهانه‌ای برای تجربه‌های واقعی.
        </div>
      </footer>
    </>
  )
}

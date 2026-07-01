import { NavLink, Outlet } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { usePageMotion } from "../hooks/usePageMotion"

const items = [
  { to: "/app/waitlists", label: "صف‌های من" },
  { to: "/app/offers", label: "پیشنهادها" },
  { to: "/app/events", label: "رویدادهای قطعی" },
  { to: "/app/notifications", label: "اعلان‌ها" },
]

export function DashboardLayout() {
  const { user } = useAuth()
  const scope = usePageMotion()
  return (
    <section className="dashboard container">
      <aside className="dashboard__sidebar">
        <p className="eyebrow">حساب من</p>
        <h2>{user?.name}</h2>
        <nav>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "is-active" : "")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="dashboard__content" ref={scope}>
        <Outlet />
      </div>
    </section>
  )
}

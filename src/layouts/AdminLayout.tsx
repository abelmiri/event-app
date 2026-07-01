import { NavLink, Outlet } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { usePageMotion } from "../hooks/usePageMotion"

const items = [
  { to: "/admin", label: "نمای کلی", end: true },
  { to: "/admin/activities", label: "فعالیت‌ها" },
  { to: "/admin/zones", label: "محدوده‌ها" },
  { to: "/admin/venues", label: "مکان‌ها" },
  { to: "/admin/waitlists", label: "صف‌ها و هماهنگی" },
]

export function AdminLayout() {
  const { user } = useAuth()
  const scope = usePageMotion()
  return (
    <section className="dashboard dashboard--admin container">
      <aside className="dashboard__sidebar">
        <p className="eyebrow">پنل عملیات</p>
        <h2>{user?.name}</h2>
        <nav>
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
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

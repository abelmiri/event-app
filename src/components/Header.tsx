import { Link, NavLink } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useTheme } from "../hooks/useTheme"
import { useAppStore } from "../store/useAppStore"

const navItems = [
  { label: "خانه", to: "/" },
  { label: "فعالیت‌ها", to: "/activities" },
  { label: "درباره ما", to: "/about" },
]

export function Header() {
  const { theme, toggleTheme } = useTheme()
  const { user, signOut } = useAuth()
  const isMenuOpen = useAppStore((state) => state.isMenuOpen)
  const toggleMenu = useAppStore((state) => state.toggleMenu)
  const closeMenu = useAppStore((state) => state.closeMenu)

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          هم‌رویداد
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label="باز کردن منو"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav ${isMenuOpen ? "nav--open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "nav__link nav__link--active" : "nav__link"
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={
              theme === "light" ? "فعال کردن حالت تیره" : "فعال کردن حالت روشن"
            }
            title={
              theme === "light" ? "فعال کردن حالت تیره" : "فعال کردن حالت روشن"
            }
            onClick={toggleTheme}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          </button>

          {user ? (
            <>
              <Link
                className="account-link"
                to={user.role === "user" ? "/app/waitlists" : "/admin"}
              >
                {user.role === "user" ? "حساب من" : "پنل عملیات"}
              </Link>
              <button className="logout-button" type="button" onClick={signOut}>
                خروج
              </button>
            </>
          ) : (
            <Link
              className="button button--small header__action"
              to="/auth/phone"
            >
              ورود و شروع
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}

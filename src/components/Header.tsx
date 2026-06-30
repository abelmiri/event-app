import { Link, NavLink } from "react-router-dom"
import { useTheme } from "../hooks/useTheme"
import { useAppStore } from "../store/useAppStore"

const navItems = [
  { label: "خانه", to: "/" },
  { label: "رویدادها", to: "/events" },
  { label: "درباره ما", to: "/about" },
]

export function Header() {
  const { theme, toggleTheme } = useTheme()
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

          <Link className="button button--small header__action" to="/events">
            پیدا کردن رویداد
          </Link>
        </div>
      </div>
    </header>
  )
}

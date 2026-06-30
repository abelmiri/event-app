import { Link } from "react-router-dom"
import { EventCard } from "../components/EventCard"
import { useFeaturedEvents } from "../hooks/useFeaturedEvents"
import { useAppStore } from "../store/useAppStore"

const cities = ["تهران", "شیراز", "اصفهان"]

export function HomePage() {
  const selectedCity = useAppStore((state) => state.selectedCity)
  const setSelectedCity = useAppStore((state) => state.setSelectedCity)
  const events = useFeaturedEvents()

  return (
    <>
      <section className="hero">
        <div className="container hero__content">
          <p className="eyebrow">آدم‌های تازه، تجربه‌های واقعی</p>
          <h1>رویدادی پیدا کن که حال دلت را عوض کند.</h1>
          <p className="hero__lead">
            از دورهمی و بازی تا هنر و طبیعت؛ آدم‌های هم‌سلیقه‌ات همین
            نزدیکی‌اند.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/events">
              دیدن رویدادها
            </Link>
            <a className="text-link" href="#featured">
              چطور کار می‌کند؟
            </a>
          </div>
        </div>
        <div className="hero__shape" aria-hidden="true">
          <span>گفت‌وگو</span>
          <span>بازی</span>
          <span>یادگیری</span>
        </div>
      </section>

      <section className="section" id="featured">
        <div className="container">
          <div className="section__heading">
            <div>
              <p className="eyebrow">پیشنهادهای این هفته</p>
              <h2>رویدادهای نزدیک تو</h2>
            </div>
            <label className="city-picker">
              <span>شهر</span>
              <select
                value={selectedCity}
                onChange={(event) => setSelectedCity(event.target.value)}
              >
                {cities.map((city) => (
                  <option key={city}>{city}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="events-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import type { Event } from "../types/event"
import { formatPrice } from "../utils/formatPrice"
import { useAppStore } from "../store/useAppStore"

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  const isFavorite = useAppStore((state) =>
    state.favoriteEventIds.includes(event.id)
  )
  const toggleFavorite = useAppStore((state) => state.toggleFavorite)

  return (
    <article className="event-card">
      <div className="event-card__cover" style={{ background: event.cover }}>
        <span className="event-card__category">{event.category}</span>
        <button
          className="favorite-button"
          type="button"
          aria-label={
            isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
          }
          aria-pressed={isFavorite}
          onClick={() => toggleFavorite(event.id)}
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>
      <div className="event-card__body">
        <p className="event-card__date">{event.date}</p>
        <h3>{event.title}</h3>
        <p>{event.location}</p>
        <strong>{formatPrice(event.price)}</strong>
      </div>
    </article>
  )
}

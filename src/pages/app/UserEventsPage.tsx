import { useQuery } from "@tanstack/react-query"
import { useAuth } from "../../hooks/useAuth"
import { useCatalogData } from "../../hooks/useCatalogData"
import { eventService } from "../../services/mockApi"
import { formatDateTime } from "../../utils/domainFormatters"

export function UserEventsPage() {
  const { user } = useAuth()
  const { activities, venues } = useCatalogData()
  const { data: events = [] } = useQuery({
    queryKey: ["my-events", user!.id],
    queryFn: () => eventService.listMine(user!.id),
  })
  return (
    <>
      <p className="eyebrow">قرارهای نهایی</p>
      <h1>رویدادهای قطعی</h1>
      <div className="panel-list">
        {events.length === 0 && (
          <div className="empty-panel">هنوز رویداد قطعی نداری.</div>
        )}
        {events.map((event) => (
          <article className="status-card" key={event.id}>
            <div>
              <span className="status status--confirmed">قطعی‌شده</span>
              <h3>
                {activities.find((item) => item.id === event.activityId)?.title}
              </h3>
              <p>{venues.find((item) => item.id === event.venueId)?.name}</p>
              <small>{formatDateTime(event.startsAt)}</small>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

import { Link } from "react-router-dom"
import type { Activity } from "../types/domain"

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className="activity-card">
      <div
        className="activity-card__cover"
        style={{ background: activity.accent }}
      >
        <span>{activity.minParticipants} نفر برای شروع</span>
      </div>
      <div className="activity-card__body">
        <h3>{activity.title}</h3>
        <p>{activity.summary}</p>
        <div className="activity-card__footer">
          <span>{activity.durationMinutes.toLocaleString("fa-IR")} دقیقه</span>
          <Link to={`/activities/${activity.slug}`}>جزئیات ←</Link>
        </div>
      </div>
    </article>
  )
}

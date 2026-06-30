import { Link } from "react-router-dom"
import { getActivityVisual } from "../config/activityVisuals"
import type { Activity } from "../types/domain"

export function ActivityCard({ activity }: { activity: Activity }) {
  const visual = getActivityVisual(activity.id)

  return (
    <article className="activity-card">
      <div
        className="activity-card__cover"
        style={{ background: activity.accent }}
      >
        {visual ? (
          <img
            src={visual.imageSrc}
            alt={visual.imageAlt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: visual.objectPosition }}
          />
        ) : null}
        <span className="activity-card__shade" aria-hidden="true" />
        <span className="activity-card__capacity">
          {activity.minParticipants.toLocaleString("fa-IR")} نفر برای شروع
        </span>
      </div>
      <div className="activity-card__body">
        <div className="activity-card__title">
          <h3>{activity.title}</h3>
          <span aria-hidden="true">↗</span>
        </div>
        <p>{activity.summary}</p>
        <div className="activity-card__footer">
          <span>{activity.durationMinutes.toLocaleString("fa-IR")} دقیقه</span>
          <Link to={`/activities/${activity.slug}`}>جزئیات ←</Link>
        </div>
      </div>
    </article>
  )
}

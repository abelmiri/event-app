import { useQuery } from "@tanstack/react-query"
import { Link, Navigate, useParams } from "react-router-dom"
import { getActivityVisual } from "../config/activityVisuals"
import { activityService } from "../services/mockApi"

export function ActivityPage() {
  const { slug = "" } = useParams()
  const { data: activity, isLoading } = useQuery({
    queryKey: ["activity", slug],
    queryFn: () => activityService.getBySlug(slug),
  })

  if (isLoading) return <div className="page-loading">در حال بارگذاری...</div>
  if (!activity) return <Navigate to="/activities" replace />

  const visual = getActivityVisual(activity.id)

  return (
    <section className="section">
      <div className="container detail-layout">
        <figure
          className="detail-visual"
          style={{ background: activity.accent }}
        >
          {visual ? (
            <img
              src={visual.imageSrc}
              alt={visual.imageAlt}
              style={{ objectPosition: visual.objectPosition }}
            />
          ) : null}
          <span className="detail-visual__shade" aria-hidden="true" />
          <figcaption>
            <strong>{activity.title}</strong>
            {visual ? (
              <a href={visual.sourceUrl} target="_blank" rel="noreferrer">
                عکس: {visual.photographer} / Pexels
              </a>
            ) : null}
          </figcaption>
        </figure>
        <div className="detail-content">
          <p className="eyebrow">یک جمع نزدیک تو</p>
          <h1>{activity.title}</h1>
          <p>{activity.description}</p>
          <dl className="facts">
            <div>
              <dt>حداقل نفرات</dt>
              <dd>{activity.minParticipants.toLocaleString("fa-IR")} نفر</dd>
            </div>
            <div>
              <dt>مدت تقریبی</dt>
              <dd>{activity.durationMinutes.toLocaleString("fa-IR")} دقیقه</dd>
            </div>
          </dl>
          <h3>چیزهایی که مکان باید داشته باشد</h3>
          <div className="chips">
            {activity.equipment.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <Link className="button" to={`/join/${activity.id}`}>
            انتخاب محدوده و ورود به صف
          </Link>
        </div>
      </div>
    </section>
  )
}

import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { notificationService } from "../../services/mockApi"
import { formatDateTime } from "../../utils/domainFormatters"

export function NotificationsPage() {
  const { user } = useAuth()
  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications", user!.id],
    queryFn: () => notificationService.listMine(user!.id),
  })
  return (
    <>
      <p className="eyebrow">خبرهای مهم</p>
      <h1>اعلان‌ها</h1>
      <div className="panel-list">
        {notifications.length === 0 && (
          <div className="empty-panel">اعلان تازه‌ای نداری.</div>
        )}
        {notifications.map((notification) => (
          <article className="notification-card" key={notification.id}>
            <div>
              <h3>{notification.title}</h3>
              <p>{notification.body}</p>
              <small>{formatDateTime(notification.createdAt)}</small>
            </div>
            {notification.href && <Link to={notification.href}>مشاهده</Link>}
          </article>
        ))}
      </div>
    </>
  )
}

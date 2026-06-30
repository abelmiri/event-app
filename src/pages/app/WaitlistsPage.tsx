import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useCatalogData } from "../../hooks/useCatalogData"
import { waitlistService } from "../../services/mockApi"
import {
  demandStatusLabels,
  formatDateTime,
} from "../../utils/domainFormatters"

export function WaitlistsPage() {
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const { activities, zones } = useCatalogData()
  const { data: waitlists = [], isLoading } = useQuery({
    queryKey: ["my-waitlists", user!.id],
    queryFn: () => waitlistService.listMine(user!.id),
  })
  const renew = useMutation({
    mutationFn: waitlistService.renew,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["my-waitlists"] }),
  })
  const leave = useMutation({
    mutationFn: waitlistService.leave,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["my-waitlists"] }),
  })

  return (
    <>
      <div className="content-heading">
        <div>
          <p className="eyebrow">تقاضاهای فعال</p>
          <h1>صف‌های من</h1>
        </div>
        <Link className="button button--small" to="/activities">
          فعالیت جدید
        </Link>
      </div>
      {isLoading ? (
        <div className="page-loading">در حال دریافت صف‌ها...</div>
      ) : waitlists.length === 0 ? (
        <div className="empty-panel">
          هنوز وارد هیچ صفی نشدی. فعالیتی را انتخاب کن که واقعاً دوستش داری.
        </div>
      ) : (
        <div className="panel-list">
          {waitlists.map((waitlist) => {
            const activity = activities.find(
              (item) => item.id === waitlist.activityId
            )
            const zone = zones.find((item) => item.id === waitlist.zoneId)
            return (
              <article className="status-card" key={waitlist.id}>
                <div>
                  <span className={`status status--${waitlist.status}`}>
                    {demandStatusLabels[waitlist.status]}
                  </span>
                  <h3>{activity?.title}</h3>
                  <p>{zone?.name}</p>
                  <small>
                    معتبر تا {formatDateTime(waitlist.membership!.expiresAt)}
                  </small>
                </div>
                <div className="status-card__actions">
                  <button
                    type="button"
                    onClick={() => renew.mutate(waitlist.membership!.id)}
                  >
                    تمدید ۳۰روزه
                  </button>
                  <button
                    className="danger-link"
                    type="button"
                    onClick={() => leave.mutate(waitlist.membership!.id)}
                  >
                    خروج از صف
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}

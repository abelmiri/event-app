import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useCatalogData } from "../../hooks/useCatalogData"
import { offerService } from "../../services/mockApi"
import { formatPrice } from "../../utils/formatPrice"
import { formatDateTime } from "../../utils/domainFormatters"

export function OffersPage() {
  const { user } = useAuth()
  const { activities, venues } = useCatalogData()
  const { data: offers = [] } = useQuery({
    queryKey: ["my-offers", user!.id],
    queryFn: () => offerService.listMine(user!.id),
  })

  return (
    <>
      <div className="content-heading">
        <div>
          <p className="eyebrow">زمان و مکان آماده</p>
          <h1>پیشنهادها</h1>
        </div>
      </div>
      <div className="panel-list">
        {offers.length === 0 && (
          <div className="empty-panel">
            هنوز پیشنهادی برای تو آماده نشده است.
          </div>
        )}
        {offers.map((offer) => (
          <article className="status-card" key={offer.id}>
            <div>
              <span className="status status--offerSent">
                {offer.status === "confirmed" ? "قطعی‌شده" : "منتظر پرداخت"}
              </span>
              <h3>
                {activities.find((item) => item.id === offer.activityId)?.title}
              </h3>
              <p>{venues.find((item) => item.id === offer.venueId)?.name}</p>
              <small>
                {formatDateTime(offer.startsAt)} · {formatPrice(offer.price)}
              </small>
            </div>
            <Link
              className="button button--small"
              to={`/app/offers/${offer.id}`}
            >
              مشاهده و پرداخت
            </Link>
          </article>
        ))}
      </div>
    </>
  )
}

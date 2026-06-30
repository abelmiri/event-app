import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { Navigate, useParams } from "react-router-dom"
import { useAuth } from "../../hooks/useAuth"
import { useCatalogData } from "../../hooks/useCatalogData"
import { offerService, paymentService } from "../../services/mockApi"
import { formatDateTime } from "../../utils/domainFormatters"
import { formatPrice } from "../../utils/formatPrice"

export function OfferDetailPage() {
  const { offerId = "" } = useParams()
  const { user } = useAuth()
  const queryClient = useQueryClient()
  const { activities, venues, zones } = useCatalogData()
  const { data: offer, isLoading } = useQuery({
    queryKey: ["offer", offerId],
    queryFn: () => offerService.get(offerId),
  })
  const payment = useMutation({
    mutationFn: (succeed: boolean) =>
      paymentService.pay(offerId, user!.id, succeed),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["offer", offerId] })
      await queryClient.invalidateQueries({ queryKey: ["my-events"] })
    },
  })

  if (isLoading) return <div className="page-loading">در حال بارگذاری...</div>
  if (!offer || !offer.recipientUserIds.includes(user!.id))
    return <Navigate to="/app/offers" replace />

  const venue = venues.find((item) => item.id === offer.venueId)
  return (
    <>
      <p className="eyebrow">پیشنهاد اختصاصی تو</p>
      <h1>{activities.find((item) => item.id === offer.activityId)?.title}</h1>
      <div className="offer-detail">
        <div>
          <span>مکان</span>
          <strong>{venue?.name}</strong>
          <small>{venue?.address}</small>
        </div>
        <div>
          <span>محدوده</span>
          <strong>
            {zones.find((item) => item.id === offer.zoneId)?.name}
          </strong>
        </div>
        <div>
          <span>زمان</span>
          <strong>{formatDateTime(offer.startsAt)}</strong>
        </div>
        <div>
          <span>هزینه</span>
          <strong>{formatPrice(offer.price)}</strong>
        </div>
      </div>
      {offer.status === "confirmed" || offer.paidUserIds.includes(user!.id) ? (
        <div className="success-panel">
          پرداخت تو ثبت شده و رویداد قطعی است.
        </div>
      ) : (
        <div className="payment-actions">
          <p>مهلت پرداخت: {formatDateTime(offer.paymentDeadline)}</p>
          <button
            className="button"
            onClick={() => payment.mutate(true)}
            disabled={payment.isPending}
          >
            پرداخت موفق نمایشی
          </button>
          <button
            className="button button--ghost"
            onClick={() => payment.mutate(false)}
            disabled={payment.isPending}
          >
            شبیه‌سازی پرداخت ناموفق
          </button>
          {payment.data && !payment.data.success && (
            <p className="form-error">پرداخت ناموفق بود؛ مبلغی کسر نشد.</p>
          )}
        </div>
      )}
    </>
  )
}

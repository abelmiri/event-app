import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useMemo, useState } from "react"
import { Navigate, useParams } from "react-router-dom"
import { useCatalogData } from "../../hooks/useCatalogData"
import {
  coordinationService,
  offerService,
  venueService,
  waitlistService,
} from "../../services/mockApi"
import { formatPrice } from "../../utils/formatPrice"

export function CoordinationDetailPage() {
  const { caseId = "" } = useParams()
  const queryClient = useQueryClient()
  const { activities, zones } = useCatalogData()
  const [venueId, setVenueId] = useState("")
  const [price, setPrice] = useState(320_000)
  const [startsAt, setStartsAt] = useState(
    new Date(Date.now() + 3 * 86_400_000).toISOString().slice(0, 16)
  )
  const [note, setNote] = useState("")
  const { data: coordinationCase, isLoading } = useQuery({
    queryKey: ["coordination-case", caseId],
    queryFn: () => coordinationService.get(caseId),
  })
  const { data: waitlists = [] } = useQuery({
    queryKey: ["admin-waitlists"],
    queryFn: waitlistService.adminList,
  })
  const waitlist = useMemo(
    () => waitlists.find((item) => item.id === coordinationCase?.waitlistId),
    [coordinationCase?.waitlistId, waitlists]
  )
  const { data: venues = [] } = useQuery({
    queryKey: ["ranked-venues", waitlist?.activityId, waitlist?.zoneId],
    queryFn: () => venueService.rankFor(waitlist!.activityId, waitlist!.zoneId),
    enabled: Boolean(waitlist),
  })
  const addNote = useMutation({
    mutationFn: () => coordinationService.addNote(caseId, note),
    onSuccess: async () => {
      setNote("")
      await queryClient.invalidateQueries({
        queryKey: ["coordination-case", caseId],
      })
    },
  })
  const publish = useMutation({
    mutationFn: () =>
      offerService.publish({
        caseId,
        venueId,
        startsAt: new Date(startsAt).toISOString(),
        price,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["coordination-cases"] })
      await queryClient.invalidateQueries({ queryKey: ["admin-waitlists"] })
    },
  })

  if (isLoading)
    return <div className="page-loading">در حال دریافت پرونده...</div>
  if (!coordinationCase) return <Navigate to="/admin/waitlists" replace />

  return (
    <>
      <p className="eyebrow">پرونده هماهنگی</p>
      <h1>
        {activities.find((item) => item.id === waitlist?.activityId)?.title} ·{" "}
        {zones.find((item) => item.id === waitlist?.zoneId)?.name}
      </h1>
      <div className="coordination-grid">
        <section className="admin-form">
          <h2>ثبت پیشنهاد نهایی</h2>
          <label>
            مکان پیشنهادی
            <select
              value={venueId}
              onChange={(event) => setVenueId(event.target.value)}
            >
              <option value="">انتخاب مکان</option>
              {venues.map((venue) => (
                <option value={venue.id} key={venue.id}>
                  {venue.name} — ظرفیت {venue.capacity.toLocaleString("fa-IR")}
                </option>
              ))}
            </select>
          </label>
          <label>
            زمان
            <input
              type="datetime-local"
              value={startsAt}
              onChange={(event) => setStartsAt(event.target.value)}
            />
          </label>
          <label>
            قیمت هر نفر
            <input
              type="number"
              value={price}
              onChange={(event) => setPrice(Number(event.target.value))}
            />
            <small>{formatPrice(price)}</small>
          </label>
          <button
            className="button"
            disabled={
              !venueId ||
              publish.isPending ||
              coordinationCase.status !== "open"
            }
            onClick={() => publish.mutate()}
          >
            {coordinationCase.status === "open"
              ? "ارسال پیشنهاد به اعضای صف"
              : "پیشنهاد قبلاً ارسال شده"}
          </button>
          {publish.isSuccess && (
            <p className="success-panel">پیشنهاد ساخته و برای اعضا فعال شد.</p>
          )}
        </section>
        <section>
          <h2>یادداشت تماس‌ها</h2>
          <div className="notes">
            {coordinationCase.notes.map((item, index) => (
              <p key={`${item}-${index}`}>{item}</p>
            ))}
          </div>
          <div className="note-form">
            <input
              value={note}
              placeholder="نتیجه تماس با مکان..."
              onChange={(event) => setNote(event.target.value)}
            />
            <button
              type="button"
              disabled={!note.trim()}
              onClick={() => addNote.mutate()}
            >
              ثبت
            </button>
          </div>
        </section>
      </div>
    </>
  )
}

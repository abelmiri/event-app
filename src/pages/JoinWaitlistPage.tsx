import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { Navigate, useNavigate, useParams } from "react-router-dom"
import { LazyNeshanZoneMap } from "../components/LazyNeshanZoneMap"
import { useAuth } from "../hooks/useAuth"
import {
  activityService,
  waitlistService,
  zoneService,
} from "../services/mockApi"

export function JoinWaitlistPage() {
  const { activityId = "" } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [selectedZoneId, setSelectedZoneId] = useState<string>()
  const { data: activity, isLoading: activityLoading } = useQuery({
    queryKey: ["activity", activityId],
    queryFn: () => activityService.getById(activityId),
  })
  const { data: zones = [] } = useQuery({
    queryKey: ["zones"],
    queryFn: zoneService.list,
  })
  const joinMutation = useMutation({
    mutationFn: () =>
      waitlistService.join(user!.id, activityId, selectedZoneId!),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["my-waitlists"] })
      navigate("/app/waitlists")
    },
  })

  if (activityLoading)
    return <div className="page-loading">در حال بارگذاری...</div>
  if (!activity) return <Navigate to="/activities" replace />

  return (
    <section className="section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">{activity.title}</p>
          <h1>کدام بخش شهر برایت مناسب‌تر است؟</h1>
          <p>
            موقعیت دقیق تو ثبت نمی‌شود؛ فقط یکی از محدوده‌های عمومی را انتخاب
            کن.
          </p>
        </div>
        <LazyNeshanZoneMap
          zones={zones}
          selectedZoneId={selectedZoneId}
          onSelect={(zone) => setSelectedZoneId(zone.id)}
        />
        <div className="zone-options" aria-label="انتخاب محدوده">
          {zones.map((zone) => (
            <button
              key={zone.id}
              className={selectedZoneId === zone.id ? "is-selected" : ""}
              type="button"
              onClick={() => setSelectedZoneId(zone.id)}
            >
              <strong>{zone.name}</strong>
              <span>{zone.description}</span>
            </button>
          ))}
        </div>
        {joinMutation.error && (
          <p className="form-error">{joinMutation.error.message}</p>
        )}
        <button
          className="button join-submit"
          type="button"
          disabled={!selectedZoneId || joinMutation.isPending}
          onClick={() => joinMutation.mutate()}
        >
          {joinMutation.isPending ? "در حال ثبت..." : "ورود رایگان به صف"}
        </button>
      </div>
    </section>
  )
}

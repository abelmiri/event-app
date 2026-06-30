import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useState } from "react"
import { LazyNeshanZoneMap } from "../../components/LazyNeshanZoneMap"
import {
  activityService,
  venueService,
  zoneService,
} from "../../services/mockApi"
import type { Activity } from "../../types/domain"

function ActivityRow({ activity }: { activity: Activity }) {
  const queryClient = useQueryClient()
  const [minimum, setMinimum] = useState(activity.minParticipants)
  const [maximum, setMaximum] = useState(activity.maxParticipants)
  const save = useMutation({
    mutationFn: () =>
      activityService.save({
        ...activity,
        minParticipants: minimum,
        maxParticipants: maximum,
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["activities"] }),
  })

  return (
    <div className="admin-table__row">
      <strong>{activity.title}</strong>
      <input
        aria-label={`حداقل ${activity.title}`}
        type="number"
        min="2"
        value={minimum}
        onChange={(event) => setMinimum(Number(event.target.value))}
      />
      <input
        aria-label={`حداکثر ${activity.title}`}
        type="number"
        min={minimum}
        value={maximum}
        onChange={(event) => setMaximum(Number(event.target.value))}
      />
      <button
        className="table-action"
        type="button"
        disabled={minimum > maximum || save.isPending}
        onClick={() => save.mutate()}
      >
        ذخیره
      </button>
    </div>
  )
}

export function AdminActivitiesPage() {
  const { data: activities = [] } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.listActivities,
  })
  return (
    <>
      <p className="eyebrow">قواعد تقاضا</p>
      <h1>فعالیت‌ها</h1>
      <div className="admin-table">
        <div className="admin-table__row admin-table__head">
          <span>فعالیت</span>
          <span>حداقل</span>
          <span>حداکثر</span>
          <span>عملیات</span>
        </div>
        {activities.map((activity) => (
          <ActivityRow key={activity.id} activity={activity} />
        ))}
      </div>
    </>
  )
}

export function AdminZonesPage() {
  const queryClient = useQueryClient()
  const [selectedZoneId, setSelectedZoneId] = useState<string>()
  const { data: zones = [] } = useQuery({
    queryKey: ["zones"],
    queryFn: zoneService.list,
  })
  const save = useMutation({
    mutationFn: zoneService.save,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["zones"] }),
  })
  const remove = useMutation({
    mutationFn: zoneService.remove,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["zones"] }),
  })

  const createZone = (polygon: [number, number][]) => {
    const center = polygon.reduce(
      (sum, point) =>
        [
          sum[0] + point[0] / polygon.length,
          sum[1] + point[1] / polygon.length,
        ] as [number, number],
      [0, 0] as [number, number]
    )
    save.mutate({
      id: crypto.randomUUID(),
      cityId: "tehran",
      name: `محدوده جدید ${zones.length + 1}`,
      description: "محدوده رسم‌شده توسط اپراتور",
      center,
      polygon,
    })
  }

  const updatePolygon = (zoneId: string, polygon: [number, number][]) => {
    const zone = zones.find((item) => item.id === zoneId)
    if (zone) save.mutate({ ...zone, polygon })
  }

  return (
    <>
      <p className="eyebrow">پوشش جغرافیایی</p>
      <h1>محدوده‌ها</h1>
      <p className="muted">
        برای ساخت محدوده روی فضای خالی نقشه کلیک کن و برای ویرایش، رأس‌های
        پلی‌گون موجود را جابه‌جا کن.
      </p>
      <LazyNeshanZoneMap
        zones={zones}
        selectedZoneId={selectedZoneId}
        onSelect={(zone) => setSelectedZoneId(zone.id)}
        editable
        onCreatePolygon={createZone}
        onPolygonChange={updatePolygon}
        compact
      />
      <div className="resource-grid">
        {zones.map((zone) => (
          <article
            className={selectedZoneId === zone.id ? "is-selected" : ""}
            key={zone.id}
          >
            <h3>{zone.name}</h3>
            <p>{zone.description}</p>
            <small>
              {zone.polygon.length.toLocaleString("fa-IR")} نقطه مرزی
            </small>
            <div className="resource-actions">
              <button type="button" onClick={() => setSelectedZoneId(zone.id)}>
                انتخاب
              </button>
              <button
                className="danger-link"
                type="button"
                onClick={() => remove.mutate(zone.id)}
              >
                حذف
              </button>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export function AdminVenuesPage() {
  const queryClient = useQueryClient()
  const [name, setName] = useState("")
  const [address, setAddress] = useState("")
  const [zoneId, setZoneId] = useState("center")
  const [activityId, setActivityId] = useState("catan")
  const { data: zones = [] } = useQuery({
    queryKey: ["zones"],
    queryFn: zoneService.list,
  })
  const { data: activities = [] } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.listActivities,
  })
  const { data: venues = [] } = useQuery({
    queryKey: ["venues"],
    queryFn: venueService.list,
  })
  const save = useMutation({
    mutationFn: venueService.save,
    onSuccess: async () => {
      setName("")
      setAddress("")
      await queryClient.invalidateQueries({ queryKey: ["venues"] })
    },
  })

  const submit = () => {
    const zone = zones.find((item) => item.id === zoneId)
    if (!name.trim() || !address.trim() || !zone) return
    save.mutate({
      id: crypto.randomUUID(),
      name,
      address,
      zoneId,
      location: zone.center,
      phone: "02100000000",
      capacity: 12,
      supportedActivityIds: [activityId],
      equipment: ["میز گروهی"],
      openingHours: "نیازمند هماهنگی",
    })
  }

  return (
    <>
      <p className="eyebrow">تأمین‌کنندگان اجرا</p>
      <h1>مکان‌ها</h1>
      <div className="inline-admin-form">
        <input
          aria-label="نام مکان"
          placeholder="نام مکان"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <input
          aria-label="آدرس مکان"
          placeholder="آدرس"
          value={address}
          onChange={(event) => setAddress(event.target.value)}
        />
        <select
          aria-label="محدوده مکان"
          value={zoneId}
          onChange={(event) => setZoneId(event.target.value)}
        >
          {zones.map((zone) => (
            <option key={zone.id} value={zone.id}>
              {zone.name}
            </option>
          ))}
        </select>
        <select
          aria-label="فعالیت قابل اجرا"
          value={activityId}
          onChange={(event) => setActivityId(event.target.value)}
        >
          {activities.map((activity) => (
            <option key={activity.id} value={activity.id}>
              {activity.title}
            </option>
          ))}
        </select>
        <button className="button button--small" type="button" onClick={submit}>
          افزودن مکان
        </button>
      </div>
      <div className="resource-grid">
        {venues.map((venue) => (
          <article key={venue.id}>
            <h3>{venue.name}</h3>
            <p>{venue.address}</p>
            <small>
              ظرفیت {venue.capacity.toLocaleString("fa-IR")} نفر ·{" "}
              {venue.openingHours}
            </small>
            <div className="chips">
              {venue.equipment.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

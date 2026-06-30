import { useQuery } from "@tanstack/react-query"
import {
  coordinationService,
  demoService,
  venueService,
  waitlistService,
} from "../../services/mockApi"

export function AdminDashboardPage() {
  const { data: waitlists = [] } = useQuery({
    queryKey: ["admin-waitlists"],
    queryFn: waitlistService.adminList,
  })
  const { data: cases = [] } = useQuery({
    queryKey: ["coordination-cases"],
    queryFn: coordinationService.list,
  })
  const { data: venues = [] } = useQuery({
    queryKey: ["venues"],
    queryFn: venueService.list,
  })

  return (
    <>
      <p className="eyebrow">تصویر امروز</p>
      <h1>مرکز عملیات</h1>
      <div className="stats-grid">
        <article>
          <strong>{waitlists.length.toLocaleString("fa-IR")}</strong>
          <span>صف فعال</span>
        </article>
        <article>
          <strong>
            {cases
              .filter((item) => item.status === "open")
              .length.toLocaleString("fa-IR")}
          </strong>
          <span>نیازمند هماهنگی</span>
        </article>
        <article>
          <strong>{venues.length.toLocaleString("fa-IR")}</strong>
          <span>مکان همکار</span>
        </article>
      </div>
      <div className="info-panel">
        برای دمو: با حساب کاربری عادی وارد صف Catan مرکز تهران شو تا پرونده
        هماهنگی اینجا به‌صورت خودکار ساخته شود.
        <button
          className="text-button"
          type="button"
          onClick={async () => {
            await demoService.reset()
            window.location.assign("/")
          }}
        >
          بازنشانی کامل داده‌های دمو
        </button>
      </div>
    </>
  )
}

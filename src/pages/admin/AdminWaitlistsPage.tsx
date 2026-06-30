import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { useCatalogData } from "../../hooks/useCatalogData"
import { coordinationService, waitlistService } from "../../services/mockApi"
import { demandStatusLabels } from "../../utils/domainFormatters"

export function AdminWaitlistsPage() {
  const { activities, zones } = useCatalogData()
  const { data: waitlists = [] } = useQuery({
    queryKey: ["admin-waitlists"],
    queryFn: waitlistService.adminList,
  })
  const { data: cases = [] } = useQuery({
    queryKey: ["coordination-cases"],
    queryFn: coordinationService.list,
  })

  return (
    <>
      <p className="eyebrow">اطلاعات محرمانه عملیات</p>
      <h1>صف‌ها و حدنصاب</h1>
      <div className="admin-table admin-table--wide">
        <div className="admin-table__row admin-table__head">
          <span>فعالیت</span>
          <span>محدوده</span>
          <span>تعداد واقعی</span>
          <span>وضعیت</span>
          <span>عملیات</span>
        </div>
        {waitlists.map((waitlist) => {
          const coordinationCase = cases.find(
            (item) => item.waitlistId === waitlist.id
          )
          return (
            <div className="admin-table__row" key={waitlist.id}>
              <strong>
                {
                  activities.find((item) => item.id === waitlist.activityId)
                    ?.title
                }
              </strong>
              <span>
                {zones.find((item) => item.id === waitlist.zoneId)?.name}
              </span>
              <span>{waitlist.activeCount.toLocaleString("fa-IR")} نفر</span>
              <span>{demandStatusLabels[waitlist.status]}</span>
              <span>
                {coordinationCase ? (
                  <Link to={`/admin/coordination/${coordinationCase.id}`}>
                    بازکردن پرونده
                  </Link>
                ) : (
                  "هنوز به حدنصاب نرسیده"
                )}
              </span>
            </div>
          )
        })}
      </div>
    </>
  )
}

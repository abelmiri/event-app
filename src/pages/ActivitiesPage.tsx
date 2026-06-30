import { useQuery } from "@tanstack/react-query"
import { ActivityCard } from "../components/ActivityCard"
import { activityService } from "../services/mockApi"

export function ActivitiesPage() {
  const { data: activities = [], isLoading } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.listActivities,
  })

  return (
    <section className="section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">انتخاب با تو، هماهنگی با ما</p>
          <h1>دوست داری این هفته چه کار کنی؟</h1>
          <p>
            فعالیت را انتخاب کن؛ وقتی آدم‌های کافی نزدیکت باشند خبرت می‌کنیم.
          </p>
        </div>
        {isLoading ? (
          <div className="page-loading">در حال دریافت فعالیت‌ها...</div>
        ) : (
          <div className="activities-grid">
            {activities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

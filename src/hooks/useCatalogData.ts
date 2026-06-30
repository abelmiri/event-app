import { useQuery } from "@tanstack/react-query"
import { activityService, venueService, zoneService } from "../services/mockApi"

export function useCatalogData() {
  const activities = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.listActivities,
  })
  const zones = useQuery({ queryKey: ["zones"], queryFn: zoneService.list })
  const venues = useQuery({ queryKey: ["venues"], queryFn: venueService.list })

  return {
    activities: activities.data ?? [],
    zones: zones.data ?? [],
    venues: venues.data ?? [],
    isLoading: activities.isLoading || zones.isLoading || venues.isLoading,
  }
}

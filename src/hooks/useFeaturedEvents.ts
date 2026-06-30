import { useMemo } from "react"
import { getFeaturedEvents } from "../services/events"
import { useAppStore } from "../store/useAppStore"

export function useFeaturedEvents() {
  const selectedCity = useAppStore((state) => state.selectedCity)

  return useMemo(() => getFeaturedEvents(selectedCity), [selectedCity])
}

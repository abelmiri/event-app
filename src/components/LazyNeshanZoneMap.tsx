import { lazy, Suspense } from "react"
import type { NeshanZoneMapProps } from "./NeshanZoneMap"

const LazyMap = lazy(() =>
  import("./NeshanZoneMap").then((module) => ({
    default: module.NeshanZoneMap,
  }))
)

export function LazyNeshanZoneMap(props: NeshanZoneMapProps) {
  return (
    <Suspense
      fallback={<div className="map-fallback">در حال آماده‌سازی نقشه...</div>}
    >
      <LazyMap {...props} />
    </Suspense>
  )
}

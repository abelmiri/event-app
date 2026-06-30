import { useEffect, useRef, useState } from "react"
import NeshanMap from "@neshan-maps-platform/react-openlayers"
import type { Map as OlMap } from "@neshan-maps-platform/ol"
import type { MapType } from "@neshan-maps-platform/ol/Map"
import Feature from "@neshan-maps-platform/ol/Feature"
import Polygon from "@neshan-maps-platform/ol/geom/Polygon"
import Draw from "@neshan-maps-platform/ol/interaction/Draw"
import Modify from "@neshan-maps-platform/ol/interaction/Modify"
import VectorLayer from "@neshan-maps-platform/ol/layer/Vector"
import VectorSource from "@neshan-maps-platform/ol/source/Vector"
import { fromLonLat, toLonLat } from "@neshan-maps-platform/ol/proj"
import Fill from "@neshan-maps-platform/ol/style/Fill"
import Stroke from "@neshan-maps-platform/ol/style/Stroke"
import Style from "@neshan-maps-platform/ol/style/Style"
import { env } from "../config/env"
import type { ServiceZone } from "../types/domain"

export interface NeshanZoneMapProps {
  zones: ServiceZone[]
  selectedZoneId?: string
  onSelect?: (zone: ServiceZone) => void
  compact?: boolean
  editable?: boolean
  onPolygonChange?: (zoneId: string, polygon: [number, number][]) => void
  onCreatePolygon?: (polygon: [number, number][]) => void
}

function zoneStyle(selected: boolean) {
  return new Style({
    fill: new Fill({
      color: selected
        ? "rgba(102, 86, 217, 0.38)"
        : "rgba(255, 138, 101, 0.22)",
    }),
    stroke: new Stroke({
      color: selected ? "#6656d9" : "#e76f51",
      width: selected ? 3 : 2,
    }),
  })
}

export function NeshanZoneMap({
  zones,
  selectedZoneId,
  onSelect,
  compact = false,
  editable = false,
  onPolygonChange,
  onCreatePolygon,
}: NeshanZoneMapProps) {
  const sourceRef = useRef(new VectorSource())
  const zonesRef = useRef(zones)
  const onSelectRef = useRef(onSelect)
  const onPolygonChangeRef = useRef(onPolygonChange)
  const onCreatePolygonRef = useRef(onCreatePolygon)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    zonesRef.current = zones
    onSelectRef.current = onSelect
    onPolygonChangeRef.current = onPolygonChange
    onCreatePolygonRef.current = onCreatePolygon
    const source = sourceRef.current
    source.clear()
    zones.forEach((zone) => {
      const feature = new Feature({
        geometry: new Polygon([
          zone.polygon.map(([longitude, latitude]) =>
            fromLonLat([longitude, latitude])
          ),
        ]),
      })
      feature.set("zoneId", zone.id)
      feature.setStyle(zoneStyle(zone.id === selectedZoneId))
      source.addFeature(feature)
    })
  }, [selectedZoneId, zones])

  const handleInit = (map: OlMap) => {
    map.addLayer(new VectorLayer({ source: sourceRef.current }))
    map.on("click", (event) => {
      const feature = map.getFeaturesAtPixel(event.pixel)[0] as
        Feature | undefined
      const zoneId = feature?.get("zoneId") as string | undefined
      const zone = zonesRef.current.find((item) => item.id === zoneId)
      if (zone) onSelectRef.current?.(zone)
    })
    map.on("pointermove", (event) => {
      map.getTargetElement().style.cursor = map.hasFeatureAtPixel(event.pixel)
        ? "pointer"
        : ""
    })
    if (editable) {
      const modify = new Modify({ source: sourceRef.current })
      modify.on("modifyend", (event) => {
        const feature = event.features.getArray()[0] as Feature | undefined
        const geometry = feature?.getGeometry() as Polygon | undefined
        const zoneId = feature?.get("zoneId") as string | undefined
        if (!geometry || !zoneId) return
        const polygon = geometry
          .getCoordinates()[0]
          .map((coordinate) => toLonLat(coordinate) as [number, number])
        onPolygonChangeRef.current?.(zoneId, polygon)
      })
      map.addInteraction(modify)

      const draw = new Draw({ source: sourceRef.current, type: "Polygon" })
      draw.on("drawend", (event) => {
        const geometry = event.feature.getGeometry() as Polygon
        const polygon = geometry
          .getCoordinates()[0]
          .map((coordinate) => toLonLat(coordinate) as [number, number])
        onCreatePolygonRef.current?.(polygon)
      })
      map.addInteraction(draw)
    }
    setIsReady(true)
  }

  if (!env.neshanMapKey) {
    return (
      <div className="map-fallback" role="status">
        کلید نقشه نشان تنظیم نشده است. همچنان می‌توانی محدوده را از فهرست انتخاب
        کنی.
      </div>
    )
  }

  return (
    <div className={`zone-map ${compact ? "zone-map--compact" : ""}`}>
      {!isReady && (
        <div className="map-overlay">در حال بارگذاری نقشه نشان...</div>
      )}
      <NeshanMap
        mapKey={env.neshanMapKey}
        defaultType={env.neshanMapType as MapType}
        center={{ latitude: 35.71, longitude: 51.39 }}
        zoom={10.8}
        poi
        traffic={false}
        onInit={handleInit}
        style={{ width: "100%", height: compact ? "320px" : "480px" }}
      />
    </div>
  )
}

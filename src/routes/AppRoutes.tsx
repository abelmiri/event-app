import { Route, Routes } from "react-router-dom"
import { MainLayout } from "../layouts/MainLayout"
import { HomePage } from "../pages/HomePage"
import { PlaceholderPage } from "../pages/PlaceholderPage"

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="events" element={<PlaceholderPage title="رویدادها" />} />
        <Route path="about" element={<PlaceholderPage title="درباره ما" />} />
        <Route path="*" element={<PlaceholderPage title="صفحه پیدا نشد" />} />
      </Route>
    </Routes>
  )
}

import { Navigate, Route, Routes } from "react-router-dom"
import { AdminLayout } from "../layouts/AdminLayout"
import { DashboardLayout } from "../layouts/DashboardLayout"
import { MainLayout } from "../layouts/MainLayout"
import { ActivitiesPage } from "../pages/ActivitiesPage"
import { ActivityPage } from "../pages/ActivityPage"
import { HomePage } from "../pages/HomePage"
import { JoinWaitlistPage } from "../pages/JoinWaitlistPage"
import { PlaceholderPage } from "../pages/PlaceholderPage"
import { NotificationsPage } from "../pages/app/NotificationsPage"
import { OfferDetailPage } from "../pages/app/OfferDetailPage"
import { OffersPage } from "../pages/app/OffersPage"
import { UserEventsPage } from "../pages/app/UserEventsPage"
import { WaitlistsPage } from "../pages/app/WaitlistsPage"
import { AdminDashboardPage } from "../pages/admin/AdminDashboardPage"
import {
  AdminActivitiesPage,
  AdminVenuesPage,
  AdminZonesPage,
} from "../pages/admin/AdminResourcesPage"
import { AdminWaitlistsPage } from "../pages/admin/AdminWaitlistsPage"
import { CoordinationDetailPage } from "../pages/admin/CoordinationDetailPage"
import { PhoneAuthPage } from "../pages/auth/PhoneAuthPage"
import { VerifyAuthPage } from "../pages/auth/VerifyAuthPage"
import { ProtectedRoute } from "./ProtectedRoute"

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="activities" element={<ActivitiesPage />} />
        <Route path="activities/:slug" element={<ActivityPage />} />
        <Route path="about" element={<PlaceholderPage title="درباره ما" />} />

        <Route element={<ProtectedRoute roles={["user"]} />}>
          <Route path="join/:activityId" element={<JoinWaitlistPage />} />
          <Route path="app" element={<DashboardLayout />}>
            <Route index element={<Navigate to="waitlists" replace />} />
            <Route path="waitlists" element={<WaitlistsPage />} />
            <Route path="offers" element={<OffersPage />} />
            <Route path="offers/:offerId" element={<OfferDetailPage />} />
            <Route path="events" element={<UserEventsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute roles={["admin", "operator"]} />}>
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="activities" element={<AdminActivitiesPage />} />
            <Route path="zones" element={<AdminZonesPage />} />
            <Route path="venues" element={<AdminVenuesPage />} />
            <Route path="waitlists" element={<AdminWaitlistsPage />} />
            <Route
              path="coordination/:caseId"
              element={<CoordinationDetailPage />}
            />
          </Route>
        </Route>
      </Route>

      <Route path="auth/phone" element={<PhoneAuthPage />} />
      <Route path="auth/verify" element={<VerifyAuthPage />} />
      <Route path="*" element={<PlaceholderPage title="صفحه پیدا نشد" />} />
    </Routes>
  )
}

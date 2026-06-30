export type UserRole = "user" | "operator" | "admin"
export type DemandStatus =
  "collecting" | "nearThreshold" | "coordinating" | "offerSent" | "confirmed"

export interface UserProfile {
  id: string
  phone: string
  name: string
  role: UserRole
}

export interface Category {
  id: string
  slug: string
  title: string
  description: string
  icon: string
}

export interface Activity {
  id: string
  categoryId: string
  slug: string
  title: string
  summary: string
  description: string
  minParticipants: number
  maxParticipants: number
  durationMinutes: number
  equipment: string[]
  accent: string
}

export interface City {
  id: string
  name: string
  center: [number, number]
}

export interface ServiceZone {
  id: string
  cityId: string
  name: string
  description: string
  center: [number, number]
  polygon: [number, number][]
}

export interface Venue {
  id: string
  name: string
  zoneId: string
  location: [number, number]
  address: string
  phone: string
  capacity: number
  supportedActivityIds: string[]
  equipment: string[]
  openingHours: string
}

export interface WaitlistMembership {
  id: string
  userId: string
  activityId: string
  zoneId: string
  joinedAt: string
  expiresAt: string
  active: boolean
}

export interface Waitlist {
  id: string
  activityId: string
  zoneId: string
  status: DemandStatus
  createdAt: string
}

export interface CoordinationCase {
  id: string
  waitlistId: string
  status: "open" | "offered" | "confirmed" | "cancelled"
  createdAt: string
  notes: string[]
}

export interface EventOffer {
  id: string
  coordinationCaseId: string
  activityId: string
  zoneId: string
  venueId: string
  startsAt: string
  price: number
  capacity: number
  paymentDeadline: string
  recipientUserIds: string[]
  paidUserIds: string[]
  status: "paymentPending" | "confirmed" | "expired" | "cancelled"
}

export interface Payment {
  id: string
  offerId: string
  userId: string
  amount: number
  status: "successful" | "failed"
  createdAt: string
}

export interface ConfirmedEvent {
  id: string
  offerId: string
  activityId: string
  venueId: string
  startsAt: string
  participantUserIds: string[]
}

export interface AppNotification {
  id: string
  userId: string
  title: string
  body: string
  createdAt: string
  read: boolean
  href?: string
}

export interface PublicWaitlist {
  id: string
  activityId: string
  zoneId: string
  status: DemandStatus
  membership?: WaitlistMembership
}

export interface MockDatabase {
  users: UserProfile[]
  categories: Category[]
  activities: Activity[]
  cities: City[]
  zones: ServiceZone[]
  venues: Venue[]
  waitlists: Waitlist[]
  memberships: WaitlistMembership[]
  coordinationCases: CoordinationCase[]
  offers: EventOffer[]
  payments: Payment[]
  events: ConfirmedEvent[]
  notifications: AppNotification[]
}

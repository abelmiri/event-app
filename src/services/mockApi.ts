import {
  addNotification,
  getSession,
  readDb,
  resetDb,
  setSession,
  withLatency,
  writeDb,
} from "./mockDb"
import type {
  Activity,
  AppNotification,
  CoordinationCase,
  EventOffer,
  PublicWaitlist,
  ServiceZone,
  UserProfile,
  Venue,
  Waitlist,
} from "../types/domain"

const DAY = 86_400_000
const MOCK_OTP = "12345"

function activeMemberships(activityId: string, zoneId: string) {
  const now = Date.now()
  return readDb().memberships.filter(
    (membership) =>
      membership.activityId === activityId &&
      membership.zoneId === zoneId &&
      membership.active &&
      new Date(membership.expiresAt).getTime() > now
  )
}

function statusFor(count: number, activity: Activity) {
  if (count >= activity.minParticipants) return "coordinating" as const
  if (count >= Math.max(1, activity.minParticipants - 1))
    return "nearThreshold" as const
  return "collecting" as const
}

export const authService = {
  restoreSession: async () => withLatency(getSession(), 80),
  requestOtp: async (phone: string) => {
    if (!/^09\d{9}$/.test(phone)) throw new Error("شماره موبایل معتبر نیست.")
    return withLatency({ phone, devCode: MOCK_OTP, expiresInSeconds: 120 })
  },
  verifyOtp: async (phone: string, code: string) => {
    if (code !== MOCK_OTP) throw new Error("کد واردشده صحیح نیست.")

    const database = readDb()
    let user = database.users.find((item) => item.phone === phone)
    if (!user) {
      const role =
        phone === "09120000000"
          ? "admin"
          : phone === "09121111111"
            ? "operator"
            : "user"
      user = {
        id: crypto.randomUUID(),
        phone,
        name:
          role === "admin"
            ? "مدیر دمو"
            : role === "operator"
              ? "اپراتور دمو"
              : "همراه تازه",
        role,
      }
      database.users.push(user)
      writeDb(database)
    }
    setSession(user)
    return withLatency(user)
  },
  signOut: async () => {
    setSession(null)
    await withLatency(true, 80)
  },
}

export const activityService = {
  listCategories: async () => withLatency(readDb().categories),
  listActivities: async () => withLatency(readDb().activities),
  getBySlug: async (slug: string) =>
    withLatency(
      readDb().activities.find((activity) => activity.slug === slug) ?? null
    ),
  getById: async (id: string) =>
    withLatency(
      readDb().activities.find((activity) => activity.id === id) ?? null
    ),
  save: async (activity: Activity) => {
    const database = readDb()
    const index = database.activities.findIndex(
      (item) => item.id === activity.id
    )
    if (index >= 0) database.activities[index] = activity
    else database.activities.push(activity)
    writeDb(database)
    return withLatency(activity)
  },
}

export const zoneService = {
  list: async () => withLatency(readDb().zones),
  save: async (zone: ServiceZone) => {
    const database = readDb()
    const index = database.zones.findIndex((item) => item.id === zone.id)
    if (index >= 0) database.zones[index] = zone
    else database.zones.push(zone)
    writeDb(database)
    return withLatency(zone)
  },
  remove: async (zoneId: string) => {
    const database = readDb()
    database.zones = database.zones.filter((zone) => zone.id !== zoneId)
    writeDb(database)
    return withLatency(true)
  },
}

export const venueService = {
  list: async () => withLatency(readDb().venues),
  rankFor: async (activityId: string, zoneId: string) => {
    const venues = readDb()
      .venues.filter((venue) => venue.supportedActivityIds.includes(activityId))
      .sort((a, b) => Number(b.zoneId === zoneId) - Number(a.zoneId === zoneId))
    return withLatency(venues)
  },
  save: async (venue: Venue) => {
    const database = readDb()
    const index = database.venues.findIndex((item) => item.id === venue.id)
    if (index >= 0) database.venues[index] = venue
    else database.venues.push(venue)
    writeDb(database)
    return withLatency(venue)
  },
}

export const waitlistService = {
  listMine: async (userId: string): Promise<PublicWaitlist[]> => {
    const database = readDb()
    const memberships = database.memberships.filter(
      (item) =>
        item.userId === userId &&
        item.active &&
        new Date(item.expiresAt).getTime() > Date.now()
    )
    return withLatency(
      memberships.map((membership) => {
        const waitlist = database.waitlists.find(
          (item) =>
            item.activityId === membership.activityId &&
            item.zoneId === membership.zoneId
        )!
        return { ...waitlist, membership }
      })
    )
  },
  getStatus: async (activityId: string, zoneId: string) => {
    const database = readDb()
    const activity = database.activities.find((item) => item.id === activityId)!
    const count = database.memberships.filter(
      (item) =>
        item.activityId === activityId &&
        item.zoneId === zoneId &&
        item.active &&
        new Date(item.expiresAt).getTime() > Date.now()
    ).length
    return withLatency(statusFor(count, activity))
  },
  join: async (userId: string, activityId: string, zoneId: string) => {
    const database = readDb()
    const now = new Date()

    database.memberships.forEach((membership) => {
      if (
        membership.userId === userId &&
        membership.activityId === activityId
      ) {
        membership.active = false
      }
    })

    const membership = {
      id: crypto.randomUUID(),
      userId,
      activityId,
      zoneId,
      joinedAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + 30 * DAY).toISOString(),
      active: true,
    }
    database.memberships.push(membership)

    let waitlist = database.waitlists.find(
      (item) => item.activityId === activityId && item.zoneId === zoneId
    )
    if (!waitlist) {
      waitlist = {
        id: crypto.randomUUID(),
        activityId,
        zoneId,
        status: "collecting",
        createdAt: now.toISOString(),
      }
      database.waitlists.push(waitlist)
    }

    const activity = database.activities.find((item) => item.id === activityId)!
    const count = database.memberships.filter(
      (item) =>
        item.activityId === activityId &&
        item.zoneId === zoneId &&
        item.active &&
        new Date(item.expiresAt).getTime() > Date.now()
    ).length
    waitlist.status = statusFor(count, activity)

    if (
      count >= activity.minParticipants &&
      !database.coordinationCases.some(
        (item) =>
          item.waitlistId === waitlist!.id && item.status !== "cancelled"
      )
    ) {
      database.coordinationCases.push({
        id: crypto.randomUUID(),
        waitlistId: waitlist.id,
        status: "open",
        createdAt: now.toISOString(),
        notes: ["پرونده پس از رسیدن صف به حدنصاب ساخته شد."],
      })
    }

    addNotification(database, {
      userId,
      title: "به صف اضافه شدی",
      body: `عضویت تو تا ${new Intl.DateTimeFormat("fa-IR").format(
        new Date(membership.expiresAt)
      )} معتبر است.`,
      href: "/app/waitlists",
    })
    writeDb(database)
    return withLatency({ ...waitlist, membership })
  },
  renew: async (membershipId: string) => {
    const database = readDb()
    const membership = database.memberships.find(
      (item) => item.id === membershipId
    )
    if (!membership) throw new Error("عضویت پیدا نشد.")
    membership.expiresAt = new Date(Date.now() + 30 * DAY).toISOString()
    membership.active = true
    writeDb(database)
    return withLatency(membership)
  },
  leave: async (membershipId: string) => {
    const database = readDb()
    const membership = database.memberships.find(
      (item) => item.id === membershipId
    )
    if (membership) membership.active = false
    writeDb(database)
    return withLatency(true)
  },
  adminList: async () => {
    const database = readDb()
    return withLatency(
      database.waitlists.map((waitlist) => ({
        ...waitlist,
        activeCount: database.memberships.filter(
          (item) =>
            item.activityId === waitlist.activityId &&
            item.zoneId === waitlist.zoneId &&
            item.active &&
            new Date(item.expiresAt).getTime() > Date.now()
        ).length,
      }))
    )
  },
}

export const coordinationService = {
  list: async () => withLatency(readDb().coordinationCases),
  get: async (id: string) => {
    const database = readDb()
    return withLatency(
      database.coordinationCases.find((item) => item.id === id) ?? null
    )
  },
  addNote: async (id: string, note: string) => {
    const database = readDb()
    const coordinationCase = database.coordinationCases.find(
      (item) => item.id === id
    )
    if (!coordinationCase) throw new Error("پرونده پیدا نشد.")
    coordinationCase.notes.push(note)
    writeDb(database)
    return withLatency(coordinationCase)
  },
}

interface PublishOfferInput {
  caseId: string
  venueId: string
  startsAt: string
  price: number
}

export const offerService = {
  listMine: async (userId: string) =>
    withLatency(
      readDb().offers.filter((offer) => offer.recipientUserIds.includes(userId))
    ),
  get: async (id: string) =>
    withLatency(readDb().offers.find((offer) => offer.id === id) ?? null),
  publish: async (input: PublishOfferInput): Promise<EventOffer> => {
    const database = readDb()
    const coordinationCase = database.coordinationCases.find(
      (item) => item.id === input.caseId
    )
    if (!coordinationCase) throw new Error("پرونده پیدا نشد.")
    const waitlist = database.waitlists.find(
      (item) => item.id === coordinationCase.waitlistId
    )!
    const activity = database.activities.find(
      (item) => item.id === waitlist.activityId
    )!
    const members = database.memberships
      .filter(
        (item) =>
          item.activityId === waitlist.activityId &&
          item.zoneId === waitlist.zoneId &&
          item.active
      )
      .sort((a, b) => a.joinedAt.localeCompare(b.joinedAt))
      .slice(0, activity.maxParticipants)

    const offer: EventOffer = {
      id: crypto.randomUUID(),
      coordinationCaseId: coordinationCase.id,
      activityId: waitlist.activityId,
      zoneId: waitlist.zoneId,
      venueId: input.venueId,
      startsAt: input.startsAt,
      price: input.price,
      capacity: activity.maxParticipants,
      paymentDeadline: new Date(Date.now() + 24 * 3_600_000).toISOString(),
      recipientUserIds: members.map((item) => item.userId),
      paidUserIds: members
        .filter((item) => item.userId.startsWith("seed-"))
        .slice(0, activity.minParticipants - 1)
        .map((item) => item.userId),
      status: "paymentPending",
    }
    database.offers.push(offer)
    coordinationCase.status = "offered"
    waitlist.status = "offerSent"
    offer.recipientUserIds.forEach((userId) =>
      addNotification(database, {
        userId,
        title: "پیشنهاد رویداد آماده است",
        body: "زمان و مکان هماهنگ شد؛ برای قطعی‌کردن حضورت پرداخت کن.",
        href: `/app/offers/${offer.id}`,
      })
    )
    writeDb(database)
    return withLatency(offer)
  },
}

export const paymentService = {
  pay: async (offerId: string, userId: string, succeed = true) => {
    const database = readDb()
    const offer = database.offers.find((item) => item.id === offerId)
    if (!offer) throw new Error("پیشنهاد پیدا نشد.")
    if (new Date(offer.paymentDeadline).getTime() < Date.now())
      throw new Error("مهلت پرداخت تمام شده است.")

    database.payments.push({
      id: crypto.randomUUID(),
      offerId,
      userId,
      amount: offer.price,
      status: succeed ? "successful" : "failed",
      createdAt: new Date().toISOString(),
    })
    if (succeed && !offer.paidUserIds.includes(userId)) {
      offer.paidUserIds.push(userId)
    }

    const activity = database.activities.find(
      (item) => item.id === offer.activityId
    )!
    if (offer.paidUserIds.length >= activity.minParticipants) {
      offer.status = "confirmed"
      const coordinationCase = database.coordinationCases.find(
        (item) => item.id === offer.coordinationCaseId
      )!
      coordinationCase.status = "confirmed"
      const waitlist = database.waitlists.find(
        (item) => item.id === coordinationCase.waitlistId
      )!
      waitlist.status = "confirmed"
      if (!database.events.some((item) => item.offerId === offer.id)) {
        database.events.push({
          id: crypto.randomUUID(),
          offerId: offer.id,
          activityId: offer.activityId,
          venueId: offer.venueId,
          startsAt: offer.startsAt,
          participantUserIds: offer.paidUserIds,
        })
      }
    }

    addNotification(database, {
      userId,
      title: succeed ? "پرداخت موفق بود" : "پرداخت ناموفق بود",
      body: succeed
        ? "جای تو ثبت شد. وضعیت نهایی رویداد را در داشبورد ببین."
        : "مبلغی کسر نشد؛ دوباره تلاش کن.",
      href: "/app/events",
    })
    writeDb(database)
    return withLatency({
      success: succeed,
      confirmed: offer.status === "confirmed",
    })
  },
}

export const notificationService = {
  listMine: async (userId: string): Promise<AppNotification[]> =>
    withLatency(
      readDb().notifications.filter((item) => item.userId === userId)
    ),
}

export const eventService = {
  listMine: async (userId: string) =>
    withLatency(
      readDb().events.filter((event) =>
        event.participantUserIds.includes(userId)
      )
    ),
}

export const demoService = {
  reset: async () => withLatency(resetDb()),
}

export function getActivityForWaitlist(waitlist: Waitlist) {
  return readDb().activities.find((item) => item.id === waitlist.activityId)
}

export function getCaseWaitlist(coordinationCase: CoordinationCase) {
  return readDb().waitlists.find(
    (item) => item.id === coordinationCase.waitlistId
  )
}

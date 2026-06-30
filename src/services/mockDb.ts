import type {
  Activity,
  AppNotification,
  Category,
  City,
  MockDatabase,
  ServiceZone,
  UserProfile,
  Venue,
  WaitlistMembership,
} from "../types/domain"

const DB_KEY = "ham-rouydad-mock-db-v1"
const SESSION_KEY = "ham-rouydad-session-v1"
const DAY = 86_400_000

const categories: Category[] = [
  {
    id: "board-games",
    slug: "board-games",
    title: "بردگیم",
    description: "از بازی‌های استراتژیک تا دورهمی‌های سبک و سریع",
    icon: "🎲",
  },
  {
    id: "sports",
    slug: "sports",
    title: "ورزش گروهی",
    description: "یک تیم نزدیک خودت برای تحرک و رقابت پیدا کن",
    icon: "⚽",
  },
  {
    id: "culture",
    slug: "culture",
    title: "کتاب و گفت‌وگو",
    description: "جمع‌هایی برای خواندن، شنیدن و فکرکردن",
    icon: "📚",
  },
]

const activities: Activity[] = [
  {
    id: "catan",
    categoryId: "board-games",
    slug: "catan",
    title: "Catan",
    summary: "تجارت، مذاکره و ساختن یک جزیره با آدم‌های تازه",
    description:
      "اگر Catan دوست داری اما همیشه جمع چهارنفره آماده نداری، محدوده‌ات را انتخاب کن تا گروه نزدیک تو شکل بگیرد.",
    minParticipants: 4,
    maxParticipants: 8,
    durationMinutes: 150,
    equipment: ["بازی Catan", "میز چهارنفره"],
    accent: "linear-gradient(135deg, #ffb86c, #e76f51)",
  },
  {
    id: "mafia",
    categoryId: "board-games",
    slug: "mafia",
    title: "مافیا",
    summary: "یک شب نقش‌آفرینی، استدلال و بلوف",
    description: "گروه محلی مافیا با گرداننده و فضای مناسب تشکیل بده.",
    minParticipants: 8,
    maxParticipants: 14,
    durationMinutes: 180,
    equipment: ["کارت نقش", "گرداننده"],
    accent: "linear-gradient(135deg, #667eea, #3d3b8e)",
  },
  {
    id: "chess",
    categoryId: "board-games",
    slug: "chess",
    title: "شطرنج دوستانه",
    summary: "رقابت‌های کوتاه و آشنایی با شطرنج‌بازهای اطراف",
    description: "برای یک عصر شطرنج آزاد در کافه‌های نزدیک اعلام آمادگی کن.",
    minParticipants: 4,
    maxParticipants: 12,
    durationMinutes: 120,
    equipment: ["صفحه شطرنج"],
    accent: "linear-gradient(135deg, #a8d8c8, #357a68)",
  },
  {
    id: "football",
    categoryId: "sports",
    slug: "football",
    title: "فوتبال پنج‌نفره",
    summary: "تیم نزدیکت را پیدا کن و زمین را به ما بسپار",
    description:
      "بازیکنان یک محدوده جمع می‌شوند و اپراتور زمین را هماهنگ می‌کند.",
    minParticipants: 10,
    maxParticipants: 14,
    durationMinutes: 90,
    equipment: ["توپ", "زمین چمن مصنوعی"],
    accent: "linear-gradient(135deg, #84fab0, #2f855a)",
  },
  {
    id: "book-club",
    categoryId: "culture",
    slug: "book-club",
    title: "باشگاه کتاب",
    summary: "یک کتاب، چند نگاه و گفت‌وگویی بدون عجله",
    description: "به جمع کتاب‌خوان‌های محدوده خودت اضافه شو.",
    minParticipants: 5,
    maxParticipants: 10,
    durationMinutes: 120,
    equipment: ["فضای آرام"],
    accent: "linear-gradient(135deg, #fbc2eb, #a18cd1)",
  },
]

const cities: City[] = [
  { id: "tehran", name: "تهران", center: [51.389, 35.6892] },
]

const zones: ServiceZone[] = [
  {
    id: "north",
    cityId: "tehran",
    name: "شمال تهران",
    description: "تجریش، قیطریه و پاسداران",
    center: [51.426, 35.795],
    polygon: [
      [51.35, 35.76],
      [51.49, 35.76],
      [51.49, 35.84],
      [51.35, 35.84],
      [51.35, 35.76],
    ],
  },
  {
    id: "center",
    cityId: "tehran",
    name: "مرکز تهران",
    description: "ولیعصر، انقلاب و یوسف‌آباد",
    center: [51.405, 35.715],
    polygon: [
      [51.35, 35.68],
      [51.45, 35.68],
      [51.45, 35.755],
      [51.35, 35.755],
      [51.35, 35.68],
    ],
  },
  {
    id: "east",
    cityId: "tehran",
    name: "شرق تهران",
    description: "تهرانپارس، نارمک و پیروزی",
    center: [51.505, 35.705],
    polygon: [
      [51.45, 35.66],
      [51.57, 35.66],
      [51.57, 35.76],
      [51.45, 35.76],
      [51.45, 35.66],
    ],
  },
  {
    id: "west",
    cityId: "tehran",
    name: "غرب تهران",
    description: "صادقیه، اکباتان و شهرک غرب",
    center: [51.295, 35.72],
    polygon: [
      [51.22, 35.67],
      [51.35, 35.67],
      [51.35, 35.77],
      [51.22, 35.77],
      [51.22, 35.67],
    ],
  },
  {
    id: "south",
    cityId: "tehran",
    name: "جنوب تهران",
    description: "نازی‌آباد، شوش و راه‌آهن",
    center: [51.405, 35.63],
    polygon: [
      [51.33, 35.57],
      [51.48, 35.57],
      [51.48, 35.68],
      [51.33, 35.68],
      [51.33, 35.57],
    ],
  },
]

const venues: Venue[] = [
  {
    id: "didar-cafe",
    name: "کافه دیدار",
    zoneId: "center",
    location: [51.401, 35.724],
    address: "یوسف‌آباد، خیابان جهان‌آرا",
    phone: "02188000001",
    capacity: 16,
    supportedActivityIds: ["catan", "mafia", "chess", "book-club"],
    equipment: ["میز گروهی", "بازی Catan", "صفحه شطرنج"],
    openingHours: "هر روز ۱۰ تا ۲۳",
  },
  {
    id: "north-table",
    name: "خانه بازی شمال",
    zoneId: "north",
    location: [51.431, 35.79],
    address: "قیطریه، بلوار اندرزگو",
    phone: "02122000002",
    capacity: 20,
    supportedActivityIds: ["catan", "mafia", "chess"],
    equipment: ["اتاق بازی", "گرداننده"],
    openingHours: "شنبه تا پنج‌شنبه ۱۴ تا ۲۴",
  },
  {
    id: "west-arena",
    name: "مجموعه ورزشی غرب",
    zoneId: "west",
    location: [51.288, 35.716],
    address: "اکباتان، فاز دو",
    phone: "02144000003",
    capacity: 14,
    supportedActivityIds: ["football"],
    equipment: ["چمن مصنوعی", "رختکن"],
    openingHours: "هر روز ۸ تا ۲۳",
  },
]

const seedMembers = (): WaitlistMembership[] =>
  ["seed-1", "seed-2", "seed-3"].map((id, index) => ({
    id,
    userId: id,
    activityId: "catan",
    zoneId: "center",
    joinedAt: new Date(Date.now() - (index + 1) * DAY).toISOString(),
    expiresAt: new Date(Date.now() + 20 * DAY).toISOString(),
    active: true,
  }))

export function createSeedDatabase(): MockDatabase {
  return {
    users: [],
    categories,
    activities,
    cities,
    zones,
    venues,
    waitlists: [
      {
        id: "waitlist-catan-center",
        activityId: "catan",
        zoneId: "center",
        status: "nearThreshold",
        createdAt: new Date().toISOString(),
      },
    ],
    memberships: seedMembers(),
    coordinationCases: [],
    offers: [],
    payments: [],
    events: [],
    notifications: [],
  }
}

export function readDb(): MockDatabase {
  const stored = localStorage.getItem(DB_KEY)
  if (!stored) {
    const seed = createSeedDatabase()
    writeDb(seed)
    return seed
  }

  try {
    return JSON.parse(stored) as MockDatabase
  } catch {
    const seed = createSeedDatabase()
    writeDb(seed)
    return seed
  }
}

export function writeDb(database: MockDatabase) {
  localStorage.setItem(DB_KEY, JSON.stringify(database))
}

export function resetDb() {
  localStorage.removeItem(DB_KEY)
  localStorage.removeItem(SESSION_KEY)
  return readDb()
}

export function getSession(): UserProfile | null {
  const stored = localStorage.getItem(SESSION_KEY)
  if (!stored) return null
  try {
    return JSON.parse(stored) as UserProfile
  } catch {
    return null
  }
}

export function setSession(user: UserProfile | null) {
  if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  else localStorage.removeItem(SESSION_KEY)
}

export function addNotification(
  database: MockDatabase,
  notification: Omit<AppNotification, "id" | "createdAt" | "read">
) {
  database.notifications.unshift({
    ...notification,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    read: false,
  })
}

export async function withLatency<T>(value: T, milliseconds = 180): Promise<T> {
  await new Promise((resolve) => window.setTimeout(resolve, milliseconds))
  return structuredClone(value)
}

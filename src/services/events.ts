import type { Event } from "../types/event"

const events: Event[] = [
  {
    id: "board-game-night",
    title: "شب بازی‌های گروهی",
    category: "بازی و سرگرمی",
    city: "تهران",
    date: "پنج‌شنبه، ۱۲ تیر · ساعت ۱۸",
    location: "کافه دیدار، یوسف‌آباد",
    price: 320_000,
    cover: "linear-gradient(135deg, #ffb36b, #f27281)",
  },
  {
    id: "creative-writing",
    title: "دورهمی نوشتن خلاق",
    category: "هنر و یادگیری",
    city: "تهران",
    date: "جمعه، ۱۳ تیر · ساعت ۱۶",
    location: "خانه فرهنگ، انقلاب",
    price: 250_000,
    cover: "linear-gradient(135deg, #a8d8c8, #44a78d)",
  },
  {
    id: "city-walk",
    title: "تهران‌گردی عصرانه",
    category: "شهرگردی",
    city: "تهران",
    date: "شنبه، ۱۴ تیر · ساعت ۱۷",
    location: "میدان مشق",
    price: 180_000,
    cover: "linear-gradient(135deg, #a9c7ff, #6574cd)",
  },
  {
    id: "shiraz-book-club",
    title: "باشگاه کتاب و گفت‌وگو",
    category: "کتاب",
    city: "شیراز",
    date: "پنج‌شنبه، ۱۲ تیر · ساعت ۱۷",
    location: "خیابان زند",
    price: 200_000,
    cover: "linear-gradient(135deg, #f8c7dc, #bc70a4)",
  },
  {
    id: "isfahan-photo-walk",
    title: "قدم‌زدن و عکاسی",
    category: "هنر",
    city: "اصفهان",
    date: "جمعه، ۱۳ تیر · ساعت ۹",
    location: "میدان نقش جهان",
    price: 150_000,
    cover: "linear-gradient(135deg, #ffe69a, #e9a23b)",
  },
]

export function getFeaturedEvents(city: string): Event[] {
  return events.filter((event) => event.city === city)
}

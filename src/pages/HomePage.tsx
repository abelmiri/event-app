import { useQuery } from "@tanstack/react-query"
import { Link } from "react-router-dom"
import { ActivityCard } from "../components/ActivityCard"
import { getActivityVisual } from "../config/activityVisuals"
import { useHomePageMotion } from "../hooks/useHomePageMotion"
import { activityService, zoneService } from "../services/mockApi"

const steps = [
  [
    "۱",
    "فعالیتت را انتخاب کن",
    "از Catan تا فوتبال؛ دقیقاً همان چیزی که دوست داری.",
  ],
  [
    "۲",
    "محدوده‌ات را مشخص کن",
    "روی نقشه فقط یک ناحیه عمومی انتخاب می‌کنی، نه آدرس دقیق.",
  ],
  [
    "۳",
    "منتظر هم‌تیمی‌ها باش",
    "تقاضاهای نزدیک جمع می‌شوند و فقط وضعیت کلی را می‌بینی.",
  ],
  [
    "۴",
    "بیا و تجربه‌اش کن",
    "ما مکان و زمان را هماهنگ می‌کنیم؛ تو فقط حضورت را قطعی کن.",
  ],
]

const faqs = [
  [
    "ورود به صف هزینه دارد؟",
    "نه. فقط وقتی زمان و مکان قطعی شد و پیشنهاد را پذیرفتی پرداخت می‌کنی.",
  ],
  [
    "موقعیت دقیق من ثبت می‌شود؟",
    "خیر. انتخاب از میان محدوده‌های عمومی شهر انجام می‌شود و GPS دقیق ذخیره نمی‌شود.",
  ],
  [
    "اگر تعداد کافی جمع نشود چه؟",
    "عضویت ۳۰ روز معتبر است و می‌توانی آن را تمدید کنی یا هر زمان از صف خارج شوی.",
  ],
]

export function HomePage() {
  const { data: categories = [], isSuccess: categoriesReady } = useQuery({
    queryKey: ["categories"],
    queryFn: activityService.listCategories,
  })
  const { data: activities = [], isSuccess: activitiesReady } = useQuery({
    queryKey: ["activities"],
    queryFn: activityService.listActivities,
  })
  const { data: zones = [], isSuccess: zonesReady } = useQuery({
    queryKey: ["zones"],
    queryFn: zoneService.list,
  })
  const pageRef = useHomePageMotion(
    categoriesReady && activitiesReady && zonesReady
  )
  const heroVisual = getActivityVisual("catan")
  const heroBackVisual = getActivityVisual("chess")

  return (
    <div ref={pageRef}>
      <section className="hero">
        <div className="hero__field" aria-hidden="true">
          <span className="hero__blob hero__blob--a" />
          <span className="hero__blob hero__blob--b" />
        </div>
        <div className="container hero__layout">
          <div className="hero__content hero__copy" data-motion>
            <p className="eyebrow">
              <span aria-hidden="true" />
              تو انتخاب کن، ما جمعش می‌کنیم
            </p>
            <h1>
              علاقه‌ات را
              <span> به یک قرار واقعی </span>
              تبدیل کن.
            </h1>
            <p className="hero__lead">
              فعالیت و محدوده‌ات را انتخاب کن. وقتی جمع به حد مناسب رسید، مکان و
              زمان را هماهنگ می‌کنیم.
            </p>
            <div className="hero__actions">
              <Link className="button button--hero" to="/activities">
                <span>انتخاب فعالیت</span>
                <span aria-hidden="true">←</span>
              </Link>
              <a className="text-link" href="#how-it-works">
                چطور کار می‌کند؟
              </a>
            </div>
            <div className="trust-row">
              <span>ورود رایگان به صف</span>
              <span>موقعیت دقیق محفوظ</span>
            </div>
            <div className="hero__stats">
              <div>
                <strong>{activities.length.toLocaleString("fa-IR")}+</strong>
                <span>فعالیت آماده</span>
              </div>
              <div>
                <strong>{zones.length.toLocaleString("fa-IR")}</strong>
                <span>محدوده فعال</span>
              </div>
              <div>
                <strong>۰ تومان</strong>
                <span>هزینه ورود به صف</span>
              </div>
            </div>
          </div>

          <div className="hero__visual" data-motion aria-hidden="true">
            <div className="hero__stack">
              <span className="hero__card hero__card--back" />
              <div className="hero__card hero__card--mid">
                {heroBackVisual ? (
                  <img
                    src={heroBackVisual.imageSrc}
                    alt=""
                    style={{ objectPosition: heroBackVisual.objectPosition }}
                  />
                ) : null}
              </div>
              <div className="hero__card hero__card--main">
                {heroVisual ? (
                  <img
                    src={heroVisual.imageSrc}
                    alt=""
                    fetchPriority="high"
                    style={{ objectPosition: heroVisual.objectPosition }}
                  />
                ) : null}
                <span className="hero__card-shade" />
                <div className="hero__card-caption">
                  <small>از یک علاقه</small>
                  <strong>بازی گروهی</strong>
                  <span>تا یک تجربه واقعی</span>
                </div>
              </div>
              <div className="hero__pill hero__pill--activity">
                <span>🎲</span>
                <div>
                  <small>فعالیت</small>
                  <strong>Catan</strong>
                </div>
              </div>
              <div className="hero__pill hero__pill--zone">
                <span>⌖</span>
                <div>
                  <small>محدوده</small>
                  <strong>غرب تهران</strong>
                </div>
              </div>
              <div className="hero__pill hero__pill--status">
                <i />
                <div>
                  <small>وضعیت تقاضا</small>
                  <strong>نزدیک هماهنگی</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
        <a className="hero__scroll-cue" href="#how-it-works" data-motion>
          <span>پیمایش کن</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <section
        className="section section--surface"
        data-reveal-section
        data-motion
      >
        <div className="container">
          <div className="section__heading" data-reveal-heading>
            <div>
              <p className="eyebrow">از چه چیزی لذت می‌بری؟</p>
              <h2>دسته‌بندی‌ها</h2>
            </div>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <article key={category.id} data-reveal-item>
                <span>{category.icon}</span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal-section data-motion>
        <div className="container">
          <div className="section__heading" data-reveal-heading>
            <div>
              <p className="eyebrow">شروع سریع</p>
              <h2>فعالیت‌های محبوب</h2>
            </div>
            <Link className="text-link" to="/activities">
              مشاهده همه
            </Link>
          </div>
          <div className="activities-grid">
            {activities.slice(0, 3).map((activity) => (
              <div key={activity.id} data-reveal-item>
                <ActivityCard activity={activity} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section how-section"
        id="how-it-works"
        data-reveal-section
        data-motion
      >
        <div className="container">
          <div className="section__heading" data-reveal-heading>
            <div>
              <p className="eyebrow">ساده و شفاف</p>
              <h2>از علاقه تا یک قرار واقعی</h2>
            </div>
          </div>
          <div className="steps-grid">
            <span className="steps-grid__track" aria-hidden="true">
              <span className="steps-grid__progress" />
            </span>
            {steps.map(([number, title, description]) => (
              <article key={number} data-reveal-item>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section zones-promo" data-reveal-section data-motion>
        <div className="container zones-promo__inner">
          <div data-reveal-heading>
            <p className="eyebrow">نزدیک تو، نه هر جای شهر</p>
            <h2>{zones.length.toLocaleString("fa-IR")} محدوده فعال در تهران</h2>
            <p>
              شمال، مرکز، شرق، غرب و جنوب؛ محدوده مناسب را انتخاب کن و اطلاعات
              شخصی موقعیتت را برای خودت نگه دار.
            </p>
          </div>
          <div className="zone-cloud">
            {zones.map((zone) => (
              <span key={zone.id} data-reveal-item>
                {zone.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-reveal-section data-motion>
        <div className="container faq-layout">
          <div data-reveal-heading>
            <p className="eyebrow">قبل از شروع</p>
            <h2>سؤال‌های پرتکرار</h2>
          </div>
          <div>
            {faqs.map(([question, answer]) => (
              <details key={question} data-reveal-item>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" data-reveal-section data-motion>
        <div className="container" data-reveal-heading>
          <p className="eyebrow">جمع بعدی از تو شروع می‌شود</p>
          <h2>این بار برای علاقه‌ات منتظر جمع آماده نمان.</h2>
          <Link className="button" to="/activities">
            همین حالا وارد صف شو
          </Link>
        </div>
      </section>
    </div>
  )
}

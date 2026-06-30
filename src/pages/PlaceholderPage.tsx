import { Link } from "react-router-dom"

interface PlaceholderPageProps {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="section empty-state">
      <div className="container">
        <p className="eyebrow">در دست ساخت</p>
        <h1>{title}</h1>
        <p>ساختار این صفحه آماده است و محتوای آن در مرحله بعد اضافه می‌شود.</p>
        <Link className="button" to="/">
          بازگشت به خانه
        </Link>
      </div>
    </section>
  )
}

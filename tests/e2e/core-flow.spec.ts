import { expect, test } from "@playwright/test"

test("user can open the activity catalog and authentication flow", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    page.getByRole("heading", {
      name: "برای کاری که دوست داری، آدم‌های نزدیکت را پیدا کن.",
    })
  ).toBeVisible()
  await page.getByRole("link", { name: "انتخاب فعالیت" }).first().click()
  await expect(
    page.getByRole("heading", { name: "دوست داری این هفته چه کار کنی؟" })
  ).toBeVisible()
  await page.getByRole("link", { name: "جزئیات ←" }).first().click()
  await page.getByRole("link", { name: "انتخاب محدوده و ورود به صف" }).click()
  await expect(page).toHaveURL(/auth\/phone/)
})

test("admin demo button signs in and opens the operations panel", async ({
  page,
}) => {
  await page.goto("/")
  await page.evaluate(() => localStorage.clear())
  await page.goto("/auth/phone")
  await page.getByRole("button", { name: "ورود سریع مدیر" }).click()

  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByRole("heading", { name: "مرکز عملیات" })).toBeVisible()
})

test("demand reaches operations, becomes an offer, and is confirmed", async ({
  page,
}) => {
  await page.goto("/")
  await page.evaluate(() => localStorage.clear())
  await page.reload()

  await page.goto("/auth/phone")
  await page.getByLabel("شماره موبایل").fill("09123334455")
  await page.getByRole("button", { name: "دریافت کد" }).click()
  await page.getByRole("button", { name: "ورود", exact: true }).click()

  await page.goto("/activities/catan")
  await page.getByRole("link", { name: "انتخاب محدوده و ورود به صف" }).click()
  await page.getByRole("button", { name: /مرکز تهران/ }).click()
  await page.getByRole("button", { name: "ورود رایگان به صف" }).click()
  await expect(page.getByText("در حال هماهنگی")).toBeVisible()

  await page.getByRole("button", { name: "خروج", exact: true }).click()
  await page.goto("/auth/phone")
  await page.getByLabel("شماره موبایل").fill("09120000000")
  await page.getByRole("button", { name: "دریافت کد" }).click()
  await page.getByRole("button", { name: "ورود", exact: true }).click()
  await page.goto("/admin/waitlists")
  await page.getByRole("link", { name: "بازکردن پرونده" }).click()
  await page.getByLabel("مکان پیشنهادی").selectOption("didar-cafe")
  await page.getByRole("button", { name: "ارسال پیشنهاد به اعضای صف" }).click()
  await expect(
    page.getByText("پیشنهاد ساخته و برای اعضا فعال شد.")
  ).toBeVisible()

  await page.getByRole("button", { name: "خروج", exact: true }).click()
  await page.goto("/auth/phone")
  await page.getByLabel("شماره موبایل").fill("09123334455")
  await page.getByRole("button", { name: "دریافت کد" }).click()
  await page.getByRole("button", { name: "ورود", exact: true }).click()
  await page.goto("/app/offers")
  await page.getByRole("link", { name: "مشاهده و پرداخت" }).click()
  await page.getByRole("button", { name: "پرداخت موفق نمایشی" }).click()

  await expect(
    page.getByText("پرداخت تو ثبت شده و رویداد قطعی است.")
  ).toBeVisible()
})

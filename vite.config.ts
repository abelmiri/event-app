import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { VitePWA } from "vite-plugin-pwa"

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "هم‌رویداد",
        short_name: "هم‌رویداد",
        description: "فعالیت دلخواهت را با آدم‌های نزدیک تجربه کن.",
        lang: "fa",
        dir: "rtl",
        theme_color: "#6656d9",
        background_color: "#fbf9f5",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/icon.svg",
            sizes: "any",
            type: "image/svg+xml",
            purpose: "any",
          },
        ],
      },
    }),
  ],
})

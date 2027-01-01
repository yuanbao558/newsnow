import process from "node:process"
import type { VitePWAOptions } from "vite-plugin-pwa"
import { VitePWA } from "vite-plugin-pwa"

const pwaOption: Partial<VitePWAOptions> = {
  registerType: "prompt",
  includeAssets: ["icon.svg", "apple-touch-icon.png"],
  filename: "swx.js",
  manifest: {
    name: "NewsNow",
    short_name: "NewsNow",
    description: "Elegant reading of real-time and hottest news",
    theme_color: "#3C282B",
    icons: [
      {
        src: "pwa-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "pwa-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "pwa-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "pwa-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  },
  workbox: {
    // "/" and "/about" are server-rendered; the SW must not answer those
    // navigations with the precached SPA shell (which would redirect /about to /).
    // Other SPA routes still fall back to the precached index.html.
    navigateFallbackDenylist: [/^\/$/, /^\/about\/?$/, /^\/api/, /^\/hot\//, /\.(?:png|jpe?g|svg|ico|txt|xml|webmanifest)$/],
    // sw.js 是旧版本的自销毁 SW，必须始终从网络获取，不能被预缓存
    globIgnores: ["**/sw.js"],
  },
  devOptions: {
    enabled: process.env.SW_DEV === "true",
    type: "module",
    navigateFallback: "index.html",
  },
}

export default function pwa() {
  return VitePWA(pwaOption)
}

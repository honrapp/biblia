/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

/** Injeta o HTML do guia bíblico (módulo preservado do app original) no index.html. */
function honraGuide(): Plugin {
  const bodyFile = fileURLToPath(new URL("./legacy/parts/6-body.html", import.meta.url));
  return {
    name: "honra-guide",
    transformIndexHtml(html) {
      const body = readFileSync(bodyFile, "utf8");
      const markup = body.split("<!-- Texto bíblico")[0];
      return html.replace("<!--guia-->", markup);
    },
  };
}

export default defineConfig({
  plugins: [
    honraGuide(),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      injectRegister: false,
      includeAssets: ["icons/*.png", "icons/*.svg", "brand/*.svg", "offline.html"],
      manifest: {
        id: "/",
        name: "Honra — Conheça Jesus mais de perto",
        short_name: "Honra",
        description:
          "Leia a Bíblia (NVI), aprofunde-se na Palavra e acompanhe sua jornada: guia de estudo, biblioteca de conteúdos e área pessoal.",
        lang: "pt-BR",
        dir: "ltr",
        start_url: "/",
        scope: "/",
        display: "standalone",
        display_override: ["standalone", "minimal-ui"],
        orientation: "any",
        background_color: "#141A16",
        theme_color: "#344D3C",
        categories: ["books", "education", "lifestyle"],
        icons: [
          { src: "/icons/pwa-64x64.png", sizes: "64x64", type: "image/png" },
          { src: "/icons/pwa-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/icons/pwa-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "/icons/maskable-icon-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
        shortcuts: [
          { name: "Abrir a Bíblia", short_name: "Bíblia", url: "/#/biblia", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
          { name: "Meu Espaço", short_name: "Meu Espaço", url: "/meu-espaco", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
          { name: "História de Jesus", short_name: "Jesus", url: "/#/historia-de-jesus", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
          { name: "Biblioteca", short_name: "Biblioteca", url: "/biblioteca", icons: [{ src: "/icons/pwa-192x192.png", sizes: "192x192" }] },
        ],
      },
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.ts",
      injectManifest: {
        // App shell em cache (precache); o texto bíblico tem ~4 MB
        globPatterns: ["**/*.{js,css,html,svg,png,webp,woff2,webmanifest}"],
        // telas de abertura do iOS: o sistema baixa só a do aparelho; não vão para o cache do app
        globIgnores: ["splash/**"],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
      },
      devOptions: { enabled: false },
    }),
  ],
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 900,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});

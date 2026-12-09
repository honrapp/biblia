import { defineConfig, minimal2023Preset } from "@vite-pwa/assets-generator/config";

/* Ícones do app (PWA, Apple e favicon) gerados a partir do isotipo oficial da Honra.
   Uso: npm run pwa-assets */
export default defineConfig({
  headLinkOptions: { preset: "2023" },
  preset: {
    ...minimal2023Preset,
    transparent: { ...minimal2023Preset.transparent, padding: 0.08 },
    maskable: { ...minimal2023Preset.maskable, padding: 0.32, resizeOptions: { background: "#F4F2E9" } },
    apple: { ...minimal2023Preset.apple, padding: 0.24, resizeOptions: { background: "#F4F2E9" } },
  },
  images: ["public/icons/honra-isotipo.svg"],
});

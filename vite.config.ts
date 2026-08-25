/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/pmp-exam-prep/" : "/",
  server: {
    port: 5174,
    strictPort: true,
  },
  preview: {
    port: 5174,
    strictPort: true,
  },
  plugins: [
    react(),
    ...(command === "build"
      ? [
          VitePWA({
            registerType: "autoUpdate",
            injectRegister: "auto",
            includeAssets: ["favicon.svg", "apple-touch-icon.png"],
            manifest: {
              id: "/pmp-exam-prep/",
              name: "PMP Review",
              short_name: "PMP Review",
              description: "Offline PMP flashcards, visuals, and definitions.",
              theme_color: "#1a2332",
              background_color: "#121820",
              display: "standalone",
              start_url: "./",
              scope: "./",
              icons: [
                {
                  src: "icons/icon-192.png",
                  sizes: "192x192",
                  type: "image/png",
                },
                {
                  src: "icons/icon-512.png",
                  sizes: "512x512",
                  type: "image/png",
                  purpose: "any maskable",
                },
              ],
            },
            workbox: {
              globPatterns: ["**/*.{js,css,html,png,svg,webmanifest}"],
              navigateFallback: "index.html",
            },
          }),
        ]
      : []),
  ],
  test: {
    environment: "node",
  },
}));

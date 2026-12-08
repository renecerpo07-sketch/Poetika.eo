import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3100);

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: "es-ES",
    trace: "retain-on-failure",
    // Usa el Chrome del sistema si existe (E2E_CHANNEL=chrome); si no, el Chromium de Playwright.
    channel: process.env.E2E_CHANNEL || undefined,
  },
  projects: [
    { name: "escritorio", testIgnore: /movil\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 }, channel: process.env.E2E_CHANNEL || undefined } },
    { name: "movil", use: { ...devices["Pixel 7"], channel: process.env.E2E_CHANNEL || undefined }, testMatch: /movil\.spec\.ts/ },
  ],
  webServer: {
    // Las pruebas corren en modo demo: sin variables de Supabase, Pexels ni Anthropic.
    command: `npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { NEXT_PUBLIC_SUPABASE_URL: "", NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "", PEXELS_API_KEY: "", ANTHROPIC_API_KEY: "" },
  },
});

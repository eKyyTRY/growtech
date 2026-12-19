#!/usr/bin/env node
/**
 * Render video company profile dengan Remotion.
 *
 * Memakai Chrome lokal bila tersedia supaya tidak perlu mengunduh
 * Chrome Headless Shell. Jika tidak ditemukan, Remotion akan mengunduh
 * sendiri saat render pertama.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const candidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

const browser = candidates.find((candidate) => fs.existsSync(candidate));

const args = [
  "remotion",
  "render",
  "remotion/index.ts",
  "CompanyProfile",
  "out/company-profile.mp4",
];

if (browser) {
  console.log(`→ memakai Chrome: ${browser}`);
  args.push(`--browser-executable=${browser}`);
} else {
  console.log("→ Chrome lokal tidak ditemukan, Remotion akan mengunduh Chrome Headless Shell.");
}

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(npx, args, {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  console.error("✗ gagal menjalankan Remotion:", result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 0);

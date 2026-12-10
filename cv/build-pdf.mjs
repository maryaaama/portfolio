// cv/build-pdf.mjs
// Renders cv/cv.html to public/Maryam-Alipour-CV.pdf with headless Edge or Chrome.
// Run from the project root:  node cv/build-pdf.mjs

import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, unlinkSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const input = path.join(root, "cv", "cv.html");
const output = path.join(root, "public", "Maryam-Alipour-CV.pdf");

const browsers = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];

const browser = browsers.find((b) => existsSync(b));
if (!browser) {
  console.error("Edge or Chrome was not found. Install one of them or add its path to this script.");
  process.exit(1);
}

// Start from a clean slate so we can tell when the new PDF is ready.
if (existsSync(output)) unlinkSync(output);

// A separate, throwaway profile: if the browser is already open, it would otherwise
// hand the job to the running window and silently write nothing.
const profile = mkdtempSync(path.join(os.tmpdir(), "cv-pdf-"));

execFileSync(
  browser,
  [
    "--headless=new",
    "--user-data-dir=" + profile,
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    "--virtual-time-budget=5000",
    "--print-to-pdf=" + output,
    pathToFileURL(input).href,
  ],
  { stdio: "inherit" }
);

// On Windows the browser launcher can return before the PDF is written:
// wait until the file exists and its size stops changing.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastSize = -1;
let ready = false;
for (let i = 0; i < 120 && !ready; i++) {
  await sleep(500);
  if (!existsSync(output)) continue;
  const size = statSync(output).size;
  ready = size > 0 && size === lastSize;
  lastSize = size;
}

await sleep(500);
try {
  rmSync(profile, { recursive: true, force: true });
} catch {
  // the browser may still hold a lock for a moment; the OS temp cleanup will remove it
}

if (!ready) {
  console.error("The PDF was not written within 60 seconds.");
  process.exit(1);
}
console.log("PDF written to " + path.relative(root, output) + " (" + Math.round(lastSize / 1024) + " KB)");

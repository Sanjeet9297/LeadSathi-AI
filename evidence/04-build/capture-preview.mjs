import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const port = 3108;
const base = `http://127.0.0.1:${port}`;
const output = "evidence/04-build/screenshots";
const server = spawn(process.execPath, [
  "node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", String(port),
], { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
let logs = "";
server.stdout.on("data", (chunk) => { logs += chunk.toString(); });
server.stderr.on("data", (chunk) => { logs += chunk.toString(); });
let browser;
try {
  for (let attempt = 0; !logs.includes("Ready") && attempt < 120; attempt++) {
    if (server.exitCode !== null) throw new Error(logs || "Preview server exited");
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  if (!logs.includes("Ready")) throw new Error("Preview server did not start");
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Dashboard" }).waitFor();
  await page.screenshot({ path: `${output}/dashboard.png`, fullPage: true });
  await page.getByRole("link", { name: "Explore leads" }).click();
  await page.getByRole("heading", { name: "Lead directory" }).waitFor();
  await page.screenshot({ path: `${output}/leads.png`, fullPage: true });
  await page.getByRole("button", { name: "Add New Lead" }).click();
  await page.getByRole("dialog", { name: "Add new lead" }).waitFor();
  await page.screenshot({ path: `${output}/lead-draft.png`, fullPage: true });
  await page.getByRole("button", { name: "Cancel" }).click();
  await page.getByRole("button", { name: "Use dark theme" }).click();
  await page.screenshot({ path: `${output}/leads-dark.png`, fullPage: true });
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await mobile.goto(base, { waitUntil: "networkidle" });
  await mobile.getByRole("heading", { name: "Dashboard" }).waitFor();
  await mobile.screenshot({ path: `${output}/dashboard-mobile.png`, fullPage: true });
  console.log(`Saved preview screenshots to ${output}`);
} finally {
  await browser?.close();
  server.kill();
}

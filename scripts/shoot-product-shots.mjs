#!/usr/bin/env node
/**
 * Shoots the 18 screenshots that /shopping and /timeslot reference, straight
 * into public/products/{shopping,timeslot}/.
 *
 * Playwright is deliberately NOT a portal dependency — the portal never drives a
 * browser at build or run time. Install it out-of-tree:
 *
 *   mkdir -p /tmp/shooter && (cd /tmp/shooter && npm i playwright@1.63.0)
 *   PLAYWRIGHT=/tmp/shooter/node_modules/playwright/index.mjs \
 *     node scripts/shoot-product-shots.mjs [shopping|timeslot]
 *
 * Everything is shot against LOCAL dev servers — production is never touched.
 * The reasons, per group:
 *
 *   timeslot dashboard    -> LOCAL :3101
 *       Production /dashboard/clients holds real client names and phone
 *       numbers, which must not land on a marketing page. The local
 *       「李芳心理咨询工作室」 is purpose-built demo data (3 priced services,
 *       3 counsellors, 4 clients, 12 bookings, 19 availability rules).
 *
 *   timeslot booking-done -> LOCAL
 *       Reaching the confirmation card means actually inserting a booking.
 *       That row belongs in the dev database.
 *
 *   timeslot public pages -> LOCAL :3101, same 李芳 workspace
 *       Production /u/murphy would also work (it is a pure read), but it is the
 *       wrong subject for these four slots: its services are consulting calls
 *       with price_cents = 0, so the shots would show durations without prices,
 *       and its theme_color is indigo, which clashes with the portal's green.
 *       Shooting 01-04 from one studio also makes them read as a single
 *       journey — site -> pick a service -> pick a slot -> confirmed.
 *
 *   shopping (all)        -> LOCAL :3100
 *       Admin needs a login, and the local seed (21 products, 8 categories) is
 *       the same shape as production.
 *
 * Shots are viewport-sized, never fullPage, so output matches what
 * lib/product-shots.ts advertises: PHONE 390x844@2x = 780x1688,
 * DESKTOP 1440x900@1x.
 */

import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

// Resolved at runtime: playwright lives outside this repo (see header), and
// NODE_PATH does not apply to ESM resolution, so the path comes in by env.
const { chromium } = await import(process.env.PLAYWRIGHT ?? "playwright");

const PORTAL = dirname(import.meta.dirname);
const OUT_SHOPPING = join(PORTAL, "public/products/shopping");
const OUT_TIMESLOT = join(PORTAL, "public/products/timeslot");

const SHOPPING = "http://localhost:3100";
const TS_LOCAL = "http://localhost:3101";
const LIFANG = { phone: "13800138000", password: "demo1234" };

const PHONE = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  locale: "zh-CN",
};
const DESKTOP = {
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  locale: "zh-CN",
};

// Re-shoot a single slot without redoing the whole half — each step is
// self-contained (the QR step logs in itself), so filtering is safe:
//   ONLY_STEP=qrcode node scripts/shoot-product-shots.mjs timeslot
const ONLY = process.env.ONLY_STEP ? new RegExp(process.env.ONLY_STEP) : null;

const results = [];

async function settle(page) {
  await page.waitForLoadState("networkidle").catch(() => {});
  // Both apps are running `next dev`, which paints a floating dev-tools badge in
  // the bottom-left corner — over the shopping app's tab bar. Style tags do not
  // survive navigation, so this is re-applied per shot.
  await page
    .addStyleTag({
      content: "nextjs-portal,[data-nextjs-toast]{display:none!important}",
    })
    .catch(() => {});
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  // Entrance animations and lazy images.
  await page.waitForTimeout(900);
}

/** Viewport shot. `anchor` (optional locator) is centred in frame first. */
async function shoot(page, outDir, file, anchor) {
  await settle(page);
  if (anchor) {
    await anchor
      .evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      )
      .catch(() => {});
    await page.waitForTimeout(500);
  }
  await page.screenshot({ path: join(outDir, file) });
}

async function step(name, fn) {
  if (ONLY && !ONLY.test(name)) {
    results.push([name, "skip", ""]);
    return;
  }
  const t0 = Date.now();
  try {
    await fn();
    results.push([name, "ok", `${((Date.now() - t0) / 1000).toFixed(1)}s`]);
  } catch (err) {
    results.push([
      name,
      "FAIL",
      String(err.message).split("\n")[0].slice(0, 100),
    ]);
  }
}

// ---------------------------------------------------------------------------
// Shopping — 6 phone + 2 desktop admin
// ---------------------------------------------------------------------------
async function shootShopping(browser) {
  const phone = await browser.newContext(PHONE);
  const p = await phone.newPage();

  await step("shopping 01-home", async () => {
    await p.goto(`${SHOPPING}/`, { waitUntil: "domcontentloaded" });
    await shoot(p, OUT_SHOPPING, "01-home.png");
  });

  await step("shopping 02-products-list", async () => {
    await p.goto(`${SHOPPING}/products`, { waitUntil: "domcontentloaded" });
    await shoot(p, OUT_SHOPPING, "02-products-list.png");
  });

  // Fill the cart through the real UI. The cart is a zustand `persist` store on
  // localStorage key "shopping-cart" (skipHydration) — there is no server-side
  // cart, so driving the buttons is both the simplest and the only faithful way
  // to get the exact CartItem shape the cart page renders.
  //
  // Named products, not the first few cards: the list happens to lead with our
  // own SaaS listings, and a cart full of "WorkSync / Shopping H5" on a page
  // selling the shopping app reads as a mistake. These are four everyday goods
  // across four categories, one of them at quantity 2 so the stepper shows.
  await step("shopping seed cart", async () => {
    for (const [name, times] of [
      ["无线蓝牙降噪耳机", 2],
      ["北欧简约台灯", 1],
      ["保湿补水面膜套装", 1],
      ["精选挂耳咖啡", 1],
    ]) {
      const card = p.locator("div.rounded-xl").filter({ hasText: name }).last();
      const add = card.locator("button.rounded-full.bg-primary");
      await add.waitFor({ timeout: 15000 });
      for (let i = 0; i < times; i++) {
        await add.click();
        await p.waitForTimeout(250);
      }
    }
  });

  await step("shopping 04-cart", async () => {
    await p.goto(`${SHOPPING}/cart`, { waitUntil: "domcontentloaded" });
    await shoot(p, OUT_SHOPPING, "04-cart.png");
  });

  await step("shopping 03-product-detail", async () => {
    // The list cards aren't links; the home page's product cards are. Click one
    // rather than guessing a businessId.
    await p.goto(`${SHOPPING}/`, { waitUntil: "domcontentloaded" });
    await settle(p);
    const link = p.locator('a[href^="/product/"]').first();
    await link.waitFor({ timeout: 15000 });
    await link.click();
    await p.waitForURL(/\/product\//, { timeout: 15000 });
    await shoot(p, OUT_SHOPPING, "03-product-detail.png");
  });

  await step("shopping 05-search", async () => {
    // nuqs keeps the keyword in the URL, so a deep link reproduces the state.
    // 「礼」 matches 4 products across several categories. The shot spec asks for
    // at least 4 results, which rules out 「套装」 (3).
    await p.goto(`${SHOPPING}/search?keyword=${encodeURIComponent("礼")}`, {
      waitUntil: "domcontentloaded",
    });
    await shoot(p, OUT_SHOPPING, "05-search.png");
  });

  await step("shopping login (shopper)", async () => {
    await p.goto(`${SHOPPING}/login`, { waitUntil: "domcontentloaded" });
    await p.locator('input[name="email"]').fill("user@example.com");
    await p.locator('input[name="password"]').fill("user123");
    await p.locator('button[type="submit"]').click();
    await p.waitForURL((u) => !u.pathname.includes("/login"), {
      timeout: 20000,
    });
  });

  await step("shopping 06-me", async () => {
    await p.goto(`${SHOPPING}/me`, { waitUntil: "domcontentloaded" });
    await shoot(p, OUT_SHOPPING, "06-me.png");
  });

  await phone.close();

  // --- admin, desktop, fresh context so the session is unambiguous ---
  const desk = await browser.newContext(DESKTOP);
  const d = await desk.newPage();

  await step("shopping login (admin)", async () => {
    await d.goto(`${SHOPPING}/login`, { waitUntil: "domcontentloaded" });
    await d.locator('input[name="email"]').fill("admin@example.com");
    await d.locator('input[name="password"]').fill("admin123");
    await d.locator('button[type="submit"]').click();
    // Admins are redirected straight to /admin/products.
    await d.waitForURL(/\/admin\//, { timeout: 20000 });
  });

  await step("shopping 20-admin-products", async () => {
    await d.goto(`${SHOPPING}/admin/products`, {
      waitUntil: "domcontentloaded",
    });
    await shoot(d, OUT_SHOPPING, "20-admin-products.png");
  });

  await step("shopping 21-admin-home", async () => {
    await d.goto(`${SHOPPING}/admin/home`, { waitUntil: "domcontentloaded" });
    await shoot(d, OUT_SHOPPING, "21-admin-home.png");
  });

  await desk.close();
}

// ---------------------------------------------------------------------------
// TimeSlot public — the 李芳 studio's booking site
// ---------------------------------------------------------------------------
async function shootTimeslotPublic(browser) {
  const ctx = await browser.newContext(PHONE);
  const p = await ctx.newPage();

  await step("timeslot 01-public-site", async () => {
    await p.goto(`${TS_LOCAL}/zh/u/lifang`, { waitUntil: "domcontentloaded" });
    await shoot(p, OUT_TIMESLOT, "01-public-site.png");
  });

  // 02 is the service list on the site itself (`#services`), not the chip row
  // inside the booking flow. Each row carries a description, a duration and a
  // price, which is what the shot spec asks for; the chips carry only names,
  // and they sit close enough to the slot grid that 02 and 03 came out as
  // near-duplicates when both were framed inside the flow.
  await step("timeslot 02-service-picker", async () => {
    await p.goto(`${TS_LOCAL}/zh/u/lifang`, { waitUntil: "domcontentloaded" });
    await settle(p);
    await shoot(
      p,
      OUT_TIMESLOT,
      "02-service-picker.png",
      p.locator("#services"),
    );
  });

  // The booking flow is one scrolling page, not a wizard: service chips, date
  // strip, slot grid and contact form live in stacked Cards, with the first day
  // that has availability preselected. Centring the slot grid pulls the date
  // strip in just above it — the two halves the spec asks for.
  await step("timeslot 03-slot-picker", async () => {
    await p.goto(`${TS_LOCAL}/zh/u/lifang/s/ongoing-50`, {
      waitUntil: "domcontentloaded",
    });
    await settle(p);
    const slotGrid = p.locator("div.grid.grid-cols-3").first();
    await slotGrid.waitFor({ timeout: 20000 });
    await shoot(p, OUT_TIMESLOT, "03-slot-picker.png", slotGrid);
  });

  await ctx.close();
}

// ---------------------------------------------------------------------------
// TimeSlot local — booking confirmation, dashboard, QR
// ---------------------------------------------------------------------------
async function signInLifang(page) {
  await page.goto(`${TS_LOCAL}/zh/auth/signin`, {
    waitUntil: "domcontentloaded",
  });
  // The default tab is the SMS-code one; the password tab is the second of the
  // two triggers. Radix only switches panels once React has hydrated, and
  // waiting on #phone does not prove that — #phone is server-rendered and lives
  // outside both panels. A single click therefore silently no-ops on a cold
  // route compile. Clicking is idempotent, so retry until the panel is really
  // there rather than guessing a sleep.
  const phone = page.locator("#phone");
  await phone.waitFor({ state: "visible", timeout: 30000 });
  const password = page.locator("#password");
  const passwordTab = page.getByRole("tab").last();
  for (let i = 0; i < 30; i++) {
    await passwordTab.click({ timeout: 5000 }).catch(() => {});
    if (await password.isVisible().catch(() => false)) break;
    await page.waitForTimeout(500);
  }
  await password.waitFor({ state: "visible", timeout: 5000 });
  await phone.fill(LIFANG.phone);
  await password.fill(LIFANG.password);
  await page.locator('button[type="submit"]:visible').first().click();
  await page.waitForURL((u) => !u.pathname.includes("/auth/signin"), {
    timeout: 30000,
  });
}

/**
 * Guard against the failure that produced five identical screenshots of the
 * sign-in page: an unauthenticated /dashboard/* request answers 200 with the
 * sign-in form, so `goto` succeeds and the shot looks fine to the script.
 */
async function gotoAuthed(page, url) {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (page.url().includes("/auth/signin")) {
    throw new Error(`not signed in — ${url} bounced to ${page.url()}`);
  }
}

async function shootTimeslotLocal(browser) {
  // --- 04: submit a real booking against the dev database ---
  await step("timeslot 04-booking-done", async () => {
    const ctx = await browser.newContext(PHONE);
    const p = await ctx.newPage();
    await p.goto(`${TS_LOCAL}/zh/u/lifang/s/intake-50`, {
      waitUntil: "domcontentloaded",
    });
    await settle(p);

    // A slot button is a 3-col grid cell labelled HH:MM.
    const slot = p
      .locator("button")
      .filter({ hasText: /^\d{1,2}:\d{2}$/ })
      .first();
    await slot.waitFor({ timeout: 20000 });
    await slot.click();
    // The contact form only mounts once a slot is chosen.
    await p.locator("#name").waitFor({ timeout: 10000 });
    await p.locator("#name").fill("王小明");
    await p.locator("#phone").fill("13900139000");
    await p.getByRole("button", { name: /确认预约|Confirm/ }).click();
    // Server action + revalidate; the confirmation Card replaces the form.
    await p
      .locator("text=/预约成功|已提交|待确认/")
      .first()
      .waitFor({ timeout: 25000 });
    await shoot(p, OUT_TIMESLOT, "04-booking-done.png");
    await ctx.close();
  });

  // --- dashboard: one logged-in desktop context for all five pages ---
  const desk = await browser.newContext(DESKTOP);
  const d = await desk.newPage();
  await step("timeslot login (desktop)", () => signInLifang(d));

  // /zh/dashboard is both the overview and the booking table. /dashboard/bookings
  // is a bare `redirect("/dashboard")`, and that redirect drops the /zh prefix —
  // so shooting it produced an English duplicate of 10-dashboard. The sixth real
  // page is /dashboard/staff.
  for (const [file, route] of [
    ["10-dashboard.png", "/zh/dashboard"],
    ["11-services.png", "/zh/dashboard/services"],
    ["12-availability.png", "/zh/dashboard/availability"],
    ["13-staff.png", "/zh/dashboard/staff"],
    ["14-clients.png", "/zh/dashboard/clients"],
  ]) {
    await step(`timeslot ${file.replace(".png", "")}`, async () => {
      await gotoAuthed(d, `${TS_LOCAL}${route}`);
      await shoot(d, OUT_TIMESLOT, file);
    });
  }
  await desk.close();

  // --- 20: the share QR is an inline SVG in a Card on /dashboard/profile.
  // Start the TimeSlot dev server with APP_URL=https://timeslot.murphylan.cloud
  // for this one: lib/qr.ts builds the public URL from APP_URL / NEXTAUTH_URL /
  // NEXT_PUBLIC_APP_URL and falls back to http://localhost:3000, and a localhost
  // URL printed under the QR on a marketing page is a giveaway. APP_URL is read
  // nowhere else in TimeSlot, so overriding it changes only this string.
  // At phone width the grid stacks, so the card sits below the profile form —
  // frame on it rather than shooting the top of the page.
  await step("timeslot 20-qrcode", async () => {
    const ctx = await browser.newContext(PHONE);
    const p = await ctx.newPage();
    await signInLifang(p);
    await gotoAuthed(p, `${TS_LOCAL}/zh/dashboard/profile`);
    await settle(p);
    // The QR is an inline SVG injected with dangerouslySetInnerHTML into a
    // wrapper div — the only `bg-white inline-block` on the page. Matching bare
    // `svg` picked up a chevron in a select instead and framed the form.
    const qr = p.locator("div.bg-white.inline-block").first();
    await qr.waitFor({ timeout: 20000 });
    await shoot(p, OUT_TIMESLOT, "20-qrcode.png", qr);
    await ctx.close();
  });
}

// ---------------------------------------------------------------------------

const only = process.argv[2];
for (const dir of [OUT_SHOPPING, OUT_TIMESLOT]) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

// Drive the Google Chrome already installed on this machine rather than
// downloading Playwright's bundled Chromium: the local ms-playwright cache is
// two revisions behind what 1.63 expects, and a real Chrome renders the fonts
// and emoji these screenshots need. CHROME_CHANNEL= (empty) falls back to
// bundled Chromium if it is ever present.
const channel = process.env.CHROME_CHANNEL ?? "chrome";
const browser = await chromium.launch(channel ? { channel } : {});
try {
  if (only !== "timeslot") await shootShopping(browser);
  if (only !== "shopping") {
    await shootTimeslotPublic(browser);
    await shootTimeslotLocal(browser);
  }
} finally {
  await browser.close();
}

const pad = (s, n) => String(s).padEnd(n);
console.log(`\n${pad("step", 30)}${pad("result", 8)}note`);
for (const r of results) console.log(`${pad(r[0], 30)}${pad(r[1], 8)}${r[2]}`);
const failed = results.filter((r) => r[1] === "FAIL").length;
const ran = results.filter((r) => r[1] !== "skip").length;
console.log(`\n${ran - failed}/${ran} ok`);
process.exit(failed ? 1 : 0);

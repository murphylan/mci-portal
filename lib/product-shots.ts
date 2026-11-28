/**
 * Screenshot slots for the product detail pages.
 *
 * Each slot declares where its image lives and how big it is. `available: false`
 * renders a labelled placeholder frame instead of a broken image, plus a "still
 * needed" summary at the bottom of the page; `true` renders the real file. No
 * page code changes either way.
 *
 * All 18 shots have landed. They come from `scripts/shoot-product-shots.mjs`
 * (Playwright against the local dev servers) — re-run that rather than shooting
 * by hand, so geometry and demo data stay consistent.
 *
 * The human-readable "what to shoot" copy is NOT here — it lives in
 * `messages/{zh,en}.json` under `Shopping.shots.<id>` / `TimeSlot.shots.<id>`
 * so both locales stay translated. Keep the ids in sync with those keys.
 */

export type ShotKind = "phone" | "desktop";

export type ShotSpec = {
  /** matches the i18n key `<Namespace>.shots.<id>` */
  id: string;
  /** public path, without the leading `public/` */
  src: string;
  /** intended pixel width — shown in the placeholder, used for aspect ratio */
  w: number;
  /** intended pixel height */
  h: number;
  kind: ShotKind;
  /** true once the file actually exists at `public/<src>` */
  available: boolean;
};

/** iPhone 390x844 at 2x — what the H5 / public booking screens should be shot at */
const PHONE = { w: 780, h: 1688, kind: "phone" as const };
/** standard laptop viewport for admin/dashboard screens */
const DESKTOP = { w: 1440, h: 900, kind: "desktop" as const };

export const SHOPPING_SHOTS: ShotSpec[] = [
  {
    id: "home",
    src: "/products/shopping/01-home.png",
    ...PHONE,
    available: true,
  },
  {
    id: "productsList",
    src: "/products/shopping/02-products-list.png",
    ...PHONE,
    available: true,
  },
  {
    id: "productDetail",
    src: "/products/shopping/03-product-detail.png",
    ...PHONE,
    available: true,
  },
  {
    id: "cart",
    src: "/products/shopping/04-cart.png",
    ...PHONE,
    available: true,
  },
  {
    id: "search",
    src: "/products/shopping/05-search.png",
    ...PHONE,
    available: true,
  },
  { id: "me", src: "/products/shopping/06-me.png", ...PHONE, available: true },
  {
    id: "adminProducts",
    src: "/products/shopping/20-admin-products.png",
    ...DESKTOP,
    available: true,
  },
  {
    id: "adminHome",
    src: "/products/shopping/21-admin-home.png",
    ...DESKTOP,
    available: true,
  },
];

export const TIMESLOT_SHOTS: ShotSpec[] = [
  {
    id: "publicSite",
    src: "/products/timeslot/01-public-site.png",
    ...PHONE,
    available: true,
  },
  {
    id: "servicePicker",
    src: "/products/timeslot/02-service-picker.png",
    ...PHONE,
    available: true,
  },
  {
    id: "slotPicker",
    src: "/products/timeslot/03-slot-picker.png",
    ...PHONE,
    available: true,
  },
  {
    id: "bookingDone",
    src: "/products/timeslot/04-booking-done.png",
    ...PHONE,
    available: true,
  },
  {
    id: "dashboard",
    src: "/products/timeslot/10-dashboard.png",
    ...DESKTOP,
    available: true,
  },
  {
    id: "services",
    src: "/products/timeslot/11-services.png",
    ...DESKTOP,
    available: true,
  },
  {
    id: "availability",
    src: "/products/timeslot/12-availability.png",
    ...DESKTOP,
    available: true,
  },
  {
    // Not "bookings": TimeSlot's /dashboard/bookings is a `redirect("/dashboard")`
    // — the overview *is* the booking table — so a bookings slot would duplicate
    // `dashboard`. The staff page is the sixth real page and explains the
    // "pick a counsellor" step in the public flow.
    id: "staff",
    src: "/products/timeslot/13-staff.png",
    ...DESKTOP,
    available: true,
  },
  {
    id: "clients",
    src: "/products/timeslot/14-clients.png",
    ...DESKTOP,
    available: true,
  },
  {
    id: "qrcode",
    src: "/products/timeslot/20-qrcode.png",
    ...PHONE,
    available: true,
  },
];

/** Index a shot list by id so pages can pull single slots by name. */
export function byId(shots: ShotSpec[]): Record<string, ShotSpec> {
  return Object.fromEntries(shots.map((shot) => [shot.id, shot]));
}

/** Slots whose file has not landed yet — drives the on-page "still needed" list. */
export function pending(shots: ShotSpec[]): ShotSpec[] {
  return shots.filter((shot) => !shot.available);
}

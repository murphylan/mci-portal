/**
 * Booking links into TimeSlot (the TimeSlotSolo instance at TIMESLOT_URL).
 *
 * The portal's "book a consult" action opens Murphy Cloud's own booking site on
 * TimeSlot rather than an email form, and deep-links straight to the service
 * matching the product page the visitor came from.
 *
 * Locale: the portal defaults to `zh` with no prefix, TimeSlot defaults to `en`
 * with no prefix (both use `localePrefix: "as-needed"`). So a Chinese visitor
 * needs an explicit `/zh` prefix or they land on the English booking page.
 */

import { TIMESLOT_URL } from "./product-urls";

/** The workspace slug on TimeSlot that Murphy Cloud's consults are booked into. */
export const BOOKING_USERNAME = "murphy";

export type BookingProduct =
  | "general"
  | "dpp"
  | "worksync"
  | "workgraph"
  | "sign"
  | "shopping"
  | "timeslot"
  | "enterprise";

/**
 * TimeSlot service slugs, per product.
 *
 * `null` means the service has not been created in TimeSlot's dashboard yet and
 * the link falls back to the booking site's home page, where the visitor picks
 * from whatever services do exist.
 *
 * Only ever put a slug here that really exists. TimeSlot answers an unknown
 * `/s/<slug>` with 200 and silently renders the workspace's first service — so
 * a wrong slug does not 404, it shows a page titled with the wrong service,
 * which is worse. Verified against production.
 */
export const BOOKING_SERVICE_SLUGS: Record<BookingProduct, string | null> = {
  general: "s-jxwyrd", // 软件及行业咨询, 60 min, ¥1000
  dpp: "dpp", // DPP 数字产品护照落地咨询, 60 min
  worksync: "worksync", // WorkSync 文档协作演示, 45 min
  workgraph: "workgraph", // WorkGraph 任务图演示, 45 min
  sign: "sign", // Sign 活动互动方案咨询, 30 min
  shopping: "shopping", // 小商城 H5 电商咨询, 30 min
  timeslot: "timeslot", // TimeSlot 预约小站开通, 30 min
  enterprise: "enterprise", // 企业私有化部署咨询, 60 min
};

/** `/zh` for Chinese, nothing for English (TimeSlot's default locale). */
function localePrefix(locale: string) {
  return locale === "zh" ? "/zh" : "";
}

/** The booking site's home page — lists every service the visitor can book. */
export function bookingSiteUrl(locale: string) {
  return `${TIMESLOT_URL}${localePrefix(locale)}/u/${BOOKING_USERNAME}`;
}

/**
 * Deep link to the service for `product`, or the booking site home when that
 * service has not been created yet.
 */
export function bookingUrl(product: BookingProduct, locale: string) {
  const slug = BOOKING_SERVICE_SLUGS[product];
  if (!slug) return bookingSiteUrl(locale);
  return `${TIMESLOT_URL}${localePrefix(locale)}/u/${BOOKING_USERNAME}/s/${slug}`;
}

/** True when `product` still falls back to the booking site home. */
export function isBookingFallback(product: BookingProduct) {
  return BOOKING_SERVICE_SLUGS[product] === null;
}

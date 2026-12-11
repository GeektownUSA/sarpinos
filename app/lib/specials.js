import moment from 'moment-timezone';

// National specials run on whole days in Central time for every store:
// visible from 12:00 AM on the start date through 11:59 PM on the end date.
export const SPECIALS_TIME_ZONE = 'America/Chicago';

// ACF date pickers come through the REST API as "Ymd" (20261231).
// "Y-m-d" (2026-12-31) is accepted too in case the field's return format changes.
function parseSpecialDate(value) {
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();

  let date = null;
  if (/^\d{8}$/.test(trimmed)) {
    date = moment.tz(trimmed, 'YYYYMMDD', true, SPECIALS_TIME_ZONE);
  } else if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    date = moment.tz(trimmed.slice(0, 10), 'YYYY-MM-DD', true, SPECIALS_TIME_ZONE);
  }

  if (!date || !date.isValid()) {
    console.warn(`Ignoring unrecognized special date: "${value}"`);
    return null;
  }
  return date;
}

// A blank start or end date means no limit on that side, so specials
// without dates stay visible until they are unpublished in WordPress.
export function isSpecialActive(post, now = Date.now()) {
  const start = parseSpecialDate(post?.acf?.start_date);
  const end = parseSpecialDate(post?.acf?.end_date);
  const current = moment(now);

  if (start && current.isBefore(start.clone().startOf('day'))) return false;
  if (end && current.isAfter(end.clone().endOf('day'))) return false;
  return true;
}

export function filterActiveSpecials(posts, now = Date.now()) {
  if (!Array.isArray(posts)) return [];
  return posts.filter((post) => isSpecialActive(post, now));
}

// "Featured Specials" is a flag for the homepage and the top banner,
// not a menu category to filter by on the specials page.
export const FEATURED_CATEGORY = 'Featured Specials';

export function isFeaturedSpecial(post) {
  const categories = post?.acf?.menu_category;
  return Array.isArray(categories)
    ? categories.includes(FEATURED_CATEGORY)
    : categories === FEATURED_CATEGORY;
}

// The homepage shows featured specials only. If none are featured right now,
// fall back to every active special rather than an empty carousel.
export function selectHomepageSpecials(posts) {
  if (!Array.isArray(posts)) return [];
  const featured = posts.filter(isFeaturedSpecial);
  return featured.length > 0 ? featured : posts;
}

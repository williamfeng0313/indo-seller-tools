export const SITE_URL = "https://www.indosellertools.com";

export const siteName = "Indo Seller Tools";

export function absoluteUrl(path = "") {
  if (!path) return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

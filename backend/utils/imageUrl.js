import { BASE_URL } from "../redux/constants";

export function resolveImage(url) {
  if (!url) return "";
  // absolute already?
  if (/^https?:\/\//i.test(url)) return url;
  // backend-relative path like /uploads/...
  if (url.startsWith("/")) return `${BASE_URL}${url}`;
  // fallback
  return `${BASE_URL}/${url}`;
}

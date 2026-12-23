const FALLBACK_SITE_URL = "https://klyntap.vercel.app";

function normalizeSiteUrl(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) return FALLBACK_SITE_URL;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return FALLBACK_SITE_URL;
    }
    const path = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.origin}${path === "/" || path === "" ? "" : path}`;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_APP_URL);

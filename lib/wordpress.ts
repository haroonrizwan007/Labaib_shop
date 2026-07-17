const WC_URL = (process.env.WOOCOMMERCE_URL || "").replace(/\/$/, "");
const WC_KEY = process.env.WOOCOMMERCE_CONSUMER_KEY || "";
const WC_SECRET = process.env.WOOCOMMERCE_CONSUMER_SECRET || "";

export interface WCFetchResult<T> {
  data: T;
  total: number;
  totalPages: number;
}

export async function wcFetch<T>(
  path: string,
  params: Record<string, string | number> = {},
  revalidate = 60
): Promise<WCFetchResult<T>> {
  if (!WC_URL || !WC_KEY || !WC_SECRET) {
    throw new Error("WooCommerce environment variables are not configured");
  }

  const url = new URL(`${WC_URL}/wp-json/wc/v3/${path}`);
  url.searchParams.set("consumer_key", WC_KEY);
  url.searchParams.set("consumer_secret", WC_SECRET);
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== null && v !== "") {
      url.searchParams.set(k, String(v));
    }
  }

  const res = await fetch(url.toString(), { next: { revalidate } });
  if (!res.ok) {
    throw new Error(
      `WooCommerce API error: ${res.status} ${res.statusText} — ${path}`
    );
  }

  const data = (await res.json()) as T;
  const total = parseInt(res.headers.get("X-WP-Total") || "0", 10);
  const totalPages = parseInt(res.headers.get("X-WP-TotalPages") || "1", 10);

  return { data, total, totalPages };
}

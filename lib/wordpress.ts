import WooCommerceRestApi from "@woocommerce/woocommerce-rest-api";

export interface WCFetchResult<T> {
  data: T;
  total: number;
  totalPages: number;
}

let _api: WooCommerceRestApi | null = null;

function getApi(): WooCommerceRestApi {
  if (_api) return _api;

  const url = process.env.WOOCOMMERCE_URL;
  const consumerKey = process.env.WOOCOMMERCE_CONSUMER_KEY;
  const consumerSecret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

  if (!url || !consumerKey || !consumerSecret) {
    console.error(
      "[WC] Missing env vars — URL:", url ? "✓" : "✗",
      "KEY:", consumerKey ? "✓" : "✗",
      "SECRET:", consumerSecret ? "✓" : "✗"
    );
    throw new Error("WooCommerce environment variables are not configured");
  }

  _api = new WooCommerceRestApi({
    url,
    consumerKey,
    consumerSecret,
    version: "wc/v3",
    queryStringAuth: true,
  });

  return _api;
}

export async function wcFetch<T>(
  path: string,
  params: Record<string, string | number> = {}
): Promise<WCFetchResult<T>> {
  const api = getApi();
  console.log(`[WC] Fetching: ${path}`);

  const response = await api.get(path, params);

  const total = parseInt(response.headers["x-wp-total"] ?? "0", 10);
  const totalPages = parseInt(response.headers["x-wp-totalpages"] ?? "1", 10);

  return { data: response.data as T, total, totalPages };
}

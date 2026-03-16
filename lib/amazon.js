import crypto from "crypto";

const ENDPOINTS = {
  IN: {
    host: "webservices.amazon.in",
    region: "eu-west-1",
    marketplace: "www.amazon.in",
    tag: process.env.AMAZON_IN_PARTNER_TAG,
    accessKey: process.env.AMAZON_IN_ACCESS_KEY,
    secretKey: process.env.AMAZON_IN_SECRET_KEY,
    currency: "₹",
  },
  US: {
    host: "webservices.amazon.com",
    region: "us-east-1",
    marketplace: "www.amazon.com",
    tag: process.env.AMAZON_US_PARTNER_TAG,
    accessKey: process.env.AMAZON_US_ACCESS_KEY,
    secretKey: process.env.AMAZON_US_SECRET_KEY,
    currency: "$",
  },
};

function hmac(key, data) {
  return crypto.createHmac("sha256", key).update(data).digest();
}

function getSignatureKey(secretKey, dateStamp, region) {
  const kDate = hmac("AWS4" + secretKey, dateStamp);
  const kRegion = hmac(kDate, region);
  const kService = hmac(kRegion, "ProductAdvertisingAPI");
  return hmac(kService, "aws4_request");
}

async function paApiRequest(market, operation, payload) {
  const cfg = ENDPOINTS[market];
  if (!cfg.accessKey || !cfg.secretKey || !cfg.tag) return null;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "").slice(0, 15) + "Z";
  const dateStamp = amzDate.slice(0, 8);
  const path = "/paapi5/" + operation.toLowerCase();
  const body = JSON.stringify(payload);
  const contentHash = crypto.createHash("sha256").update(body).digest("hex");
  const headers = {
    "content-encoding": "amz-1.0",
    "content-type": "application/json; charset=UTF-8",
    host: cfg.host,
    "x-amz-date": amzDate,
    "x-amz-target": `com.amazon.paapi5.v1.ProductAdvertisingAPIv1.${operation}`,
  };
  const signedHeaders = Object.keys(headers).sort().join(";");
  const canonicalHeaders = Object.keys(headers).sort().map((k) => `${k}:${headers[k]}\n`).join("");
  const canonicalRequest = ["POST", path, "", canonicalHeaders, signedHeaders, contentHash].join("\n");
  const credentialScope = `${dateStamp}/${cfg.region}/ProductAdvertisingAPI/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, credentialScope, crypto.createHash("sha256").update(canonicalRequest).digest("hex")].join("\n");
  const signingKey = getSignatureKey(cfg.secretKey, dateStamp, cfg.region);
  const signature = crypto.createHmac("sha256", signingKey).update(stringToSign).digest("hex");
  const authHeader = `AWS4-HMAC-SHA256 Credential=${cfg.accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;
  try {
    const res = await fetch(`https://${cfg.host}${path}`, {
      method: "POST",
      headers: { ...headers, Authorization: authHeader },
      body,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch { return null; }
}

export async function fetchDeals(market = "IN", keywords = "deals today", category = "All") {
  const cfg = ENDPOINTS[market];
  const data = await paApiRequest(market, "SearchItems", {
    Keywords: keywords,
    SearchIndex: category,
    PartnerTag: cfg.tag,
    PartnerType: "Associates",
    Marketplace: cfg.marketplace,
    Resources: [
      "Images.Primary.Large",
      "ItemInfo.Title",
      "Offers.Listings.Price",
      "Offers.Listings.SavingBasis",
      "Offers.Listings.Promotions",
      "BrowseNodeInfo.BrowseNodes",
    ],
  });
  if (!data?.SearchResult?.Items) return [];
  return data.SearchResult.Items.map((item) => {
    const listing = item.Offers?.Listings?.[0];
    const price = listing?.Price?.Amount;
    const basis = listing?.SavingBasis?.Amount;
    const discount = price && basis ? Math.round(((basis - price) / basis) * 100) : null;
    const promo = listing?.Promotions?.[0];
    return {
      asin: item.ASIN,
      title: item.ItemInfo?.Title?.DisplayValue || "Unknown product",
      image: item.Images?.Primary?.Large?.URL || null,
      price: price ? `${cfg.currency}${price}` : null,
      originalPrice: basis ? `${cfg.currency}${basis}` : null,
      discount: discount ? `${discount}% off` : null,
      couponCode: promo?.PromotionId || null,
      url: `https://${cfg.marketplace}/dp/${item.ASIN}?tag=${cfg.tag}`,
      market,
      category: keywords.split(" ")[0],
      fetchedAt: Date.now(),
      badge: discount >= 50 ? "hot" : "new",
    };
  }).filter((d) => d.price && d.discount && parseInt(d.discount) >= 20);
}

const CATEGORY_MAP = [
  { keywords: "electronics sale discount", index: "Electronics" },
  { keywords: "fashion clothing sale",    index: "Apparel" },
  { keywords: "home kitchen offers",      index: "HomeGarden" },
  { keywords: "beauty skincare deals",    index: "Beauty" },
  { keywords: "sports fitness discount",  index: "SportingGoods" },
  { keywords: "books bestseller",         index: "Books" },
  { keywords: "toys games offers",        index: "Toys" },
  { keywords: "grocery food deals",       index: "Grocery" },
];

export async function fetchAllDeals() {
  const deals = [];
  const markets = [];
  if (process.env.AMAZON_IN_ACCESS_KEY) markets.push("IN");
  if (process.env.AMAZON_US_ACCESS_KEY) markets.push("US");
  for (const market of markets) {
    for (const cat of CATEGORY_MAP.slice(0, 5)) {
      const results = await fetchDeals(market, cat.keywords, cat.index);
      deals.push(...results);
      await new Promise((r) => setTimeout(r, 1100));
    }
  }
  const seen = new Set();
  return deals.filter((d) => { if (seen.has(d.asin)) return false; seen.add(d.asin); return true; });
}

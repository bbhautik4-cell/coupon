import { MOCK_DEALS, EXPIRED_DEALS } from "./data";

const DEAL_TTL_MS = 3 * 60 * 60 * 1000;

let deals = [];
let expiredDeals = [...EXPIRED_DEALS];
let lastFetch = 0;
let sentToTelegram = new Set();

export function getDeals() {
  const now = Date.now();
  // Move expired deals to expired list
  const fresh = deals.filter((d) => now - d.fetchedAt < DEAL_TTL_MS);
  const expired = deals.filter((d) => now - d.fetchedAt >= DEAL_TTL_MS);
  if (expired.length) {
    expiredDeals = [...expired.map(d => ({ ...d, expiredAt: now })), ...expiredDeals].slice(0, 50);
  }
  deals = fresh;
  // Return mock data if no API deals yet
  return deals.length > 0 ? deals : MOCK_DEALS;
}

export function getExpiredDeals() {
  return expiredDeals;
}

export function setDeals(newDeals) {
  deals = newDeals;
  lastFetch = Date.now();
}

export function getNewDeals(freshDeals) {
  return freshDeals.filter((d) => !sentToTelegram.has(d.asin));
}

export function markSent(asins) {
  asins.forEach((a) => sentToTelegram.add(a));
  if (sentToTelegram.size > 2000) {
    const arr = [...sentToTelegram].slice(-1000);
    sentToTelegram = new Set(arr);
  }
}

export function getStats() {
  const live = getDeals();
  return {
    total: live.length,
    india: live.filter((d) => d.market === "IN").length,
    us: live.filter((d) => d.market === "US").length,
    expired: expiredDeals.length,
    lastFetch: lastFetch ? new Date(lastFetch).toISOString() : null,
    sentToTelegram: sentToTelegram.size,
    usingMockData: deals.length === 0,
  };
}

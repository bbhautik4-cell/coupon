import { getExpiredDeals } from "../../lib/store";

export default function handler(req, res) {
  const deals = getExpiredDeals();
  res.setHeader("Cache-Control","s-maxage=300");
  return res.status(200).json({ deals, total: deals.length });
}

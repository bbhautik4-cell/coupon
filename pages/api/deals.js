import { getDeals, setDeals, getNewDeals, markSent } from "../../lib/store";
import { fetchAllDeals } from "../../lib/amazon";
import { sendDealsToTelegram } from "../../lib/telegram";

export default async function handler(req, res) {
  const { market, sort, category, limit = 60 } = req.query;
  let deals = getDeals();
  const usingMockData = !process.env.AMAZON_IN_ACCESS_KEY && !process.env.AMAZON_US_ACCESS_KEY;

  if (!usingMockData && deals.length === 0) {
    try {
      const fresh = await fetchAllDeals();
      setDeals(fresh);
      const nd = getNewDeals(fresh);
      if (nd.length) { sendDealsToTelegram(nd); markSent(nd.map(d=>d.asin)); }
      deals = fresh;
    } catch { deals = []; }
  }

  if (market && ["IN","US"].includes(market.toUpperCase()))
    deals = deals.filter(d=>d.market===market.toUpperCase());
  if (category && category!=="all")
    deals = deals.filter(d=>d.category===category);
  if (sort==="discount") deals = [...deals].sort((a,b)=>parseInt(b.discount)-parseInt(a.discount));
  if (sort==="newest")   deals = [...deals].sort((a,b)=>b.fetchedAt-a.fetchedAt);
  if (sort==="price_asc")deals = [...deals].sort((a,b)=>parseFloat(a.price?.replace(/[₹$,]/g,"")||0)-parseFloat(b.price?.replace(/[₹$,]/g,"")||0));

  const total = deals.length;
  deals = deals.slice(0, parseInt(limit));
  res.setHeader("Cache-Control","s-maxage=60,stale-while-revalidate=300");
  return res.status(200).json({ deals, total, usingMockData, updatedAt: new Date().toISOString() });
}

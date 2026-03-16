import { fetchAllDeals } from "../../lib/amazon";
import { setDeals, getNewDeals, markSent, getStats } from "../../lib/store";
import { sendDealsToTelegram, sendStatusUpdate } from "../../lib/telegram";

export default async function handler(req, res) {
  const authHeader = req.headers.authorization;
  const secretParam = req.query.secret;
  const valid =
    authHeader === `Bearer ${process.env.CRON_SECRET}` ||
    secretParam === process.env.CRON_SECRET;

  if (!valid) return res.status(401).json({ error: "Unauthorized" });

  try {
    const start = Date.now();
    const freshDeals = await fetchAllDeals();
    const newDeals = getNewDeals(freshDeals);
    setDeals(freshDeals);

    let sent = 0;
    if (newDeals.length > 0) {
      sent = await sendDealsToTelegram(newDeals);
      markSent(newDeals.map((d) => d.asin));
    }

    const stats = getStats();
    await sendStatusUpdate(stats);

    return res.status(200).json({
      success: true,
      fetched: freshDeals.length,
      newDeals: newDeals.length,
      sentToTelegram: sent,
      duration: `${Date.now() - start}ms`,
      stats,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

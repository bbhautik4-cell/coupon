const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID;
const BASE = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function sendMessage(text, options = {}) {
  if (!BOT_TOKEN || !CHANNEL_ID) return null;
  try {
    const res = await fetch(`${BASE}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHANNEL_ID, text, parse_mode: "HTML", ...options }),
    });
    return await res.json();
  } catch { return null; }
}

async function sendPhoto(photoUrl, caption, replyMarkup) {
  if (!BOT_TOKEN || !CHANNEL_ID) return null;
  try {
    const res = await fetch(`${BASE}/sendPhoto`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHANNEL_ID, photo: photoUrl, caption, parse_mode: "HTML", reply_markup: replyMarkup }),
    });
    return await res.json();
  } catch { return null; }
}

export async function sendDealsToTelegram(newDeals) {
  if (!newDeals.length) return 0;
  if (newDeals.length > 1) {
    await sendMessage(`🛍 <b>${newDeals.length} New Deals Just Dropped!</b>\n━━━━━━━━━━━━━━━━\n🕐 ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`);
    await sleep(500);
  }
  let sent = 0;
  for (const deal of newDeals.slice(0, 10)) {
    const flag = deal.market === "IN" ? "🇮🇳" : "🇺🇸";
    const fire = parseInt(deal.discount) >= 50 ? "🔥🔥" : "🔥";
    const tag = deal.couponCode ? `\n🎟 <b>Coupon:</b> <code>${deal.couponCode}</code>` : "";
    const orig = deal.originalPrice ? `  <s>${deal.originalPrice}</s>` : "";
    const caption = `${fire} <b>${deal.title.slice(0, 100)}</b>\n\n${flag} <b>${deal.price}</b>${orig}\n🏷 <b>${deal.discount}</b>${tag}\n\n⏰ <i>Limited time!</i>`;
    const markup = {
      inline_keyboard: [
        [{ text: "🛒 Grab This Deal →", url: deal.url }],
        [{ text: "📢 Share", url: `https://t.me/share/url?url=${encodeURIComponent(deal.url)}` }],
      ],
    };
    if (deal.image) {
      const r = await sendPhoto(deal.image, caption, markup);
      if (r?.ok) sent++;
      else { const f = await sendMessage(caption, { reply_markup: markup }); if (f?.ok) sent++; }
    } else {
      const r = await sendMessage(caption, { reply_markup: markup });
      if (r?.ok) sent++;
    }
    await sleep(1000);
  }
  return sent;
}

export async function sendStatusUpdate(stats) {
  await sendMessage(
    `📊 <b>DealDrop Status</b>\n━━━━━━━━━━━━━━━━\n✅ Live deals: <b>${stats.total}</b>\n🇮🇳 India: <b>${stats.india}</b>\n🇺🇸 US: <b>${stats.us}</b>\n📤 Sent: <b>${stats.sentToTelegram}</b>\n🕐 <b>${stats.lastFetch ? new Date(stats.lastFetch).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) : "Never"}</b>`
  );
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

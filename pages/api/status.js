import { getStats } from "../../lib/store";

export default function handler(req, res) {
  return res.status(200).json({ ok: true, ...getStats(), timestamp: new Date().toISOString() });
}

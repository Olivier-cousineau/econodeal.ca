// api/keepa-graph.js — Vercel Serverless Function (CommonJS) to proxy Keepa graphimage
// Usage: /api/keepa-graph?asin=B0C...&domain=CA&width=1000&salesrank=1&buybox=1
const fetch = global.fetch || ((...args) => import('node-fetch').then(({default: f}) => f(...args)));

module.exports = async (req, res) => {
  try {
    const q = req.query || {};
    const asin = String(q.asin||"");
    const domain = String(q.domain||"CA");
    const width = String(q.width||"1000");
    const salesrank = String(q.salesrank||"1");
    const buybox = String(q.buybox||"1");

    if (!process.env.KEEPA_KEY) return res.status(500).send("Missing KEEPA_KEY env");
    if (!asin) return res.status(400).send("asin is required");

    const params = new URLSearchParams({
      key: process.env.KEEPA_KEY, domain, asin, width, salesrank, buybox
    });
    const url = `https://api.keepa.com/graphimage?${params.toString()}`;

    const r = await fetch(url);
    if (!r.ok) {
      const t = await r.text();
      return res.status(r.status).send(t);
    }
    const buf = Buffer.from(await r.arrayBuffer());
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=300");
    return res.status(200).send(buf);
  } catch (e) {
    console.error(e);
    return res.status(500).send("keepa proxy error");
  }
};

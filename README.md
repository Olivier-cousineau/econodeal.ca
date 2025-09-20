# EconoDeal — Liquidations + Investors (FR/EN/ES) + Keepa + Top 10

This repo contains a static **index.html** and a serverless **Keepa proxy** to show the official Keepa graph without exposing your API key on the client.

## Structure
```
.
├─ index.html              # single-page app (FR/EN/ES, filters, investors tab, Top 10 global & by retailer)
└─ api/
   └─ keepa-graph.js      # Vercel Node function (CommonJS) proxy to Keepa /graphimage
```

## Deploy (Vercel + GitHub)
1) Push this folder to a new GitHub repo (e.g. `econodeal`).
2) In Vercel, **Import Project** from GitHub.
3) Add an Environment Variable in the Vercel project:
   - `KEEPA_KEY` — your Keepa API key
4) Deploy. Then open `/` (index) and try the Investors tab → ASIN + domain → **Charger le graphe**.

> Note: GitHub Pages is static-only and **won't run** the `api/keepa-graph.js` function. Keepa works when deploying on **Vercel** (or Netlify functions, etc.).

## Demo counters
You can *display* custom counters for demos without touching analytics:
```
https://your-url.vercel.app/?demo=1&demoVisits=10876&demoUniques=3800
```

## Local preview
- Just open `index.html` in your browser.
- Keepa button will only work when hosted with the serverless `/api/keepa-graph` route.

## License
All scraping/retailer data is for demonstration. Respect the retailers’ ToS. Keepa API subject to Keepa terms.

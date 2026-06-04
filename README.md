# Bearapalegic Coffee — Storefront

Static storefront with cart + Stripe checkout. Everything lives in `site/`.

## One-time setup (~20 min)

1. **GitHub** — create a repo at github.com (e.g. `bearapalegic-site`), then on the repo page
   click "uploading an existing file" and drag the contents of `site/` in. (Easiest. GitHub
   Desktop works too. Note: this folder is OneDrive-synced — don't run `git init` inside it,
   OneDrive and git fight each other.)
2. **Netlify** (free) — netlify.com → "Add new site" → "Import from Git" → pick the repo.
   Base directory: `site`. It auto-detects `netlify.toml`. Site goes live at `something.netlify.app`.
3. **Stripe** — bro creates an account at stripe.com (needs his bank info for payouts).
   Copy the **secret key** (starts `sk_live_` or `sk_test_`) → Netlify → Site settings →
   Environment variables → add `STRIPE_SECRET_KEY`. Redeploy. Checkout is now live.
4. **Domain** — in Netlify, add custom domain `bearapalegic.com` and update DNS at GoDaddy
   (Netlify shows the exact records).

Until step 3 is done, the Checkout button falls back to the existing Paperform order form — the site is shippable on day one.

## How we work together (the friction-free part)

- Every change committed to `main` (including edits made right on github.com) auto-deploys in ~30 seconds. Bro refreshes the live URL on his phone — no files to send, nothing to install on his end.
- **He edits products himself**: prices, names, descriptions, and images all live in `site/products.js` — plain text, clearly commented. He can edit it directly on github.com (pencil icon) and the change goes live on save. No code knowledge needed beyond "change the number, hit commit."
- If he changes a price, also update the matching price in `site/netlify/functions/create-checkout.js` (`CATALOG`, in cents) — that's the price Stripe actually charges. Listed in both places on purpose so customers can't tamper with prices.

## TODO / swap in later

- [ ] Real product photos (currently hotlinking the logo art from the old sites — replace `image:` URLs in `products.js`, drop files in `site/assets/`)
- [ ] Real product names, roasts, and prices from bro
- [ ] Confirm shipping rates ($6 flat / free over $50 — placeholders)
- [ ] Order email: Stripe sends receipts automatically; for fulfillment notifications, turn on email alerts in Stripe dashboard → Settings → Notifications

## File map

```
site/
  index.html                       the whole storefront (layout, cart, styling)
  products.js                      ← EDIT THIS for products/prices/images
  success.html                     post-checkout thank-you page
  netlify/functions/create-checkout.js   Stripe checkout (server-side prices)
  netlify.toml / package.json      deploy config
```

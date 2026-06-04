// Stripe Checkout session creator (Netlify Function).
// Requires env var STRIPE_SECRET_KEY set in Netlify dashboard.
// Until that's set, the site falls back to the Paperform order form.

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

// Server-side price list — must match products.js (never trust client prices)
const CATALOG = {
  "morning-roar": { name: "Morning Roar (Light, 12oz)", price: 1800 },
  "den-blend":    { name: "Den Blend (Medium, 12oz)",   price: 1800 },
  "black-bear":   { name: "Black Bear (Dark, 12oz)",    price: 1900 },
  "tee":          { name: "Bearapalegic Tee",           price: 2500 },
  "hoodie":       { name: "Bearapalegic Hoodie",        price: 4500 },
  "onesie":       { name: "Bear Cub Onesie",            price: 2000 }
};

const SHIPPING_FLAT = 600;     // cents
const FREE_SHIP_OVER = 5000;   // cents

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };
  if (!process.env.STRIPE_SECRET_KEY) return { statusCode: 503, body: "Stripe not configured" };

  try {
    const { items } = JSON.parse(event.body);
    const line_items = items.map(({ id, opt, qty }) => {
      const p = CATALOG[id];
      if (!p || qty < 1 || qty > 50) throw new Error("bad item");
      return {
        price_data: {
          currency: "usd",
          product_data: { name: p.name + (opt ? ` — ${opt}` : "") },
          unit_amount: p.price
        },
        quantity: qty
      };
    });

    const subtotal = line_items.reduce((s, l) => s + l.price_data.unit_amount * l.quantity, 0);
    const shipping = subtotal >= FREE_SHIP_OVER ? 0 : SHIPPING_FLAT;

    const origin = event.headers.origin || `https://${event.headers.host}`;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      shipping_options: [{
        shipping_rate_data: {
          type: "fixed_amount",
          fixed_amount: { amount: shipping, currency: "usd" },
          display_name: shipping === 0 ? "Free shipping" : "Standard shipping"
        }
      }],
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      success_url: `${origin}/success.html`,
      cancel_url: `${origin}/`
    });

    return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
  } catch (err) {
    return { statusCode: 400, body: JSON.stringify({ error: err.message }) };
  }
};

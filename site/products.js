// ============================================================
// BEARAPALEGIC COFFEE — PRODUCT CATALOG
// Edit this file to change products, prices, or images.
// Prices are in US dollars. Save, commit, push — site updates.
// ============================================================

const PRODUCTS = [
  // ---------- COFFEE ----------
  {
    id: "morning-roar",
    category: "coffee",
    name: "Morning Roar",
    tagline: "Light roast · 12 oz",
    description: "Bright, smooth wake-up call. Legendary un-clipped beans roasted to perfection.",
    price: 18.00,
    image: "https://img.paperform.co/fetch/w_800,f_png/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/6z12loh/BearStamp.png",
    options: ["Whole Bean", "Ground"]
  },
  {
    id: "den-blend",
    category: "coffee",
    name: "Den Blend",
    tagline: "Medium roast · 12 oz",
    description: "Balanced and bold. The everyday roast for those who support those who serve.",
    price: 18.00,
    image: "https://img.paperform.co/fetch/w_800,f_png/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/6z12loh/BearStamp.png",
    options: ["Whole Bean", "Ground"]
  },
  {
    id: "black-bear",
    category: "coffee",
    name: "Black Bear",
    tagline: "Dark roast · 12 oz",
    description: "Roasted to the edge of the ice wall. Strong enough to stand on its own — so you don't have to.",
    price: 19.00,
    image: "https://img.paperform.co/fetch/w_800,f_png/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/6z12loh/BearStamp.png",
    options: ["Whole Bean", "Ground"]
  },

  // ---------- MERCH ----------
  {
    id: "tee",
    category: "merch",
    name: "Bearapalegic Tee",
    tagline: "Premium tee · no cheap china garbage",
    description: "Only the best shirts carry the Bear. Heavyweight cotton.",
    price: 25.00,
    image: "https://img.paperform.co/fetch/w_800,f_jpg,c_limit/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/9s02l99/BearsLogo.png",
    options: ["S", "M", "L", "XL", "2XL"]
  },
  {
    id: "hoodie",
    category: "merch",
    name: "Bearapalegic Hoodie",
    tagline: "For cold mornings beyond the ice wall",
    description: "Heavyweight fleece hoodie with the Bear logo.",
    price: 45.00,
    image: "https://img.paperform.co/fetch/w_800,f_jpg,c_limit/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/9s02l99/BearsLogo.png",
    options: ["S", "M", "L", "XL", "2XL"]
  },
  {
    id: "onesie",
    category: "merch",
    name: "Bear Cub Onesie",
    tagline: "Start the loyalty early",
    description: "Soft cotton onesie for the youngest members of the tribe.",
    price: 20.00,
    image: "https://img.paperform.co/fetch/w_800,f_jpg,c_limit/https://s3.amazonaws.com/pf-form-assets-01/t-295470/assets/2026-04-07/9s02l99/BearsLogo.png",
    options: ["0-6 mo", "6-12 mo", "12-18 mo"]
  }
];

// Shipping flat rate (USD). Set to 0 for free shipping.
const SHIPPING_FLAT = 6.00;
// Free shipping above this subtotal. Set to null to disable.
const FREE_SHIP_OVER = 50.00;
// Fallback order form (used until Stripe is connected)
const FALLBACK_ORDER_URL = "https://bearaplegic.paperform.co/";

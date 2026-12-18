/* ==========================================================
   STRAY - shared cart logic
   Used by shop.html, cart.html and checkout.html (and, if you
   add it, index.html). The cart lives in localStorage so it
   survives moving between pages.
   ========================================================== */

const PRODUCTS = [
  { id: "p1",  brand: "AURORA STRAY",         name: "BLACK HENLEY TEE",     price: 99,  img: "./product-img/tee1.png", category: "TEES",    color: "BLACK",  colorClass: "black-c"  },
  { id: "p2",  brand: "AURORA STRAY",         name: "GRAY HENLEY TEE",      price: 99,  img: "./product-img/tee2.png", category: "TEES",    color: "GRAY",   colorClass: "gray-c"   },
  { id: "p3",  brand: "STRAY B",              name: "BLACK BASIC TEE",      price: 79,  img: "./product-img/tee3.png", category: "TEES",    color: "BLACK",  colorClass: "black-c"  },
  { id: "p4",  brand: "AURORA BLACK",         name: "BLACK PUFFER JACKET",  price: 199, img: "./product-img/j1.png",   category: "JACKETS", color: "BLACK",  colorClass: "black-c"  },
  { id: "p5",  brand: "AURORA SILVER",        name: "SILVER PUFFER JACKET", price: 199, img: "./product-img/j2.png",   category: "JACKETS", color: "SILVER", colorClass: "silver-c" },
  { id: "p6",  brand: "AURORA CAMEL LEATHER", name: "LEATHER JACKET",       price: 259, img: "./product-img/j3.png",   category: "JACKETS", color: "CAMEL",  colorClass: "camel-c"  },
  { id: "p7",  brand: "AURORA CAMEL LEATHER", name: "LEATHER JACKET",       price: 259, img: "./product-img/j4.png",   category: "JACKETS", color: "BLACK",  colorClass: "black-c"  },
  { id: "p8",  brand: "AURORA SWEATS",        name: "GRAY SWEATPANTS",      price: 89,  img: "./product-img/p1.png",   category: "PANTS",   color: "GRAY",   colorClass: "gray-c"   },
  { id: "p9",  brand: "AURORA SWEATS",        name: "BLACK SWEATPANTS",     price: 89,  img: "./product-img/tee2.png", category: "PANTS",   color: "BLACK",  colorClass: "black-c"  },
  { id: "p10", brand: "AURORA SWEATS",        name: "CAMEO SWEATPANTS",     price: 89,  img: "./product-img/tee3.png", category: "PANTS",   color: "CAMEO",  colorClass: "cameo-c"  }
];

const SIZES = ["XS", "S", "M", "L", "XL"];
const CART_KEY = "stray_cart";
const PROMO_KEY = "stray_promo";
const PROMOS = new Map([["STRAY10", 0.10]]);   // code -> discount rate
const FREE_SHIPPING_AT = 250;                  // $ after discount
const SHIPPING_FEE = 15;                       // $
const MAX_QTY = 10;

/* ---------- small helpers ---------- */
function readJSON(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null || value === undefined ? fallback : value;
  } catch (e) {
    return fallback;
  }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
}
function money(n) {
  return (Number.isInteger(n) ? n : n.toFixed(2)) + "$";
}
function findProduct(id) {
  return PRODUCTS.find(function (p) { return p.id === id; });
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* ---------- the cart ---------- */
const Cart = {
  items() {
    // ignore anything that is no longer in the catalogue
    return readJSON(CART_KEY, []).filter(function (i) {
      return findProduct(i.id) && i.qty > 0;
    });
  },
  save(items) {
    writeJSON(CART_KEY, items);
    updateBadges();
  },
  add(id, size, qty) {
    qty = qty || 1;
    const items = this.items();
    const line = items.find(function (i) { return i.id === id && i.size === size; });
    if (line) line.qty = Math.min(line.qty + qty, MAX_QTY);
    else items.push({ id: id, size: size, qty: Math.min(qty, MAX_QTY) });
    this.save(items);
  },
  setQty(id, size, qty) {
    const items = this.items()
      .map(function (i) {
        return i.id === id && i.size === size ? { id: i.id, size: i.size, qty: Math.min(qty, MAX_QTY) } : i;
      })
      .filter(function (i) { return i.qty > 0; });
    this.save(items);
  },
  remove(id, size) {
    this.save(this.items().filter(function (i) { return !(i.id === id && i.size === size); }));
  },
  clear() {
    this.save([]);
  },
  count() {
    return this.items().reduce(function (n, i) { return n + i.qty; }, 0);
  },
  promo() {
    const code = readJSON(PROMO_KEY, "");
    return PROMOS.has(code) ? code : "";
  },
  // returns "applied", "cleared" or "invalid"
  setPromo(code) {
    code = String(code).trim().toUpperCase();
    if (!code) { writeJSON(PROMO_KEY, ""); return "cleared"; }
    if (!PROMOS.has(code)) return "invalid";
    writeJSON(PROMO_KEY, code);
    return "applied";
  },
  totals() {
    const items = this.items();
    const subtotal = items.reduce(function (s, i) { return s + findProduct(i.id).price * i.qty; }, 0);
    const code = this.promo();
    const discount = Math.round(subtotal * (PROMOS.get(code) || 0) * 100) / 100;
    const afterDiscount = subtotal - discount;
    const shipping = items.length === 0 || afterDiscount >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    return {
      count: this.count(),
      promo: code,
      subtotal: subtotal,
      discount: discount,
      afterDiscount: afterDiscount,
      shipping: shipping,
      total: Math.round((afterDiscount + shipping) * 100) / 100,
      remainingForFreeShipping: Math.max(0, FREE_SHIPPING_AT - afterDiscount)
    };
  }
};

/* ---------- nav badge, toast, sidebar ---------- */
function updateBadges() {
  const n = Cart.count();
  document.querySelectorAll(".cart-count").forEach(function (el) {
    el.textContent = n;
    el.dataset.count = n;
  });
}

// Points every bag icon in the nav at cart.html and adds the item-count badge
function enhanceNav() {
  document.querySelectorAll(".fa-bag-shopping").forEach(function (icon) {
    const link = icon.closest("a");
    if (!link) return;
    link.setAttribute("href", "cart.html");
    link.setAttribute("aria-label", "Cart");
    link.classList.add("position-relative");
    if (!link.querySelector(".cart-count")) {
      const badge = document.createElement("span");
      badge.className = "cart-badge cart-count";
      link.appendChild(badge);
    }
  });
}

let toastTimer;
function showToast(message) {
  let el = document.getElementById("stray-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "stray-toast";
    el.className = "toast-stray";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.textContent = message + " ";
  const link = document.createElement("a");
  link.href = "cart.html";
  link.textContent = "VIEW CART";
  el.appendChild(link);
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2800);
}

if (typeof window.toggleSidebar !== "function") {
  window.toggleSidebar = function () {
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) sidebar.style.display = sidebar.style.display === "flex" ? "none" : "flex";
  };
}

/* ---------- optional: hook up index.html's product detail view ----------
   Does nothing on the new pages. On index.html it makes ADD TO CART and
   BUY NOW on the product detail screen work. */
function wireProductPage() {
  const page = document.getElementById("prod-page");
  const addBtn = document.querySelector(".addto-cart-btn");
  if (!page || !addBtn) return;

  const norm = function (s) {
    return s.trim().replace(/\s+/g, " ").toUpperCase().replace("SWEATPAMTS", "SWEATPANTS");
  };
  const currentProduct = function () {
    const file = page.querySelector(".prod-page-img").src.split("/").pop();
    const name = norm(page.querySelector("h2").textContent);
    const sameImage = PRODUCTS.filter(function (p) { return p.img.endsWith("/" + file); });
    return sameImage.find(function (p) { return p.name === name; }) || sameImage[0];
  };
  const currentSize = function () {
    const el = page.querySelector(".active-size");
    return el ? el.textContent.trim() : "M";
  };

  addBtn.addEventListener("click", function () {
    const p = currentProduct();
    if (!p) return;
    Cart.add(p.id, currentSize());
    showToast("ADDED \u00B7 " + p.name);
  });

  const buyBtn = page.querySelector(".buynow-btn");
  if (buyBtn) {
    buyBtn.addEventListener("click", function () {
      const p = currentProduct();
      if (!p) return;
      Cart.add(p.id, currentSize());
      window.location.href = "checkout.html";
    });
  }
}

/* keep several open tabs in sync */
window.addEventListener("storage", function (e) {
  if (e.key === CART_KEY || e.key === PROMO_KEY) {
    updateBadges();
    if (typeof window.onCartChange === "function") window.onCartChange();
  }
});

enhanceNav();
updateBadges();
wireProductPage();

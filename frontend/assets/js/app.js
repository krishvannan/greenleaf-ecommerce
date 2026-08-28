const KEY = {
  cart: "greenleaf_cart",
  wishlist: "greenleaf_wishlist",
  users: "greenleaf_users",
  current: "greenleaf_current_user",
  orders: "greenleaf_orders",
  recent: "greenleaf_recent",
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const get = (k, d = []) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};

const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");
const product = (id) => PRODUCTS.find((p) => p.id === String(id));
const discount = (p) => Math.round((1 - p.price / p.originalPrice) * 100);

const toast = (msg, bad = false) => {
  const w = $("#toastWrap");
  if (!w) return;
  const e = document.createElement("div");
  e.className = "toast" + (bad ? " bad" : "");
  e.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      ${bad ? '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>' : '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'}
    </svg>
    <span>${msg}</span>
  `;
  w.append(e);
  setTimeout(() => e.remove(), 2800);
};

function syncHeader() {
  const c = get(KEY.cart, []).reduce((s, i) => s + i.qty, 0);
  const w = get(KEY.wishlist, []).length;

  $$(".cart-count").forEach((e) => {
    e.textContent = c;
    e.classList.toggle("show", c > 0);
  });
  $$(".wish-count").forEach((e) => {
    e.textContent = w;
    e.classList.toggle("show", w > 0);
  });
  const u = get(KEY.current, null);
  $$(".user-label-text").forEach(
    (e) => (e.textContent = u ? `Hi, ${u.name.split(" ")[0]}` : "Account")
  );
}

function saveRecent(id) {
  let r = get(KEY.recent, []).filter((x) => x !== String(id));
  r.unshift(String(id));
  set(KEY.recent, r.slice(0, 8));
}

function productCard(p) {
  const imgSrc = p.images?.main || p.image;
  const inWish = typeof isWish === "function" ? isWish(p.id) : false;
  return `
    <article class="card">
      <div class="card-img-wrap">
        <button class="wish-btn ${inWish ? "active" : ""}" data-id="${p.id}" onclick="addWish('${p.id}')" aria-label="Save to Wishlist" title="Save to Wishlist">
          <svg viewBox="0 0 24 24" fill="${inWish ? "#2D7D52" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <a href="product.html?id=${p.id}" tabindex="-1">
          <img src="${imgSrc}" alt="${p.name}" loading="lazy">
        </a>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <div class="card-title-row">
          <h3 class="card-title" title="${p.name}">${p.name}</h3>
          <div class="card-stars">
            <svg viewBox="0 0 24 24" stroke="none">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <span>${p.rating}</span>
          </div>
        </div>
        <div class="card-price-row">
          <span class="card-price">${money(p.price)}</span>
          <span class="card-old-price">${money(p.originalPrice)}</span>
          <span class="card-discount-tag">${discount(p)}% OFF</span>
        </div>
        <div class="card-actions">
          <button class="btn-card-add" onclick="addCart('${p.id}')" aria-label="Add ${p.name} to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add
          </button>
          <a class="btn-card-details" href="product.html?id=${p.id}">
            Details →
          </a>
        </div>
      </div>
    </article>`;
}

function renderProducts(list = PRODUCTS, selector = "#productGrid") {
  const el = $(selector);
  if (!el) return;
  el.innerHTML = list.length
    ? list.map(productCard).join("")
    : `
      <div class="empty" style="grid-column:1/-1">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path>
            <path d="M12 22V8"></path>
            <path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path>
          </svg>
        </div>
        <h2>No botanical plants found</h2>
        <p>No specimens match your search or filters. Try adjusting your selections.</p>
        <a class="btn btn-primary" href="plants.html">View All Plants</a>
      </div>`;
}

function initHome() {
  if (typeof renderLifestyleTiles === "function") {
    renderLifestyleTiles("#lifestyleGrid");
  }
  // Top 4 curated plants
  renderProducts(PRODUCTS.slice(0, 4), "#featuredGrid");
  // Remaining 4 plants in the collection
  renderProducts(PRODUCTS.slice(4, 8), "#collectionGrid");
}

function initProducts() {
  const params = new URLSearchParams(location.search);
  const search = $("#productSearch");
  const cat = $("#categoryFilter");
  const price = $("#priceFilter");
  const sort = $("#sortFilter");

  if (params.get("search") && search) search.value = params.get("search");
  if (params.get("category") && cat) cat.value = params.get("category");

  function apply() {
    let q = (search?.value || "").toLowerCase().trim();
    let current = PRODUCTS.filter(
      (p) =>
        (!q || (p.name + " " + p.category + " " + (p.short || "") + " " + (p.description || "") + " " + (p.sunlight || "") + " " + (p.care || "")).toLowerCase().includes(q)) &&
        (!cat?.value || p.category === cat.value) &&
        (!price?.value ||
          {
            500: p.price < 500,
            "500-1000": p.price >= 500 && p.price <= 1000,
            "1000-2000": p.price > 1000,
          }[price.value])
    );

    if (sort?.value === "low") current.sort((a, b) => a.price - b.price);
    if (sort?.value === "high") current.sort((a, b) => b.price - a.price);
    if (sort?.value === "rating") current.sort((a, b) => b.rating - a.rating);
    if (sort?.value === "discount") current.sort((a, b) => discount(b) - discount(a));

    renderProducts(current, "#productGrid");
  }

  [search, cat, price, sort].forEach((e) =>
    e?.addEventListener("input", apply)
  );
  apply();
}

function checkoutItems() {
  const buy = get("greenleaf_buy_now", null);
  return new URLSearchParams(location.search).get("buyNow") && buy
    ? [buy]
    : get(KEY.cart, []).map((x) => ({ ...x }));
}

function initCheckout() {
  const el = $("#checkoutRoot");
  if (!el) return;
  const items = checkoutItems();
  if (!items.length) {
    el.innerHTML = `
      <div class="empty">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>
        <h2>Your checkout is empty</h2>
        <p>Select some botanical specimens to your bag before checking out.</p>
        <a class="btn btn-primary" href="plants.html">Shop Plants</a>
      </div>`;
    return;
  }
  let sub = items.reduce((s, i) => {
    const p = product(i.id);
    return s + (p ? p.price * i.qty : 0);
  }, 0);
  let delivery = sub >= 999 ? 0 : 79;
  let disc = sub >= 1500 ? 150 : 0;
  let tax = Math.round((sub - disc) * 0.05);
  let total = sub + delivery - disc + tax;

  el.innerHTML = `
    <div class="checkout">
      <form class="panel" id="checkoutForm">
        <h2 style="margin:0 0 18px;font-size:1.35rem">Delivery Details</h2>
        <div class="formgrid">
          <div class="form-group">
            <label>Full Name *</label>
            <input class="field" name="name" required placeholder="Jane Doe">
          </div>
          <div class="form-group">
            <label>Phone *</label>
            <input class="field" name="phone" pattern="[0-9]{10}" required placeholder="10-digit mobile">
          </div>
          <div class="form-group full">
            <label>Street Address *</label>
            <textarea class="field" name="address" rows="3" required placeholder="Apartment / Flat, street, landmark"></textarea>
          </div>
          <div class="form-group">
            <label>City *</label>
            <input class="field" name="city" required placeholder="City">
          </div>
          <div class="form-group">
            <label>State *</label>
            <input class="field" name="state" required placeholder="State">
          </div>
          <div class="form-group">
            <label>Pincode *</label>
            <input class="field" name="pin" pattern="[0-9]{6}" required placeholder="6-digit PIN">
          </div>
        </div>

        <h2 style="margin:24px 0 14px;font-size:1.35rem">Payment Method</h2>
        <div class="payment-options">
          <label class="payment-radio">
            <input type="radio" name="payment" value="Cash on Delivery" checked required>
            <span>Cash on Delivery</span>
          </label>
          <label class="payment-radio">
            <input type="radio" name="payment" value="UPI">
            <span>UPI / Instant QR</span>
          </label>
          <label class="payment-radio">
            <input type="radio" name="payment" value="Credit/Debit Card">
            <span>Credit / Debit Card</span>
          </label>
        </div>
        <div class="notice" style="margin-top:14px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
          <span>Guaranteed secure botanical delivery in custom protective packaging.</span>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:18px">Place Order · ${money(total)}</button>
      </form>

      <aside class="panel">
        <h2 style="margin:0 0 16px;font-size:1.35rem">Order Summary</h2>
        ${items
          .map((i) => {
            const p = product(i.id);
            if (!p) return "";
            return `<div class="summary-row"><span>${p.name} × ${i.qty}</span><b>${money(p.price * i.qty)}</b></div>`;
          })
          .join("")}
        <div class="summary-row"><span>Delivery</span><b>${delivery ? money(delivery) : "FREE"}</b></div>
        <div class="summary-row"><span>Discount</span><b>-${money(disc)}</b></div>
        <div class="summary-row"><span>Tax (5% GST)</span><b>${money(tax)}</b></div>
        <div class="summary-row summary-total"><span>Total</span><b>${money(total)}</b></div>
      </aside>
    </div>`;

  $("#checkoutForm").onsubmit = (e) => {
    e.preventDefault();
    if (!e.target.checkValidity()) {
      e.target.reportValidity();
      return;
    }
    const fd = new FormData(e.target);
    const order = {
      id: "GL" + Date.now().toString().slice(-8),
      date: new Date().toLocaleDateString("en-IN"),
      items,
      total,
      address: {
        name: fd.get("name"),
        phone: fd.get("phone"),
        address: fd.get("address"),
        city: fd.get("city"),
        state: fd.get("state"),
        pin: fd.get("pin"),
      },
      payment: fd.get("payment"),
      status: "Order Confirmed",
    };
    const orders = get(KEY.orders, []);
    orders.unshift(order);
    set(KEY.orders, orders);

    if (new URLSearchParams(location.search).get("buyNow")) {
      localStorage.removeItem("greenleaf_buy_now");
    } else {
      set(KEY.cart, []);
    }
    set("greenleaf_last_order", order);
    location.href = "confirmation.html";
  };
}

function initConfirmation() {
  const o = get("greenleaf_last_order", null);
  const el = $("#confirmationRoot");
  if (!el) return;
  if (!o) {
    el.innerHTML = `
      <div class="empty" style="max-width:540px;margin:60px auto">
        <h2>No recent order found</h2>
        <a class="btn btn-primary" href="plants.html">Shop Plants</a>
      </div>`;
    return;
  }
  el.innerHTML = `
    <div class="panel" style="max-width:680px;margin:40px auto;text-align:center">
      <div class="empty-icon" style="color:var(--green-accent);margin-bottom:8px">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      </div>
      <h1 style="margin:4px 0 10px;font-size:2.2rem">Order Confirmed</h1>
      <p class="muted">Thank you, <b>${o.address.name}</b>. Your order <b>#${o.id}</b> is being prepared with nursery protective packaging.</p>
      <div class="notice" style="justify-content:center;margin:20px 0">
        <span>Estimated Delivery: ${new Date(Date.now() + 5 * 864e5).toLocaleDateString("en-IN")}</span>
      </div>
      <p style="font-size:1.2rem;margin:16px 0"><b>Total Amount: ${money(o.total)}</b></p>
      <p class="muted">${o.payment} · Delivered to ${o.address.city}, ${o.address.state}</p>
      <div style="display:flex;gap:12px;justify-content:center;margin-top:24px">
        <a class="btn btn-primary" href="orders.html">View Orders</a>
        <a class="btn btn-light" href="plants.html">Continue Shopping</a>
      </div>
    </div>`;
  syncHeader();
}

function initContact() {
  const f = $("#contactForm");
  f?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.checkValidity()) return f.reportValidity();
    f.reset();
    toast("Thank you! Your message has been received.");
  });
}

function header() {
  const path = location.pathname;
  const isHome = path.endsWith("index.html") || path === "/" || path.endsWith("/");
  const isPlants = path.includes("plants") || path.includes("products");
  const isCats = path.includes("categories");
  const isAbout = path.includes("about");
  const isContact = path.includes("contact");

  const h = document.createElement("header");
  h.className = "header";
  h.innerHTML = `
    <div class="container nav">
      <!-- LEFT: Logo + Navlinks -->
      <div class="nav-left">
        <button class="hamb" id="hamb" aria-label="Toggle navigation">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
        <a class="logo" href="index.html">
          <span class="logo-leaf">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
            </svg>
          </span>
          Green Leaf
        </a>
        <nav class="navlinks" id="navlinks">
          <a href="index.html" class="${isHome ? "active" : ""}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            Home
          </a>
          <a href="plants.html" class="${isPlants ? "active" : ""}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path><path d="M12 22V8"></path><path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path></svg>
            Plants
          </a>
          <a href="categories.html" class="${isCats ? "active" : ""}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect></svg>
            Categories
          </a>
          <a href="about.html" class="${isAbout ? "active" : ""}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
            About
          </a>
          <a href="contact.html" class="${isContact ? "active" : ""}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            Contact
          </a>
        </nav>
      </div>

      <!-- RIGHT: Search + Wishlist + Cart + Account -->
      <div class="nav-right">
        <div class="search">
          <span class="search-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>
          <input id="globalSearch" placeholder="Search plants, sunlight, care..." autocomplete="off">
          <div class="search-suggestions" id="suggestions"></div>
        </div>
        <div class="actions">
          <a class="iconbtn" href="wishlist.html" aria-label="Wishlist" title="Wishlist">
            <svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
            <span class="badge wish-count"></span>
          </a>
          <a class="iconbtn" href="cart.html" aria-label="Shopping Cart" title="Shopping Cart">
            <svg class="header-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            <span class="badge cart-count"></span>
          </a>
          <a class="user-btn" href="account.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
            <span class="user-label-text">Account</span>
          </a>
        </div>
      </div>
    </div>`;
  document.body.prepend(h);
  $("#hamb").onclick = () => $("#navlinks").classList.toggle("open");
  syncHeader();
  if (typeof initSearch === "function") initSearch();
}

function footer() {
  const f = document.createElement("footer");
  f.className = "footer";
  f.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <h2>GreenLeaf</h2>
          <p>Pure botanical specimens, organic nursery propagation, and custom protective packaging for healthier homes.</p>
          <div class="footer-social-links">
            <a class="footer-social-btn" href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a class="footer-social-btn" href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a class="footer-social-btn" href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="4" x2="12" y2="20"></line><path d="M8 12a4 4 0 1 1 8 0c0 2.21-1.79 4-4 4"></path></svg>
            </a>
          </div>
        </div>
        <div class="footer-col">
          <h3>Shop</h3>
          <a href="plants.html">All Plants</a>
          <a href="plants.html?category=Flowering%20Plants">Flowering</a>
          <a href="plants.html?category=Indoor%20Plants">Indoor</a>
          <a href="plants.html?category=Outdoor%20Plants">Outdoor</a>
          <a href="plants.html?category=Succulents">Succulents</a>
        </div>
        <div class="footer-col">
          <h3>Company</h3>
          <a href="about.html">About Us</a>
          <a href="categories.html">Categories</a>
          <a href="contact.html">Contact</a>
          <a href="account.html">My Account</a>
        </div>
        <div class="footer-col">
          <h3>Customer Care</h3>
          <a href="wishlist.html">Saved Wishlist</a>
          <a href="cart.html">Shopping Bag</a>
          <a href="orders.html">Track Orders</a>
          <a href="contact.html">Care Inquiries</a>
        </div>
        <div class="footer-col">
          <h3>Get In Touch</h3>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            <span>care@greenleaf.com</span>
          </div>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            <span>+91 98765 43210</span>
          </div>
          <div class="footer-contact-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            <span>Botanical Gardens, Green City</span>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 GreenLeaf Botanicals. All rights reserved.</span>
        <div>
          <a href="about.html">Privacy Policy</a>
          <a href="about.html">Terms of Service</a>
        </div>
      </div>
    </div>`;
  document.body.append(f);
}

function mobileNav() {
  const path = location.pathname;
  const isHome = path.endsWith("index.html") || path === "/" || path.endsWith("/");
  const isPlants = path.includes("plants") || path.includes("products");
  const isCats = path.includes("categories");
  const isWish = path.includes("wishlist");
  const isCart = path.includes("cart");

  const n = document.createElement("div");
  n.className = "mobile-nav";
  n.innerHTML = `
    <a href="index.html" class="${isHome ? "active" : ""}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
      <span>Home</span>
    </a>
    <a href="plants.html" class="${isPlants ? "active" : ""}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path><path d="M12 22V8"></path><path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path></svg>
      <span>Plants</span>
    </a>
    <a href="categories.html" class="${isCats ? "active" : ""}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect></svg>
      <span>Categories</span>
    </a>
    <a href="wishlist.html" class="${isWish ? "active" : ""}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
      <span>Wishlist</span>
    </a>
    <a href="cart.html" class="${isCart ? "active" : ""}">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
      <span>Cart</span>
    </a>`;
  document.body.append(n);
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div id="toastWrap" class="toast-wrap"></div>'
  );
  header();
  footer();
  mobileNav();

  const page = document.body.dataset.page;
  if (page === "home") initHome();
  if (page === "categories") {
    if (typeof renderCategoryDiscovery === "function") renderCategoryDiscovery("#categoryDiscoveryList");
  }
  if (page === "products" || page === "plants") initProducts();
  if (page === "product") initProduct();
  if (page === "cart") renderCart();
  if (page === "wishlist") initWishlist();
  if (page === "checkout") initCheckout();
  if (page === "confirmation") initConfirmation();
  if (page === "orders") initOrders();
  if (page === "auth") initAuth();
  if (page === "account") initAccount();
  if (page === "contact") initContact();
});

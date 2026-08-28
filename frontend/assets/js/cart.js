function getCart() {
  return get(KEY.cart, []);
}

function setCart(items) {
  set(KEY.cart, items);
  syncHeader();
}

function addCart(id, qty = 1) {
  const p = product(id);
  if (!p || p.stock <= 0) {
    toast("This plant is currently out of stock", true);
    return;
  }
  qty = Math.max(1, Math.min(qty, p.stock));
  let c = getCart();
  let item = c.find((x) => x.id === String(id));
  if (item) {
    item.qty = Math.min(item.qty + qty, p.stock);
  } else {
    c.push({ id: String(id), qty });
  }
  setCart(c);
  toast("Added to shopping bag");
}

function removeCart(id) {
  setCart(getCart().filter((x) => x.id !== String(id)));
  toast("Product removed from bag");
  renderCart();
}

function changeQty(id, delta) {
  let c = getCart();
  let item = c.find((x) => x.id === String(id));
  if (!item) return;
  const p = product(id);
  item.qty = Math.max(1, Math.min(item.qty + delta, p?.stock || 99));
  setCart(c);
  renderCart();
}

function renderCart() {
  const el = $("#cartRoot");
  if (!el) return;
  const c = getCart();
  if (!c.length) {
    el.innerHTML = `
      <div class="empty">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </div>
        <h2>Your shopping bag is empty</h2>
        <p>Discover fresh botanical greenery to transform your living spaces.</p>
        <a class="btn btn-primary" href="plants.html">Shop All Plants</a>
      </div>`;
    return;
  }
  let sub = 0;
  el.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items-list" id="cartItems"></div>
      <aside class="panel" id="cartSummary"></aside>
    </div>`;

  const items = $("#cartItems");
  c.forEach((i) => {
    const p = product(i.id);
    if (!p) return;
    const imgSrc = p.images?.main || p.image;
    sub += p.price * i.qty;
    items.innerHTML += `
      <div class="cart-item">
        <img src="${imgSrc}" alt="${p.name}">
        <div>
          <div class="cart-item-title">${p.name}</div>
          <div class="muted" style="font-size:0.86rem">${p.category} · ${money(p.price)} each</div>
          <div class="cart-controls">
            <button class="cart-qty-btn" onclick="changeQty('${p.id}', -1)" aria-label="Decrease quantity">−</button>
            <span class="cart-qty-val">${i.qty}</span>
            <button class="cart-qty-btn" onclick="changeQty('${p.id}', 1)" aria-label="Increase quantity">+</button>
            <button class="cart-remove-btn" onclick="removeCart('${p.id}')">Remove</button>
          </div>
        </div>
        <div class="card-price">${money(p.price * i.qty)}</div>
      </div>`;
  });

  const delivery = sub >= 999 ? 0 : 79;
  const discountAmt = sub >= 1500 ? 150 : 0;
  const tax = Math.round((sub - discountAmt) * 0.05);
  const total = sub + delivery - discountAmt + tax;

  $("#cartSummary").innerHTML = `
    <h2 style="margin:0 0 16px;font-size:1.35rem">Order Summary</h2>
    <div class="summary-row"><span>Subtotal</span><b>${money(sub)}</b></div>
    <div class="summary-row"><span>Delivery</span><b>${delivery ? money(delivery) : "FREE"}</b></div>
    <div class="summary-row"><span>Discount</span><b>-${money(discountAmt)}</b></div>
    <div class="summary-row"><span>Tax (5% GST)</span><b>${money(tax)}</b></div>
    <div class="summary-row summary-total"><span>Total</span><b>${money(total)}</b></div>
    ${
      sub < 999
        ? `<div class="notice" style="margin-top:14px">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
             <span>Add ${money(999 - sub)} more for <b>FREE Delivery</b></span>
           </div>`
        : ""
    }
    <a class="btn btn-primary btn-block" style="margin-top:16px" href="checkout.html">Proceed to Checkout</a>
  `;
}

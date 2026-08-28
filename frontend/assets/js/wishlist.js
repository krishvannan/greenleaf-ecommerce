function getWishlist() {
  return get(KEY.wishlist, []);
}

function setWishlist(items) {
  set(KEY.wishlist, items);
  syncHeader();
}

function isWish(id) {
  return getWishlist().includes(String(id));
}

function addWish(id) {
  id = String(id);
  let w = getWishlist();
  if (!w.includes(id)) {
    w.push(id);
    setWishlist(w);
    toast("Saved to wishlist");
  } else {
    w = w.filter((x) => x !== id);
    setWishlist(w);
    toast("Removed from wishlist");
  }
  // Re-render product cards wish states if present
  $$(`.wish-btn[data-id="${id}"]`).forEach((btn) => {
    const active = isWish(id);
    btn.classList.toggle("active", active);
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="${active ? "#c94343" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    `;
  });
  if (document.body.dataset.page === "wishlist") {
    initWishlist();
  }
}

function initWishlist() {
  const ids = getWishlist();
  const el = $("#wishlistGrid");
  if (!el) return;
  if (!ids.length) {
    el.innerHTML = `
      <div class="empty" style="grid-column:1/-1">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </div>
        <h2>Your wishlist is empty</h2>
        <p>Save botanical plants you love and return to them anytime.</p>
        <a class="btn btn-primary" href="plants.html">Explore All Plants</a>
      </div>`;
    return;
  }
  const plants = ids.map(product).filter(Boolean);
  renderProducts(plants, "#wishlistGrid");
}

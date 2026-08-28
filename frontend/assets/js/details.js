function compactProductCard(p) {
  const imgSrc = p.images?.main || p.image;
  const inWish = typeof isWish === "function" ? isWish(p.id) : false;
  return `
    <article class="suggested-card">
      <div class="suggested-card-img">
        <button class="wish-btn ${inWish ? "active" : ""}" data-id="${p.id}" onclick="addWish('${p.id}')" aria-label="Save to Wishlist" title="Save to Wishlist" style="top:8px;right:8px;width:30px;height:30px">
          <svg viewBox="0 0 24 24" fill="${inWish ? "#2D7D52" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <a href="product.html?id=${p.id}" tabindex="-1">
          <img src="${imgSrc}" alt="${p.name}" loading="lazy">
        </a>
      </div>
      <div class="suggested-card-body">
        <span class="suggested-card-cat">${p.category}</span>
        <h4 class="suggested-card-title" title="${p.name}">${p.name}</h4>
        <div class="suggested-card-stars">
          <svg viewBox="0 0 24 24" stroke="none">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          ${p.rating}
        </div>
        <div class="suggested-card-price-row">
          <span class="suggested-card-price">${money(p.price)}</span>
          <span class="suggested-card-old">${money(p.originalPrice)}</span>
        </div>
        <div class="suggested-card-actions">
          <button class="btn-suggested-add" onclick="addCart('${p.id}')" aria-label="Add ${p.name} to cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            Add
          </button>
          <a class="btn-suggested-details" href="product.html?id=${p.id}">
            Details →
          </a>
        </div>
      </div>
    </article>
  `;
}

function initProduct() {
  const params = new URLSearchParams(location.search);
  const p = product(params.get("id"));
  const el = $("#detailRoot");
  if (!el) return;

  if (!p) {
    el.innerHTML = `
      <div class="empty" style="max-width:560px;margin:50px auto">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path>
            <path d="M12 22V8"></path>
            <path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path>
          </svg>
        </div>
        <h2>Plant Specimen Not Found</h2>
        <p>We couldn't locate this botanical plant in our catalog.</p>
        <a class="btn btn-primary" href="plants.html">Browse All Plants</a>
      </div>`;
    return;
  }

  saveRecent(p.id);

  const mainImg = p.images?.main || p.image;
  const galleryImgs = p.images?.gallery || [];
  const allImages = [mainImg, ...galleryImgs];
  const inWish = isWish(p.id);

  el.innerHTML = `
    <div class="detail-wrapper">
      <!-- 1-SCREEN DESKTOP PRODUCT MAIN DETAILS -->
      <div class="detail-main-grid">
        <!-- LEFT: Compact Gallery -->
        <div class="detail-gallery">
          <div class="detail-gallery-main">
            <img id="mainImage" src="${mainImg}" alt="${p.name}">
          </div>
          ${
            allImages.length > 1
              ? `<div class="detail-gallery-thumbs">
                  ${allImages
                    .map(
                      (src, idx) => `
                      <button class="detail-thumb ${idx === 0 ? "active" : ""}" onclick="switchImage('${src}', this)" aria-label="View preview ${idx + 1}">
                        <img src="${src}" alt="${p.name} thumb ${idx + 1}">
                      </button>`
                    )
                    .join("")}
                 </div>`
              : ""
          }
        </div>

        <!-- RIGHT: Compact Info & Actions -->
        <div class="detail-info">
          <span class="detail-cat-tag">${p.category}</span>
          <h1 class="detail-title">${p.name}</h1>

          <div class="detail-rating-row">
            <svg viewBox="0 0 24 24" stroke="none">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <b>${p.rating}</b>
            <span class="detail-reviews-count">· ${p.reviews} verified reviews</span>
          </div>

          <div class="detail-price-box">
            <span class="detail-price-main">${money(p.price)}</span>
            <span class="detail-price-old">${money(p.originalPrice)}</span>
            <span class="detail-price-badge">${discount(p)}% OFF</span>
          </div>

          <p class="detail-short-desc">${p.short}</p>

          <div class="detail-stock-notice">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            <span>In stock · ${p.stock} specimens available for nursery dispatch</span>
          </div>

          <!-- Actions -->
          <div class="detail-actions-row">
            <div class="detail-qty-control">
              <button class="detail-qty-btn" id="minus" aria-label="Decrease quantity">−</button>
              <span class="detail-qty-num" id="qty">1</span>
              <button class="detail-qty-btn" id="plus" aria-label="Increase quantity">+</button>
            </div>
            <button class="detail-btn-cart" id="addBtn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              Add to Cart
            </button>
            <button class="detail-btn-buy" id="buyBtn">Buy Now</button>
            <button class="detail-wish-btn ${inWish ? "active" : ""}" id="wishBtn" aria-label="Save to Wishlist" title="Save to Wishlist">
              <svg viewBox="0 0 24 24" fill="${inWish ? "#2D7D52" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>

          <!-- Compact Care Specs -->
          <div class="detail-specs-grid">
            <div class="detail-spec-chip">
              <div class="spec-chip-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div class="spec-chip-meta">
                <span class="spec-chip-label">Care</span>
                <span class="spec-chip-val">${p.care}</span>
              </div>
            </div>
            <div class="detail-spec-chip">
              <div class="spec-chip-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                </svg>
              </div>
              <div class="spec-chip-meta">
                <span class="spec-chip-label">Sunlight</span>
                <span class="spec-chip-val">${p.sunlight}</span>
              </div>
            </div>
            <div class="detail-spec-chip">
              <div class="spec-chip-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                </svg>
              </div>
              <div class="spec-chip-meta">
                <span class="spec-chip-label">Water</span>
                <span class="spec-chip-val">${p.water}</span>
              </div>
            </div>
            <div class="detail-spec-chip">
              <div class="spec-chip-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                </svg>
              </div>
              <div class="spec-chip-meta">
                <span class="spec-chip-label">Size</span>
                <span class="spec-chip-val">${p.size}</span>
              </div>
            </div>
          </div>

          <!-- Compact Tabs -->
          <div class="detail-tabs-wrap">
            <div class="detail-tabs-header">
              <button class="detail-tab-btn active" onclick="switchDetailTab('aboutTab', this)">About Specimen</button>
              <button class="detail-tab-btn" onclick="switchDetailTab('careTab', this)">Care Guide</button>
              <button class="detail-tab-btn" onclick="switchDetailTab('benefitsTab', this)">Benefits</button>
            </div>
            <div class="detail-tab-content">
              <div id="aboutTab" class="detail-tab-pane active">${p.description}</div>
              <div id="careTab" class="detail-tab-pane">
                Maintain <b>${p.water.toLowerCase()} watering</b> and position in <b>${p.sunlight.toLowerCase()}</b>. Check topsoil dryness before watering.
              </div>
              <div id="benefitsTab" class="detail-tab-pane">${p.benefits}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- YOU MAY ALSO LIKE: 5-CARD HORIZONTAL CAROUSEL WITH INLINE ARROWS -->
      <section class="suggested-carousel-section">
        <div class="suggested-head">
          <span class="eyebrow">CURATED SUGGESTIONS</span>
          <h2 class="section-title" style="font-size:1.8rem">You May Also Like</h2>
        </div>
        <div class="carousel-outer-wrapper">
          <button class="carousel-arrow-btn prev" onclick="scrollSuggested(-1)" aria-label="Previous plants">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
          </button>
          <div id="suggestedTrack" class="suggested-track"></div>
          <button class="carousel-arrow-btn next" onclick="scrollSuggested(1)" aria-label="Next plants">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </section>
    </div>
  `;

  // Quantity controls
  let q = 1;
  const qel = $("#qty");
  $("#plus").onclick = () => {
    q = Math.min(q + 1, p.stock);
    qel.textContent = q;
  };
  $("#minus").onclick = () => {
    q = Math.max(1, q - 1);
    qel.textContent = q;
  };
  $("#addBtn").onclick = () => addCart(p.id, q);
  $("#buyBtn").onclick = () => {
    set("greenleaf_buy_now", { id: p.id, qty: q });
    location.href = "checkout.html?buyNow=1";
  };
  $("#wishBtn").onclick = () => {
    addWish(p.id);
    const wishActive = isWish(p.id);
    $("#wishBtn").classList.toggle("active", wishActive);
    $("#wishBtn").innerHTML = `
      <svg viewBox="0 0 24 24" fill="${wishActive ? "#2D7D52" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
    `;
  };

  // Populate suggested plants (excluding current plant) prioritized by:
  // 1. Same category
  // 2. Remaining plants
  const sameCat = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category);
  const otherCats = PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category);
  const prioritizedSuggestions = [...sameCat, ...otherCats];

  const track = $("#suggestedTrack");
  if (track) {
    track.innerHTML = prioritizedSuggestions
      .map(
        (plant) => `
        <div class="suggested-card-item">
          ${compactProductCard(plant)}
        </div>`
      )
      .join("");
  }
}

function switchImage(src, btnEl) {
  const main = $("#mainImage");
  if (main) main.src = src;
  $$(".detail-gallery-thumbs .detail-thumb").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
}

function switchDetailTab(tabId, btnEl) {
  $$(".detail-tab-pane").forEach((pane) => pane.classList.remove("active"));
  $$(".detail-tab-btn").forEach((btn) => btn.classList.remove("active"));
  const target = $("#" + tabId);
  if (target) target.classList.add("active");
  if (btnEl) btnEl.classList.add("active");
}

function scrollSuggested(dir) {
  const track = $("#suggestedTrack");
  if (!track) return;
  const itemWidth = track.firstElementChild?.offsetWidth || 210;
  const gap = 14;
  const scrollAmount = (itemWidth + gap) * dir * 2;
  track.scrollBy({ left: scrollAmount, behavior: "smooth" });
}

const CATEGORIES = [
  {
    id: "flowering-plants",
    name: "Flowering Plants",
    slug: "Flowering Plants",
    description: "Vibrant blossoms and fragrant petals that bring joyful life and seasonal colour to your interior.",
    image: "assets/images/categories/flowering.jpg",
    plantIds: ["1", "2"]
  },
  {
    id: "indoor-plants",
    name: "Indoor Plants",
    slug: "Indoor Plants",
    description: "Lush botanical statement greenery and cascading vines tailored for living rooms, desks, and bedrooms.",
    image: "assets/images/categories/indoor.jpg",
    plantIds: ["3", "4"]
  },
  {
    id: "outdoor-plants",
    name: "Outdoor Plants",
    slug: "Outdoor Plants",
    description: "Hardy, resilient sun-loving varieties that flourish in balconies, terraces, and open gardens.",
    image: "assets/images/categories/outdoor.jpg",
    plantIds: ["5", "6"]
  },
  {
    id: "succulents",
    name: "Succulents",
    slug: "Succulents",
    description: "Architectural, low-water beauties with thick sculptural foliage that require virtually zero effort.",
    image: "assets/images/categories/succulents.jpg",
    plantIds: ["7", "8"]
  }
];

const LIFESTYLE_TILES = [
  {
    tag: "FOR BEGINNERS",
    title: "Effortless Greenery",
    description: "Indestructible, low-maintenance choices perfect for new plant parents.",
    image: "assets/images/categories/outdoor.jpg",
    link: "plants.html?search=Easy"
  },
  {
    tag: "FOR BRIGHT SPACES",
    title: "Sun-Loving Flora",
    description: "Vibrant specimens that thrive in direct sunlight and sunny windowsills.",
    image: "assets/images/categories/flowering.jpg",
    link: "plants.html?search=Sun"
  },
  {
    tag: "FOR BLOOM LOVERS",
    title: "Seasonal Floral Beauty",
    description: "Fragrant, expressive floral varieties to elevate every celebratory space.",
    image: "assets/images/plants/flowering/rose-plant/main.jpg",
    link: "plants.html?category=Flowering%20Plants"
  },
  {
    tag: "FOR GREEN CORNERS",
    title: "Architectural Foliage",
    description: "Iconic split-leaf statements and cascading vines for luxurious rooms.",
    image: "assets/images/plants/indoor/monstera-deliciosa/main.jpg",
    link: "plants.html?category=Indoor%20Plants"
  }
];

function renderLifestyleTiles(selector = "#lifestyleGrid") {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = LIFESTYLE_TILES.map(tile => `
    <a class="lifestyle-tile" href="${tile.link}">
      <div class="lifestyle-img-wrap">
        <span class="lifestyle-tag">${tile.tag}</span>
        <img src="${tile.image}" alt="${tile.title}" loading="lazy">
      </div>
      <div class="lifestyle-content">
        <h3 class="lifestyle-title">${tile.title}</h3>
        <p class="lifestyle-desc">${tile.description}</p>
        <span class="lifestyle-link">
          Explore Plants
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </div>
    </a>
  `).join("");
}

function renderCategoryDiscovery(selector = "#categoryDiscoveryList") {
  const el = document.querySelector(selector);
  if (!el) return;
  el.innerHTML = CATEGORIES.map(cat => {
    const matchingPlants = (cat.plantIds || []).map(id => product(id)).filter(Boolean);
    return `
      <article class="cat-discovery-card">
        <div class="cat-discovery-banner">
          <img src="${cat.image}" alt="${cat.name}" loading="lazy">
          <div class="cat-discovery-banner-overlay">
            <h3>${cat.name}</h3>
            <p>${cat.description}</p>
          </div>
        </div>
        <div class="cat-discovery-products">
          <div class="cat-discovery-products-head">
            <h4>Curated Varieties (${matchingPlants.length})</h4>
            <a class="btn btn-secondary" style="padding: 6px 14px; font-size: 0.82rem;" href="plants.html?category=${encodeURIComponent(cat.slug)}">
              View All In Category →
            </a>
          </div>
          <div class="cat-discovery-grid">
            ${matchingPlants.map(p => `
              <a class="cat-mini-plant" href="product.html?id=${p.id}">
                <img src="${p.images?.main || p.image}" alt="${p.name}">
                <div class="cat-mini-plant-info">
                  <h5>${p.name}</h5>
                  <div class="price">${money(p.price)}</div>
                  <div class="care">Care: ${p.care} · ${p.sunlight}</div>
                </div>
              </a>
            `).join("")}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

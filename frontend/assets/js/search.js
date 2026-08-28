function initSearch() {
  const input = $("#globalSearch");
  const box = $("#suggestions");
  if (!input || !box) return;

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    if (!q) {
      box.style.display = "none";
      return;
    }
    const matches = PRODUCTS.filter((p) =>
      (p.name + " " + p.category + " " + (p.short || "")).toLowerCase().includes(q)
    ).slice(0, 5);

    if (matches.length > 0) {
      box.innerHTML = matches
        .map(
          (p) => `
          <a class="suggest" href="product.html?id=${p.id}">
            <img src="${p.images?.main || p.image}" alt="${p.name}" class="suggest-img">
            <div>
              <div class="suggest-title">${p.name}</div>
              <div class="suggest-cat">${p.category} · ${money(p.price)}</div>
            </div>
          </a>`
        )
        .join("");
    } else {
      box.innerHTML = '<div class="suggest muted">No matching plants found</div>';
    }
    box.style.display = "block";
  });

  document.addEventListener("click", (e) => {
    if (!input.contains(e.target) && !box.contains(e.target)) {
      box.style.display = "none";
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim()) {
      location.href = "plants.html?search=" + encodeURIComponent(input.value.trim());
    }
  });
}

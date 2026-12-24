// ============================================================================
// ASSIGNMENT 3: PRODUCT DETAIL PAGE JAVASCRIPT
// Fetches products.json, finds the matching ?id=, and handles gallery/cart UI
// ============================================================================

async function loadProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "1";

  const contentEl = document.getElementById("pdp-content");
  const notFoundEl = document.getElementById("pdp-not-found");

  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error("Failed to load products.json");
    }

    const products = await response.json();
    const product = products.find((item) => String(item.id) === String(productId));

    if (!product) {
      if (contentEl) contentEl.classList.add("hidden");
      if (notFoundEl) notFoundEl.classList.remove("hidden");
      return;
    }

    document.title = `${product.name} | Kith`;
    document.getElementById("breadcrumb-category").textContent = product.category;
    document.getElementById("breadcrumb-category").href = `index.html?category=${encodeURIComponent(product.category)}#products`;
    document.getElementById("breadcrumb-title").textContent = product.name;

    const mainImg = document.getElementById("pdp-img");
    mainImg.src = product.image;
    mainImg.alt = product.name;

    // Build gallery thumbnails from the product image
    const baseUrl = product.image.split("?")[0];
    const thumbSpecs = [
      `${baseUrl}?auto=format&fit=crop&w=1200&q=85`,
      `${baseUrl}?auto=format&fit=crop&w=1200&h=900&q=85&crop=focalpoint&fp-x=0.5&fp-y=0.3&fp-z=2`,
      `${baseUrl}?auto=format&fit=crop&w=1200&h=900&q=85&crop=focalpoint&fp-x=0.5&fp-y=0.75&fp-z=2`
    ];

    document.querySelectorAll(".thumb-box").forEach((box, idx) => {
      const thumbImg = box.querySelector("img");
      const fullSrc = thumbSpecs[idx] || product.image;
      box.dataset.full = fullSrc;
      if (thumbImg) {
        thumbImg.src = fullSrc.replace("w=1200", "w=400").replace("h=900", "h=400");
      }

      box.addEventListener("click", () => {
        document.querySelectorAll(".thumb-box").forEach((b) => {
          b.classList.remove("border-2", "border-black", "active");
          b.classList.add("border", "border-neutral-200");
        });
        box.classList.remove("border", "border-neutral-200");
        box.classList.add("border-2", "border-black", "active");
        mainImg.src = box.dataset.full;
      });
    });

    document.getElementById("pdp-category").textContent = product.category;
    document.getElementById("pdp-title").textContent = product.name;
    document.getElementById("pdp-price").textContent = `$${Number(product.price).toFixed(2)}`;
    document.getElementById("pdp-colour").textContent = product.colour || "Classic";
    document.getElementById("pdp-stock").textContent = `In Stock (${product.stock} available) — Dispatched within 24 hours`;
    document.getElementById("pdp-desc").textContent = product.description;

    // Size selector
    let selectedSize = "M";
    document.querySelectorAll(".size-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".size-pill").forEach((p) => {
          p.classList.remove("bg-black", "text-white", "border-black", "active");
          p.classList.add("bg-white", "text-black", "border-neutral-200");
        });
        pill.classList.remove("bg-white", "text-black", "border-neutral-200");
        pill.classList.add("bg-black", "text-white", "border-black", "active");
        selectedSize = pill.dataset.size || "M";
      });
    });

    // Quantity stepper
    const qtyInput = document.getElementById("pdp-qty");
    const decBtn = document.getElementById("pdp-qty-dec");
    const incBtn = document.getElementById("pdp-qty-inc");
    qtyInput.max = Math.max(product.stock || 10, 1);

    decBtn.addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      if (current > 1) qtyInput.value = current - 1;
    });

    incBtn.addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      const max = parseInt(qtyInput.max, 10) || 10;
      if (current < max) qtyInput.value = current + 1;
    });

    // Add to Cart button
    document.getElementById("pdp-add-btn").addEventListener("click", () => {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size: selectedSize,
        quantity: parseInt(qtyInput.value, 10) || 1
      });
    });

    // Render 4 related products using filter() and map()
    const relatedGrid = document.getElementById("related-grid");
    if (relatedGrid) {
      const related = products
        .filter((item) => String(item.id) !== String(product.id))
        .slice(0, 4);

      relatedGrid.innerHTML = related
        .map((item) => {
          return `
            <article class="flex flex-col justify-between group">
              <a href="product.html?id=${encodeURIComponent(item.id)}" class="bg-[#f6f6f6] aspect-[3/4] overflow-hidden flex items-center justify-center p-5">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
              </a>
              <div class="mt-3.5">
                <span class="block text-[10px] tracking-[0.2em] font-semibold text-neutral-500 uppercase mb-1">${escapeHtml(item.category)}</span>
                <h3 class="text-sm font-medium mb-2.5">
                  <a href="product.html?id=${encodeURIComponent(item.id)}" class="hover:text-accent transition">${escapeHtml(item.name)}</a>
                </h3>
                <div class="flex justify-between items-center pt-2 border-t border-neutral-100">
                  <span class="text-sm font-semibold">$${Number(item.price).toFixed(2)}</span>
                  <a href="product.html?id=${encodeURIComponent(item.id)}" class="text-[11px] font-bold tracking-[0.1em] uppercase text-accent border border-accent px-3 py-1 hover:bg-accent hover:text-white transition">View</a>
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }
  } catch (error) {
    console.error("Error loading product detail:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadProductDetail);

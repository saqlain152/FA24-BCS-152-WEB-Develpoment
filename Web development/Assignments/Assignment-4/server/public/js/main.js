// ============================================================================
// MAIN STOREFRONT JAVASCRIPT (Assignment 3 + Assignment 4 Integration)
// Covers: localStorage, JSON.parse/stringify, reduce(), filter(), map(),
//         Fetch API, async/await, DOM manipulation, and Event Handling.
// ============================================================================

// Get the cart from localStorage. If there is no cart yet, return an empty array.
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch (error) {
    return [];
  }
}

// Convert the cart array into a JSON string and save it in localStorage.
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Escape dynamic text before inserting into HTML strings
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

// Calculate total item count and total price using Array.prototype.reduce()
function updateCartCount() {
  const cart = getCart();

  const totalCount = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  const totalPrice = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const badge = document.getElementById("cart-count-badge");
  const miniQty = document.getElementById("mini-cart-qty");
  const miniTotal = document.getElementById("mini-cart-total");

  if (badge) {
    badge.textContent = totalCount;
    badge.classList.add("scale-125");
    setTimeout(() => badge.classList.remove("scale-125"), 180);
  }
  if (miniQty) miniQty.textContent = totalCount;
  if (miniTotal) miniTotal.textContent = `$${totalPrice.toFixed(2)}`;

  renderMiniCart(cart);
}

// Render items inside the navbar mini-cart dropdown
function renderMiniCart(cart) {
  const list = document.getElementById("mini-cart-items");
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '<li class="text-xs text-neutral-500 text-center py-5">Your bag is empty</li>';
    return;
  }

  // Use map() to transform each cart object into an HTML <li> string
  list.innerHTML = cart
    .map((item) => {
      return `
        <li class="flex justify-between items-center py-2.5 text-xs gap-2">
          <div class="min-w-0">
            <div class="font-semibold truncate max-w-[180px]">${escapeHtml(item.name)}</div>
            <div class="text-neutral-500 text-[11px]">
              Size: ${escapeHtml(item.size)} &bull; $${Number(item.price).toFixed(2)} &times; ${item.quantity}
            </div>
          </div>
          <button
            type="button"
            class="mini-remove-btn text-red-600 font-bold text-[11px] hover:underline flex-shrink-0"
            data-id="${escapeHtml(item.id)}"
            data-size="${escapeHtml(item.size)}"
          >
            Remove
          </button>
        </li>
      `;
    })
    .join("");

  // Attach remove handlers using filter()
  list.querySelectorAll(".mini-remove-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const size = btn.dataset.size;
      const updatedCart = getCart().filter(
        (item) => !(item.id === id && item.size === size)
      );
      saveCart(updatedCart);
      updateCartCount();
      document.dispatchEvent(new CustomEvent("cartupdated"));
    });
  });
}

// Add a product object to the cart in localStorage
function addToCart(product) {
  const cart = getCart();
  const size = product.size || "M";
  const quantity = Number(product.quantity) || 1;

  const existingItem = cart.find(
    (item) => item.id === product.id && item.size === size
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      size: size,
      quantity: quantity
    });
  }

  saveCart(cart);
  updateCartCount();
  document.dispatchEvent(new CustomEvent("cartupdated"));

  // Open mini-cart dropdown so user gets immediate feedback
  const miniCart = document.getElementById("mini-cart");
  const cartBtn = document.getElementById("cart-icon-btn");
  if (miniCart) {
    miniCart.classList.add("open");
    if (cartBtn) cartBtn.setAttribute("aria-expanded", "true");
  }
}

// Bind "Add to Cart" buttons on any product card in the grid
function bindProductCardButtons() {
  const buttons = document.querySelectorAll("button.add-to-cart-btn");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      addToCart({
        id: button.dataset.id,
        name: button.dataset.name,
        price: button.dataset.price,
        image: button.dataset.image,
        size: "M",
        quantity: 1
      });
    });
  });
}

// Render product cards into #product-grid using ES6 map()
function renderProducts(products) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  if (products.length === 0) {
    grid.innerHTML =
      '<div class="col-span-full text-center py-12 text-neutral-500 text-sm">No products found in this category.</div>';
    return;
  }

  grid.innerHTML = products
    .map((product) => {
      const productId = product._id || product.id;
      return `
        <article class="product-card flex flex-col justify-between group">
          <a href="/product/${escapeHtml(productId)}" class="bg-[#f6f6f6] aspect-[3/4] overflow-hidden flex items-center justify-center p-6">
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            >
          </a>
          <div class="mt-4">
            <span class="block text-[10px] tracking-[0.2em] font-semibold text-neutral-500 uppercase mb-1">
              ${escapeHtml(product.category)}
            </span>
            <h3 class="text-sm font-medium leading-snug mb-3">
              <a href="/product/${escapeHtml(productId)}" class="hover:text-accent transition">
                ${escapeHtml(product.name)}
              </a>
            </h3>
            <div class="flex justify-between items-center pt-2.5 border-t border-neutral-100">
              <span class="text-sm font-semibold">$${Number(product.price).toFixed(2)}</span>
              <button
                type="button"
                class="add-to-cart-btn text-[11px] font-bold tracking-[0.1em] uppercase text-accent border border-accent px-3 py-1.5 rounded-sm hover:bg-accent hover:text-white transition"
                data-id="${escapeHtml(productId)}"
                data-name="${escapeHtml(product.name)}"
                data-price="${escapeHtml(product.price)}"
                data-image="${escapeHtml(product.image)}"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  bindProductCardButtons();
}

// Fetch products asynchronously from the Express REST API (Assignment 4)
// Note: In Assignment 3, this used fetch("/products.json") before MongoDB was added.
async function loadProducts(category = "All") {
  try {
    const response = await fetch("/api/products");
    if (!response.ok) {
      throw new Error("Failed to load products");
    }

    const data = await response.json();
    const allProducts = data.products || [];

    // Use filter() to match the selected category
    const filteredProducts =
      category === "All"
        ? allProducts
        : allProducts.filter((product) => product.category === category);

    renderProducts(filteredProducts);
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

// Assignment 3 reference function showing Fetch API with static products.json
async function loadProductsFromJson() {
  const response = await fetch("/products.json");
  const products = await response.json();
  return products;
}

// Update navbar auth links based on JWT token stored in localStorage
function updateAuthNav() {
  const authNav = document.getElementById("auth-nav");
  const mobileAuthNav = document.getElementById("mobile-auth-nav");
  const token = localStorage.getItem("token");
  const userJson = localStorage.getItem("user");

  if (!token || !userJson) return;

  try {
    const user = JSON.parse(userJson);
    const firstName = escapeHtml((user.name || "User").split(" ")[0]);

    if (authNav) {
      authNav.innerHTML = `
        <span class="text-neutral-600">Hi, ${firstName}</span>
        <button type="button" id="logout-btn" class="text-accent hover:underline uppercase font-bold">Logout</button>
      `;
    }

    if (mobileAuthNav) {
      mobileAuthNav.innerHTML = `
        <span class="text-neutral-700">Hi, ${firstName}</span>
        <button type="button" id="mobile-logout-btn" class="text-accent uppercase font-bold">Logout</button>
      `;
    }

    const handleLogout = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    };

    const logoutBtn = document.getElementById("logout-btn");
    const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
    if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", handleLogout);
  } catch (error) {
    console.error("Auth state parse error:", error);
  }
}

// Setup Product Detail Page controls (thumbnails, sizes, quantity, Add to Cart)
function initProductDetailPage() {
  const pdpAddBtn = document.getElementById("pdp-add-btn");
  if (!pdpAddBtn) return;

  let selectedSize = "M";
  const mainImg = document.getElementById("pdp-img");
  const qtyInput = document.getElementById("pdp-qty");
  const decBtn = document.getElementById("pdp-qty-dec");
  const incBtn = document.getElementById("pdp-qty-inc");

  // Thumbnail image switching
  document.querySelectorAll(".thumb-box").forEach((box) => {
    box.addEventListener("click", () => {
      document.querySelectorAll(".thumb-box").forEach((b) => {
        b.classList.remove("border-2", "border-black", "active");
        b.classList.add("border", "border-neutral-200");
      });
      box.classList.remove("border", "border-neutral-200");
      box.classList.add("border-2", "border-black", "active");
      if (mainImg && box.dataset.full) {
        mainImg.src = box.dataset.full;
      }
    });
  });

  // Size selection pills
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
  if (decBtn && qtyInput) {
    decBtn.addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      if (current > 1) qtyInput.value = current - 1;
    });
  }
  if (incBtn && qtyInput) {
    incBtn.addEventListener("click", () => {
      const current = parseInt(qtyInput.value, 10) || 1;
      const max = parseInt(qtyInput.max, 10) || 10;
      if (current < max) qtyInput.value = current + 1;
    });
  }

  // Add current product to cart
  pdpAddBtn.addEventListener("click", () => {
    addToCart({
      id: pdpAddBtn.dataset.id,
      name: pdpAddBtn.dataset.name,
      price: pdpAddBtn.dataset.price,
      image: pdpAddBtn.dataset.image,
      size: selectedSize,
      quantity: parseInt(qtyInput ? qtyInput.value : "1", 10) || 1
    });
  });
}

// Initialize all interactive storefront behaviors once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  updateAuthNav();
  bindProductCardButtons();
  initProductDetailPage();

  // Transparent header scroll transition on homepage
  const siteHeader = document.getElementById("site-header");
  if (siteHeader && siteHeader.classList.contains("transparent-header")) {
    const onScroll = () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileToggle.setAttribute("aria-expanded", String(!isHidden));
      if (siteHeader) siteHeader.classList.toggle("menu-open", !isHidden);
    });
  }

  // Mini-cart dropdown open/close
  const cartIconBtn = document.getElementById("cart-icon-btn");
  const miniCart = document.getElementById("mini-cart");
  if (cartIconBtn && miniCart) {
    cartIconBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = miniCart.classList.toggle("open");
      cartIconBtn.setAttribute("aria-expanded", String(isOpen));
    });

    miniCart.addEventListener("click", (e) => e.stopPropagation());

    document.addEventListener("click", (e) => {
      if (!e.target.closest("button.add-to-cart-btn") && !e.target.closest("#pdp-add-btn")) {
        miniCart.classList.remove("open");
        cartIconBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        miniCart.classList.remove("open");
        cartIconBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Category filter buttons on homepage using Fetch API
  const filterButtons = document.querySelectorAll(".category-filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("bg-neutral-950", "text-white", "border-neutral-950");
        b.classList.add("bg-white", "text-neutral-700", "border-neutral-300");
      });
      btn.classList.remove("bg-white", "text-neutral-700", "border-neutral-300");
      btn.classList.add("bg-neutral-950", "text-white", "border-neutral-950");

      loadProducts(btn.dataset.category || "All");
    });
  });
});

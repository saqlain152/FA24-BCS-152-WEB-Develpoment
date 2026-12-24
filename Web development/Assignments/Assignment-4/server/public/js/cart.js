// ============================================================================
// SHOPPING BAG PAGE JAVASCRIPT (Assignment 3: map, filter, reduce, localStorage)
// ============================================================================

// Calculate cart subtotal and item count using reduce()
function calculateTotal(cart) {
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const itemCount = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  const shipping = subtotal > 0 && subtotal < 150 ? 15 : 0;
  const total = subtotal + shipping;

  return { itemCount, subtotal, shipping, total };
}

// Remove an item from the cart using filter()
function removeFromCart(id, size) {
  const cart = getCart();
  const updatedCart = cart.filter(
    (item) => !(item.id === id && item.size === size)
  );
  saveCart(updatedCart);
  renderCartPage();
  updateCartCount();
}

// Increase or decrease item quantity
function changeQuantity(id, size, delta) {
  const cart = getCart();
  const target = cart.find((item) => item.id === id && item.size === size);
  if (!target) return;

  target.quantity += delta;

  if (target.quantity <= 0) {
    removeFromCart(id, size);
    return;
  }

  saveCart(cart);
  renderCartPage();
  updateCartCount();
}

// Render the full cart page using map() and update totals
function renderCartPage() {
  const cart = getCart();
  const emptyBox = document.getElementById("empty-cart-box");
  const cartContent = document.getElementById("cart-content");
  const container = document.getElementById("cart-items-container");

  if (!emptyBox || !cartContent || !container) return;

  if (cart.length === 0) {
    emptyBox.classList.remove("hidden");
    cartContent.classList.add("hidden");
    return;
  }

  emptyBox.classList.add("hidden");
  cartContent.classList.remove("hidden");

  // Use map() to convert each cart item into HTML markup
  container.innerHTML = cart
    .map((item) => {
      const lineTotal = item.price * item.quantity;
      return `
        <div class="py-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
          <div class="flex gap-4 items-center">
            <a href="/product/${escapeHtml(item.id)}" class="w-20 h-24 bg-[#f6f6f6] flex-shrink-0 overflow-hidden">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" class="w-full h-full object-cover">
            </a>
            <div>
              <h3 class="text-sm font-semibold">
                <a href="/product/${escapeHtml(item.id)}" class="hover:text-accent transition">${escapeHtml(item.name)}</a>
              </h3>
              <p class="text-xs text-neutral-500 mt-1">Size: ${escapeHtml(item.size)}</p>
              <p class="text-xs font-medium text-neutral-700 mt-0.5">$${Number(item.price).toFixed(2)} each</p>
              <button
                type="button"
                class="cart-remove-btn mt-2 text-[11px] font-bold uppercase tracking-wider text-red-600 hover:underline"
                data-id="${escapeHtml(item.id)}"
                data-size="${escapeHtml(item.size)}"
              >
                Remove
              </button>
            </div>
          </div>

          <div class="flex items-center gap-6 self-end sm:self-center">
            <div class="inline-flex border border-neutral-300">
              <button
                type="button"
                class="qty-dec-btn w-9 h-9 text-sm font-bold text-neutral-600 hover:text-black"
                data-id="${escapeHtml(item.id)}"
                data-size="${escapeHtml(item.size)}"
              >
                &minus;
              </button>
              <span class="w-10 h-9 flex items-center justify-center text-xs font-semibold border-x border-neutral-300">
                ${item.quantity}
              </span>
              <button
                type="button"
                class="qty-inc-btn w-9 h-9 text-sm font-bold text-neutral-600 hover:text-black"
                data-id="${escapeHtml(item.id)}"
                data-size="${escapeHtml(item.size)}"
              >
                &plus;
              </button>
            </div>

            <div class="text-sm font-bold w-24 text-right">
              $${lineTotal.toFixed(2)}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  // Attach button listeners
  container.querySelectorAll(".cart-remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.dataset.id, btn.dataset.size);
    });
  });

  container.querySelectorAll(".qty-dec-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeQuantity(btn.dataset.id, btn.dataset.size, -1);
    });
  });

  container.querySelectorAll(".qty-inc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      changeQuantity(btn.dataset.id, btn.dataset.size, 1);
    });
  });

  // Update summary totals
  const { itemCount, subtotal, shipping, total } = calculateTotal(cart);
  document.getElementById("summary-item-count").textContent = itemCount;
  document.getElementById("summary-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("summary-shipping").textContent =
    shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`;
  document.getElementById("summary-total").textContent = `$${total.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderCartPage();

  const clearBtn = document.getElementById("clear-cart-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveCart([]);
      renderCartPage();
      updateCartCount();
    });
  }

  // Re-render cart page if an item is removed from the mini-cart dropdown
  document.addEventListener("cartupdated", renderCartPage);
});

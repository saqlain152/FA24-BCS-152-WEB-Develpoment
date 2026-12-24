// ============================================================================
// ASSIGNMENT 3: CHECKOUT FORM VALIDATION (Regular Expressions + Cart Summary)
// ============================================================================

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Supports Pakistani mobile numbers such as 03001234567 or 0300-1234567
const PAKISTAN_PHONE_REGEX = /^03\d{2}-?\d{7}$/;

function showFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`error-${fieldId}`);
  if (input) input.classList.add("border-red-500", "bg-red-50");
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }
}

function clearFieldErrors() {
  ["fullName", "email", "phone", "address", "city"].forEach((fieldId) => {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`error-${fieldId}`);
    if (input) input.classList.remove("border-red-500", "bg-red-50");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.add("hidden");
    }
  });
}

function renderCheckoutSummary() {
  const cart = getCart();
  const list = document.getElementById("checkout-items");
  const subtotalEl = document.getElementById("checkout-subtotal");
  const totalEl = document.getElementById("checkout-total");

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = '<li class="text-xs text-neutral-500 py-4">Your bag is empty.</li>';
    if (subtotalEl) subtotalEl.textContent = "$0.00";
    if (totalEl) totalEl.textContent = "$0.00";
    return;
  }

  list.innerHTML = cart
    .map((item) => {
      const lineTotal = item.price * item.quantity;
      return `
        <li class="py-3 flex justify-between items-center text-xs gap-3">
          <div>
            <p class="font-semibold">${escapeHtml(item.name)}</p>
            <p class="text-neutral-500">Size: ${escapeHtml(item.size)} &bull; Qty: ${item.quantity}</p>
          </div>
          <span class="font-semibold">$${lineTotal.toFixed(2)}</span>
        </li>
      `;
    })
    .join("");

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// Validate checkout fields with regular expressions
function validateCheckoutForm(values) {
  clearFieldErrors();
  let isValid = true;

  if (!values.fullName || values.fullName.length < 3) {
    showFieldError("fullName", "Please enter your full name (at least 3 characters).");
    isValid = false;
  }

  if (!EMAIL_REGEX.test(values.email)) {
    showFieldError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (!PAKISTAN_PHONE_REGEX.test(values.phone)) {
    showFieldError("phone", "Please enter a valid Pakistani phone number.");
    isValid = false;
  }

  if (!values.address || values.address.length < 5) {
    showFieldError("address", "Please enter your complete street address.");
    isValid = false;
  }

  if (!values.city) {
    showFieldError("city", "Please select your delivery city.");
    isValid = false;
  }

  return isValid;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const errorBanner = document.getElementById("checkout-error-banner");
  const successBox = document.getElementById("order-success");
  const successDetails = document.getElementById("order-success-details");
  const layout = document.getElementById("checkout-layout");

  errorBanner.classList.add("hidden");

  const cart = getCart();
  if (cart.length === 0) {
    errorBanner.textContent = "Your bag is empty. Add items before checking out.";
    errorBanner.classList.remove("hidden");
    return;
  }

  const shippingInfo = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    address: document.getElementById("address").value.trim(),
    city: document.getElementById("city").value.trim()
  };

  if (!validateCheckoutForm(shippingInfo)) {
    return;
  }

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Clear localStorage cart after validated checkout submission
  saveCart([]);
  updateCartCount();

  if (layout) layout.classList.add("hidden");
  if (successDetails) {
    successDetails.textContent = `Thank you, ${shippingInfo.fullName}! Total: $${totalAmount.toFixed(2)} • Dispatch confirmation will be sent to ${shippingInfo.email}.`;
  }
  if (successBox) successBox.classList.remove("hidden");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCheckoutSummary();

  const form = document.getElementById("checkout-form");
  if (form) {
    form.addEventListener("submit", handleCheckoutSubmit);
  }

  document.addEventListener("cartupdated", renderCheckoutSummary);
});

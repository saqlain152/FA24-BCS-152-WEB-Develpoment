const output = document.getElementById('quantity');
const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
let quantity = 1;

function update(change) {
  // Math.max keeps the number from ever going below 1.
  quantity = Math.max(1, quantity + change);
  output.textContent = quantity;
  minus.disabled = quantity === 1;
}

minus.addEventListener('click', () => update(-1));
plus.addEventListener('click', () => update(1));

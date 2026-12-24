// The 10 products from my store's seed script
const products = [
  'Kith Williams Heavyweight Hoodie',
  'Kith for Salomon XT-4 OG',
  'Kith Suede Wayne Moto Jacket',
  'Embroidered Suede Weekender Duffle',
  'Kith Vintage Leather Alonzo Jacket',
  'Melton Wool Studded Varsity Jacket',
  'Kith Serif Crewneck Sweatshirt',
  'Kith Vintage Court Classic Low',
  'Kit Harington Winter Fringe Moto Jacket',
  'Kith Winter Tailored Double-Breasted Coat',
];

const search = document.getElementById('search');
const list = document.getElementById('list');
const empty = document.getElementById('empty');

function render(names) {
  list.replaceChildren(
    ...names.map((name) => {
      const item = document.createElement('li');
      item.textContent = name;
      return item;
    })
  );
  empty.hidden = names.length > 0;
}

// "input" fires on every keystroke, so the page never reloads.
search.addEventListener('input', () => {
  const text = search.value.trim().toLowerCase();
  render(products.filter((name) => name.toLowerCase().includes(text)));
});

render(products);

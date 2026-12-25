// 1. Responsive navigation
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});

// 2. Shopping bag: read and write the quantities in browser localStorage.
function readBag() {
  try {
    return JSON.parse(localStorage.getItem('velora-bag')) || {};
  } catch (error) {
    return {};
  }
}
let bag = readBag();
function saveBag() {
  try { localStorage.setItem('velora-bag', JSON.stringify(bag)); }
  catch (error) { /* The bag still works for this page if storage is blocked. */ }
  document.querySelectorAll('.bag-count').forEach(count => {
    count.textContent = Object.values(bag).reduce((sum, quantity) => sum + quantity, 0);
  });
}
saveBag();
let toastTimer;
function notify(message) {
  const toast = document.querySelector('.toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const product = products.find(item => item.id === button.dataset.add);
  if (!product) return;
  bag[product.id] = (bag[product.id] || 0) + 1;
  saveBag();
  notify(product.name + ' added to your bag.');
});

// 3. Search, filter and sort the catalog.
const search = document.querySelector('#search');
const family = document.querySelector('#family');
const sort = document.querySelector('#sort');
if (search && family && sort) {
  const grid = document.querySelector('#products');
  const cards = Array.from(grid.querySelectorAll('.product-card'));
  function updateCatalog() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    const sorted = [...cards];
    if (sort.value === 'low') sorted.sort((a,b) => Number(a.dataset.price) - Number(b.dataset.price));
    if (sort.value === 'high') sorted.sort((a,b) => Number(b.dataset.price) - Number(a.dataset.price));
    sorted.forEach(card => {
      const matchesSearch = card.textContent.toLowerCase().includes(query);
      const matchesFamily = family.value === 'all' || card.dataset.family === family.value;
      card.hidden = !(matchesSearch && matchesFamily);
      if (!card.hidden) visible++;
      grid.append(card);
    });
    document.querySelector('#results-count').textContent = visible + ' fragrance' + (visible === 1 ? '' : 's') + ' found';
    document.querySelector('#no-results').hidden = visible !== 0;
  }
  search.addEventListener('input', updateCatalog);
  family.addEventListener('change', updateCatalog);
  sort.addEventListener('change', updateCatalog);
  updateCatalog();
}

// 4. Display the fragrance selected through the URL query string.
if (document.querySelector('#detail-name')) {
  const id = new URLSearchParams(location.search).get('id');
  const product = products.find(item => item.id === id) || products[0];
  document.querySelector('#detail-name').textContent = product.name;
  document.querySelector('#detail-family').textContent = product.family + ' • Eau de parfum';
  document.querySelector('#detail-description').textContent = product.description;
  document.querySelector('#detail-price').textContent = formatPrice(product.price);
  document.querySelector('#detail-image').src = 'images/' + product.image;
  document.querySelector('#detail-image').alt = product.alt;
  document.querySelector('#detail-add').dataset.add = product.id;
  document.querySelectorAll('.note-value').forEach((note, index) => { note.textContent = product.notes[index]; });
}

// 5. Render the bag and allow the visitor to change quantities.
const cartList = document.querySelector('#cart-list');
function renderBag() {
  if (!cartList) return;
  cartList.replaceChildren();
  let subtotal = 0;
  products.forEach(product => {
    const qty = bag[product.id] || 0;
    if (!qty) return;
    subtotal += product.price * qty;
    const row = document.createElement('article');
    row.className = 'cart-row';
    row.innerHTML = `<img src="images/${product.image}" alt="${product.alt}">
      <div><h3>${product.name}</h3><p class="muted">50 ml • Eau de parfum</p>
      <div class="quantity"><button data-change="-1" data-id="${product.id}" aria-label="Decrease ${product.name} quantity">−</button><span>${qty}</span><button data-change="1" data-id="${product.id}" aria-label="Increase ${product.name} quantity">+</button></div>
      <button class="remove" data-remove="${product.id}">Remove</button></div>
      <p class="price">${formatPrice(product.price * qty)}</p>`;
    cartList.append(row);
  });
  document.querySelector('#empty-cart').hidden = subtotal > 0;
  document.querySelector('#subtotal').textContent = formatPrice(subtotal);
  document.querySelector('#total').textContent = formatPrice(subtotal);
  document.querySelector('#checkout').hidden = subtotal === 0;
}
if (cartList) {
  renderBag();
  cartList.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.remove) delete bag[button.dataset.remove];
    if (button.dataset.change) {
      const id = button.dataset.id;
      bag[id] += Number(button.dataset.change);
      if (bag[id] <= 0) delete bag[id];
    }
    saveBag();
    renderBag();
  });
}

// 6. Real JavaScript form validation with a message below each invalid field.
document.querySelectorAll('.validated-form').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault(); // This is a front-end demo; nothing is sent to a server.
    let valid = true;
    const success = form.querySelector('.success');
    success.hidden = true;
    form.querySelectorAll('[data-required]').forEach(field => {
      let message = '';
      const value = field.value.trim();
      if (!value) message = 'Please complete this field.';
      else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = 'Please enter a valid email address.';
      else if (field.dataset.min && value.length < Number(field.dataset.min)) message = 'Please enter at least ' + field.dataset.min + ' characters.';
      field.setAttribute('aria-invalid', String(Boolean(message)));
      document.querySelector('#' + field.id + '-error').textContent = message;
      if (message) valid = false;
    });
    if (!valid) {
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    success.hidden = false;
    form.reset();
    if (form.id === 'checkout-form') {
      bag = {};
      saveBag();
      renderBag();
      document.querySelector('#order-confirmation').hidden = false;
    }
  });
});

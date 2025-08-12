const cartItemsDiv = document.getElementById('cart-items');
const totalPriceP = document.getElementById('total-price');

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function renderCart() {
  const cart = getCart();
  cartItemsDiv.innerHTML = '';
  let total = 0;

  if(cart.length === 0) {
    cartItemsDiv.textContent = 'Your cart is empty.';
    totalPriceP.textContent = '';
    return;
  }

  cart.forEach(item => {
    total += item.price * item.quantity;
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
      <p>${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</p>
      <button class="remove-btn" data-id="${item.id}">Remove</button>
    `;
    cartItemsDiv.appendChild(div);
  });

  totalPriceP.textContent = `Total: $${total.toFixed(2)}`;

  document.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = parseInt(e.target.dataset.id);
      removeFromCart(id);
    });
  });
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
  renderCart();
}

renderCart();

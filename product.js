const productsList = document.getElementById('products-list');
const categoryTitle = document.getElementById('category-title');

const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get('category');

categoryTitle.textContent = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Products';

async function fetchProducts() {
  try {
    const res = await fetch(`http://localhost:5000/api/products${category ? '/' + category : ''}`);
    const products = await res.json();

    if (products.length === 0) {
      productsList.innerHTML = '<p>No products found.</p>';
      return;
    }

    products.forEach(product => {
      const card = document.createElement('div');
      card.classList.add('product-card');
      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p>$${product.price.toFixed(2)}</p>
        <button data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">Add to Cart 🛒</button>
      `;
      productsList.appendChild(card);
    });

    // Add to cart buttons
    document.querySelectorAll('button[data-id]').forEach(button => {
      button.addEventListener('click', e => {
        const id = parseInt(button.dataset.id);
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);
        const image = button.dataset.image;
        addToCart({id, name, price, image});
      });
    });
  } catch (error) {
    productsList.innerHTML = `<p>Error loading products: ${error.message}</p>`;
  }
}

function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(product) {
  let cart = getCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }
  saveCart(cart);
  alert(`${product.name} added to cart! 🛒`);
}

fetchProducts();

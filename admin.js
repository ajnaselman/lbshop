const form = document.getElementById('product-form');
const message = document.getElementById('message');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const newProduct = {
    name: form.name.value,
    category: form.category.value,
    price: parseFloat(form.price.value),
    image: form.image.value,
    description: form.description.value,
  };

  try {
    const res = await fetch('http://localhost:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    });

    if (res.ok) {
      message.textContent = 'Product added successfully!';
      form.reset();
    } else {
      message.textContent = 'Failed to add product.';
    }
  } catch (error) {
    message.textContent = 'Error: ' + error.message;
  }
});
<script>
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
  });
</script>



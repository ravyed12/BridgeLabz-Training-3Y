// Q6 – E-Commerce Dashboard: Product Card Fetcher
// Run with: node q6_product_fetcher.js
// (fetch is available natively in Node 18+; for older Node install node-fetch)

async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const products = await response.json();

    console.log(`✅ ${products.length} products loaded:\n`);

    products.forEach((product, index) => {
      console.log(`--- Product ${index + 1} ---`);
      console.log(`Product: ${product.title}`);
      console.log(`Price:   $${product.price}`);
      console.log(`Image:   ${product.image}`);
      console.log();
    });

  } catch (err) {
    console.error("❌ Failed to load products. Please try again.");
    console.error("Details:", err.message);
  }
}

fetchProducts();

/*
  BONUS (Browser only — paste in browser console or an HTML file):

  async function renderProductCards() {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    const container = document.getElementById("products");

    products.forEach((p) => {
      const card = document.createElement("div");
      card.className = "product-card";
      card.innerHTML = `
        <img src="${p.image}" alt="${p.title}" width="100" />
        <h3>${p.title}</h3>
        <p>$${p.price}</p>
      `;
      container.appendChild(card);
    });
  }

  renderProductCards();
*/

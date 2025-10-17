const products = [
  { id: 1, name: "Vintage Graphic Tee", price: 120000, img: "https://i.pinimg.com/736x/43/a2/62/43a262baabc1e0db2e4e6b3a31d33b0e.jpg" },
  { id: 2, name: "Corduroy Jacket", price: 250000, img: "https://i.pinimg.com/736x/d7/2f/0a/d72f0ab8c44b009f2a965b754cf0b1f2.jpg" },
  { id: 3, name: "High-Waist Jeans", price: 150000, img: "https://i.pinimg.com/736x/3a/f3/7b/3af37b83b2b2cb41b71e72e566c8a23b.jpg" },
  { id: 4, name: "Tote Bag ReVibe", price: 60000, img: "https://i.pinimg.com/736x/f7/54/02/f7540220df1ee0da3b5e8ffb4a02723f.jpg" }
];

const grid = document.getElementById("product-grid");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts() {
  grid.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Rp ${p.price.toLocaleString()}</p>
      <button onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
    `;
    grid.appendChild(card);
  });
  updateCartCount();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(`${product.name} ditambahkan ke keranjang!`);
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const item = document.getElementById("item").value;
  const message = document.getElementById("message").value;
  const waNumber = "085882323338"; 
  const text = `Halo ReVibe.id! Saya ${name} ingin memesan ${item}. ${message ? "\\nPesan: " + message : ""}`;
  const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});

renderProducts();

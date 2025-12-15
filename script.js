const products = [
  { id: 1, name: "Shoes", price: 1200 },
  { id: 2, name: "Bag", price: 900 },
  { id: 3, name: "Watch", price: 1500 }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("productList");
const cartCount = document.getElementById("cartCount");

function displayProducts() {
  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  cartCount.innerText = cart.length;
}

displayProducts();
cartCount.innerText = cart.length;

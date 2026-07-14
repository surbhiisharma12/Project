// Universal money parser (removes $, Rs, ₹, commas etc.)
function parseMoney(str) {
  return parseFloat(str.replace(/[^0-9.]/g, ""));  
}

let cart = [];
const cartItemsList = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", event => {
    const productBox = event.target.closest(".box");
    const name = productBox.querySelector("h3").textContent;
    const priceText = productBox.querySelector(".price").textContent;

    // FIXED: Convert "Rs120", "₹120", "$120" to number
    const price = parseMoney(priceText);
    
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ name, price, quantity: 1 });
    }

    updateCart();
  });
});

function updateCart() {
  cartItemsList.innerHTML = "";
  let total = 0;
  
  cart.forEach(item => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - Rs${item.price} × ${item.quantity}
      <button class="remove-btn">Remove</button>
    `;

    li.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(item.name);
    });

    cartItemsList.appendChild(li);
  });

  cartTotal.textContent = `Total: Rs${total.toFixed(2)}`;
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty! Please add some items first.");
    return;
  }

  confetti({
    particleCount: 150,
    spread: 100,
    origin: { y: 0.6 }
  });

  let duration = 3000;
  let animationEnd = Date.now() + duration;
  let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 2000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  let interval = setInterval(function() {
    let timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    let particleCount = 50 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: {
        x: randomInRange(0, 1),
        y: Math.random() - 0.2
      }
    }));
  }, 250);
      

  alert("Order Confirmed! Thank you for shopping with us ");

  cart = [];
  updateCart();
});

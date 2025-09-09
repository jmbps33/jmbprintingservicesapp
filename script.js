// --- Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// --- Smooth Scroll ---
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) section.scrollIntoView({ behavior: "smooth" });
}

// --- Cart System ---
let cart = [];

function addToCart(item, price) {
  cart.push({ item, price });
  updateCart();
  toggleCart();
}

function updateCart() {
  const badge = document.getElementById("cart-badge");
  const cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";
  cart.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = `${c.item} - ₱${c.price}`;
    cartList.appendChild(li);
  });

  if (cart.length > 0) {
    badge.textContent = cart.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function toggleCart() {
  document.querySelector(".cart-sidebar").classList.toggle("hidden");
  document.querySelector(".cart-overlay").classList.toggle("hidden");
}

/* script.js - CuteShop interactive logic
   - Product data (array)
   - Render functions for grid, modal, and cart
   - Cart logic with localStorage persistence
   - Filters, sorting, search
   - Clear comments to help you study
*/

/* ---------------------------
   Data: products array
   In a real app this would come from an API.
   Each product has: id, title, price (number), rating (0-5), category, image (URL), description
----------------------------*/
const products = [
  {
    id: "p1",
    title: "Cloud Knit Sweater",
    price: 1699,
    rating: 4.6,
    category: "clothing",
    image:
      "https://i.pinimg.com/originals/d2/6a/12/d26a12cd30a78a49cba792a651777496.jpg",
    description:
      "Cozy, breathable knit perfect for cool evenings. Soft, slightly oversized fit for a relaxed look.",
  },
  {
    id: "p2",
    title: "Sunny Tote Bag",
    price: 699,
    rating: 4.1,
    category: "accessories",
    image:
      "https://i.ebayimg.com/images/g/oCYAAOSwxTZlNBH7/s-l500.jpg",
    description:
      "Sustainable cotton tote with a cute print. Holds your laptop and snacks with ease.",
  },
  {
    id: "p3",
    title: "Gingham Dress",
    price: 2499,
    rating: 4.8,
    category: "clothing",
    image:
      "https://i.pinimg.com/originals/6f/2e/39/6f2e392578a5eb3aa294a39b9b78162f.jpg",
    description:
      "A slip dress that glides. Wear with sneakers or heels. Multi-occasion mainstay.",
  },
  {
    id: "p4",
    title: "Cloud-Step Sneakers",
    price: 3000,
    rating: 4.5,
    category: "shoes",
    image:
      "https://www.travelandleisure.com/thmb/ypfUn7xJBbSCXZv0McNPRjtXRhw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/cloud-5-coast-running-sneaker-chambray-fe71a178fad544489e11f565d8bfd9b3.jpg",
    description:
      "Everyday sneakers with plush insoles and a minimal silhouette.",
  },
  {
    id: "p5",
    title: "Pearl Hair Clips (Set)",
    price: 499,
    rating: 4.2,
    category: "accessories",
    image:
      "https://tse4.mm.bing.net/th/id/OIP.rjC4RFZJJmxB5UT8Nn7ZIQHaHa",
    description:
      "Delicate pearl clips to elevate your everyday hairstyles.",
  },
  {
    id: "p6",
    title: "Satin Scarf",
    price: 599,
    rating: 3.9,
    category: "accessories",
    image:
      "https://th.bing.com/th/id/OIP.SuG95Dk8T6IQ5iGw9P_IsgHaHa",
    description:
      "Silky satin scarf with playful prints—tie it on your bag or wear it in your hair.",
  },

  /* -------- Added products (p7–p15) -------- */

  {
    id: "p7",
    title: "Relaxed Linen Shirt",
    price: 1899,
    rating: 4.4,
    category: "clothing",
    image: "https://picsum.photos/400?1",
    description:
      "Breathable linen shirt with a relaxed fit. Perfect for warm, slow days.",
  },
  {
    id: "p8",
    title: "Minimal Gold Ring",
    price: 1299,
    rating: 4.7,
    category: "accessories",
    image: "https://picsum.photos/400?2",
    description:
      "A delicate gold-finish ring designed for everyday elegance.",
  },
  {
    id: "p9",
    title: "Soft Ballet Flats",
    price: 2599,
    rating: 4.3,
    category: "shoes",
    image: "https://picsum.photos/400?3",
    description:
      "Comfortable flats with a soft sole and timeless design.",
  },
  {
    id: "p10",
    title: "Oversized Cardigan",
    price: 2799,
    rating: 4.6,
    category: "clothing",
    image: "https://picsum.photos/400?4",
    description:
      "A cozy oversized cardigan for layering through the seasons.",
  },
  {
    id: "p11",
    title: "Structured Mini Backpack",
    price: 2199,
    rating: 4.2,
    category: "accessories",
    image: "https://picsum.photos/400?5",
    description:
      "Compact backpack with structured form and everyday utility.",
  },
  {
    id: "p12",
    title: "Everyday White Sneakers",
    price: 3499,
    rating: 4.5,
    category: "shoes",
    image: "https://picsum.photos/400?6",
    description:
      "Clean, minimal sneakers designed for comfort and daily wear.",
  },
  {
    id: "p13",
    title: "Cotton Lounge Pants",
    price: 1599,
    rating: 4.1,
    category: "clothing",
    image: "https://picsum.photos/400?7",
    description:
      "Soft cotton pants with a relaxed silhouette for all-day ease.",
  },
  {
    id: "p14",
    title: "Delicate Pendant Necklace",
    price: 1799,
    rating: 4.8,
    category: "accessories",
    image: "https://picsum.photos/400?8",
    description:
      "Minimal pendant necklace that adds a subtle shine to any outfit.",
  },
  {
    id: "p15",
    title: "Classic Loafers",
    price: 4299,
    rating: 4.6,
    category: "shoes",
    image: "https://picsum.photos/400?9",
    description:
      "Polished loafers with cushioned insoles and timeless appeal.",
  },
];

/* ---------------------------
   App state
----------------------------*/
let state = {
  products: products.slice(), // copy for filtering/sorting
  cart: loadFromLocal("cuteCart") || {}, // { productId: qty, ... }
  wishlist: loadFromLocal("cuteWish") || {}, // { productId: true, ... }
  filters: { category: "all", sort: "featured", q: "" },
};

/* ---------------------------
   Helper utilities
----------------------------*/
function qs(sel) {
  return document.querySelector(sel);
}
function qsa(sel) {
  return Array.from(document.querySelectorAll(sel));
}
function formatCurrency(num) {
  // Indian Rupee formatting (₹), fallback if Intl not available
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(num);
  } catch (e) {
    return "₹" + Math.round(num);
  }
}
function saveToLocal(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}
function loadFromLocal(key) {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/* ---------------------------
   Initial DOM refs
----------------------------*/
const productsGrid = qs("#productsGrid");
const cartCountEl = qs("#cartCount");
const cartPanel = qs("#cartPanel");
const cartItemsEl = qs("#cartItems");
const cartSubtotalEl = qs("#cartSubtotal");
const cartBtn = qs("#cartBtn");
const closeCartBtn = qs("#closeCart");
const overlay = qs("#overlay");
const categoryFilter = qs("#categoryFilter");
const sortSelect = qs("#sortSelect");
const clearFiltersBtn = qs("#clearFilters");
const searchInput = qs("#searchInput");
const themeToggle = qs("#themeToggle");

/* Modal refs */
const productModal = qs("#productModal");
const closeModal = qs("#closeModal");
const modalTitle = qs("#modalTitle");
const modalImage = qs("#modalImage");
const modalPrice = qs("#modalPrice");
const modalDesc = qs("#modalDesc");
const modalRating = qs("#modalRating");
const modalQty = qs("#modalQty");
const modalAdd = qs("#modalAdd");
const modalWishlist = qs("#modalWishlist");

/* ---------------------------
   Render functions
----------------------------*/

/* Render product cards to the grid */
function renderProducts() {
  // Clear
  productsGrid.innerHTML = "";

  const list = applyFilters(state.products);

  if (list.length === 0) {
    productsGrid.innerHTML = `<div class="card" style="text-align:center"><h3>No products found</h3><p>Try clearing filters.</p></div>`;
    return;
  }

  list.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <a href="#" class="thumb" data-id="${p.id}" aria-label="View ${p.title}">
        <img loading="lazy" src="${p.image}" alt="${escapeHtml(p.title)}">
      </a>
      <div class="meta">
        <div>
          <h3>${escapeHtml(p.title)}</h3>
          <div class="muted" style="font-size:.85rem;color:var(--muted)">${p.category} • ${p.rating.toFixed(1)}⭐</div>
        </div>
        <div class="price">${formatCurrency(p.price)}</div>
      </div>
      <div class="card-actions">
        <button class="wish-btn" data-id="${p.id}" aria-label="Add to wishlist">♡</button>
        <button class="add-btn" data-id="${p.id}">Add</button>
      </div>
    `;

    // click on thumb to open modal
    card.querySelector(".thumb").addEventListener("click", (ev) => {
      ev.preventDefault();
      openProductModal(p.id);
    });

    // add to cart
    card.querySelector(".add-btn").addEventListener("click", () => {
      addToCart(p.id, 1);
      animateAddToCart(card);
    });

    // wishlist toggle
    card.querySelector(".wish-btn").addEventListener("click", () => {
      toggleWishlist(p.id);
      // small UI feedback
      const w = card.querySelector(".wish-btn");
      w.textContent = state.wishlist[p.id] ? "♥" : "♡";
    });

    productsGrid.appendChild(card);
  });
}

/* Render cart items inside the slide-out panel */
function renderCart() {
  cartItemsEl.innerHTML = "";
  const cartEntries = Object.entries(state.cart);
  if (cartEntries.length === 0) {
    cartItemsEl.innerHTML = `<p style="color:var(--muted)">Your cart is empty — add something cute.</p>`;
    cartSubtotalEl.textContent = formatCurrency(0);
    cartCountEl.textContent = 0;
    return;
  }

  let subtotal = 0;
  cartEntries.forEach(([id, qty]) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;
    const lineTotal = product.price * qty;
    subtotal += lineTotal;

    const item = document.createElement("div");
    item.className = "cart-item";
    item.innerHTML = `
      <img src="${product.image}" alt="${escapeHtml(product.title)}">
      <div style="min-width:0">
        <div style="font-weight:600">${escapeHtml(product.title)}</div>
        <div style="color:var(--muted); font-size:.9rem">${formatCurrency(product.price)}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-dec" data-id="${id}">−</button>
        <div style="padding:.2rem .6rem;border-radius:8px;border:1px solid rgba(16,24,40,0.06)">${qty}</div>
        <button class="qty-inc" data-id="${id}">+</button>
      </div>
    `;

    // qty inc/dec
    item.querySelector(".qty-inc").addEventListener("click", () => {
      updateCartQuantity(id, qty + 1);
    });
    item.querySelector(".qty-dec").addEventListener("click", () => {
      updateCartQuantity(id, qty - 1);
    });

    cartItemsEl.appendChild(item);
  });

  cartSubtotalEl.textContent = formatCurrency(subtotal);
  // update top-cart count (sum of quantities)
  const totalCount = Object.values(state.cart).reduce((a, b) => a + b, 0);
  cartCountEl.textContent = totalCount;
}

/* ---------------------------
   Cart functions
----------------------------*/
function addToCart(id, qty = 1) {
  if (!state.cart[id]) state.cart[id] = 0;
  state.cart[id] += qty;
  // ensure we don't keep zero or negative
  if (state.cart[id] <= 0) delete state.cart[id];

  saveToLocal("cuteCart", state.cart);
  renderCart();
  openCartPanel(); // small UX decision: show the cart when something added
}

function updateCartQuantity(id, qty) {
  if (qty <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = qty;
  }
  saveToLocal("cuteCart", state.cart);
  renderCart();
}

function clearCart() {
  state.cart = {};
  saveToLocal("cuteCart", state.cart);
  renderCart();
}

/* ---------------------------
   Wishlist functions
----------------------------*/
function toggleWishlist(id) {
  if (state.wishlist[id]) {
    delete state.wishlist[id];
  } else {
    state.wishlist[id] = true;
  }
  saveToLocal("cuteWish", state.wishlist);
}

/* ---------------------------
   Modal functions
----------------------------*/
let currentModalId = null;
function openProductModal(id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;
  currentModalId = id;
  modalTitle.textContent = p.title;
  modalImage.src = p.image;
  modalPrice.textContent = formatCurrency(p.price);
  modalDesc.textContent = p.description;
  modalRating.textContent = `${p.rating.toFixed(1)} ⭐`;
  modalQty.value = 1;

  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  overlay.classList.add("show");
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  setTimeout(() => (overlay.hidden = true), 250);
}

/* ---------------------------
   Filters, sorting & search
----------------------------*/
function applyFilters(list) {
  let out = list.slice();

  // search
  const q = state.filters.q.trim().toLowerCase();
  if (q) {
    out = out.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }

  // category
  if (state.filters.category && state.filters.category !== "all") {
    out = out.filter((p) => p.category === state.filters.category);
  }

  // sorting
  switch (state.filters.sort) {
    case "price-asc":
      out.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      out.sort((a, b) => b.price - a.price);
      break;
    case "rating-desc":
      out.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // featured: keep original order
      break;
  }

  return out;
}

/* ---------------------------
   UI helpers: open/close cart & overlay
----------------------------*/
function openCartPanel() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  overlay.classList.add("show");
  renderCart();
}
function closeCartPanel() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
  setTimeout(() => (overlay.hidden = true), 250);
}

/* overlay click */
overlay.addEventListener("click", () => {
  closeCartPanel();
  closeProductModal();
});

/* cart button clicks */
cartBtn.addEventListener("click", openCartPanel);
closeCartBtn.addEventListener("click", closeCartPanel);

/* modal close */
closeModal.addEventListener("click", closeProductModal);

/* modal add to cart */
modalAdd.addEventListener("click", () => {
  const qty = Math.max(1, parseInt(modalQty.value || "1", 10));
  addToCart(currentModalId, qty);
  closeProductModal();
});

/* modal wishlist */
modalWishlist.addEventListener("click", () => {
  toggleWishlist(currentModalId);
  modalWishlist.textContent = state.wishlist[currentModalId] ? "♥ Wishlisted" : "♡ Wishlist";
});

/* keypress: ESC closes things */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCartPanel();
    closeProductModal();
  }
});

/* ---------------------------
   Small animation for Add to Cart
----------------------------*/
function animateAddToCart(cardEl) {
  // subtle pulse animation on cart button
  cartBtn.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }],
    { duration: 320, easing: "ease-out" }
  );
}

/* ---------------------------
   Search & filters wiring
----------------------------*/
categoryFilter.addEventListener("change", (e) => {
  state.filters.category = e.target.value;
  renderProducts();
});
sortSelect.addEventListener("change", (e) => {
  state.filters.sort = e.target.value;
  renderProducts();
});
clearFiltersBtn.addEventListener("click", () => {
  state.filters = { category: "all", sort: "featured", q: "" };
  categoryFilter.value = "all";
  sortSelect.value = "featured";
  searchInput.value = "";
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  state.filters.q = e.target.value;
  renderProducts();
});

/* ---------------------------
   Dark mode toggle
----------------------------*/
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀️" : "🌙";
  // persist preference
  saveToLocal("cuteTheme", isDark ? "dark" : "light");
});

/* ---------------------------
   Utility: Escape HTML (basic)
----------------------------*/
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* ---------------------------
   Back to Top Button
----------------------------*/
const backToTopBtn = qs("#backToTopBtn");

function handleScroll() {
  // Show button when user scrolls down
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Event listeners
window.addEventListener("scroll", handleScroll);
backToTopBtn.addEventListener("click", scrollToTop);

/* ---------------------------
   INIT: render & hydrate state from localStorage
----------------------------*/
function init() {
  // restore theme
  const theme = loadFromLocal("cuteTheme");
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  // wire click on product image lists (delegation is optional — we already do per-card)
  renderProducts();
  renderCart();

  // Checkout button (dummy)
  qs("#checkoutBtn").addEventListener("click", () => {
    // For demo: show a friendly success message and clear cart
    alert("Order placed! thank you ❤️");
    clearCart();
    closeCartPanel();
  });

  // product thumbnail click delegation (some earlier elements may add listeners)
  // We already attached listeners when rendering each card.

  // small improvement: live update product wishlist icons on load
  qsa(".wish-btn").forEach((btn) => {
    const id = btn.dataset.id;
    btn.textContent = state.wishlist[id] ? "♥" : "♡";
  });
}

/* call init when DOM ready */
document.addEventListener("DOMContentLoaded", init);
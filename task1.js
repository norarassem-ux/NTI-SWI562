// ================= Data & States =================

// Stage 1: Likes Counter
let likes = 0;

// Stage 2: Favorite Toggle
let isFavorite = false;

// Stage 3: Product Gallery
const images = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
];
let currentImageIndex = 0;
let viewportWidth = window.innerWidth;
let viewportHeight = window.innerHeight;

// Stage 4: Live Product Search
const products = [
  { id: 1, name: "Wireless Headphones", price: 120 },
  { id: 2, name: "Laptop", price: 900 },
  { id: 3, name: "Mouse", price: 25 },
  { id: 4, name: "Keyboard", price: 60 },
  { id: 5, name: "Smart Watch", price: 150 },
];
let search = "";
let isSearchFocused = false;

// Stage 5: Add to Cart
let cartCount = 0;

// Stage 6: Product Inquiry Form
let submittedInquiry = null;

// ================= Elements =================

// Stage 1
const likesCount = document.querySelector("#likes-count");
const likeBtn = document.querySelector("#like-btn");
const resetBtn = document.querySelector("#reset-btn");

// Stage 2
const favoriteBtn = document.querySelector("#favorite-btn");

// Stage 3
const mainImage = document.querySelector("#main-image");
const gallery = document.querySelector("#gallery");
const viewportSize = document.querySelector("#viewport-size");

// Stage 4
const searchInput = document.querySelector("#search-input");
const searchPreview = document.querySelector("#search-preview");
const searchStatus = document.querySelector("#search-status");
const productList = document.querySelector("#product-list");

// Stage 5
const cartCountElement = document.querySelector("#cart-count");

// Stage 6
const inquiryForm = document.querySelector("#inquiry-form");
const confirmation = document.querySelector("#confirmation");

// Create one li (name + price + Add button) for each product, only once.
// render() then shows or hides each li, so the Add buttons are never rebuilt.
const productItems = products.map((product) => {
  const li = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = `${product.name} - $${product.price} `;

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.textContent = "Add";
  addBtn.dataset.action = "add-to-cart";

  li.append(text, addBtn);
  productList.append(li);

  return li;
});

// ================= Render =================

const render = () => {
  // Stage 1
  likesCount.textContent = likes;
  resetBtn.disabled = likes === 0;

  // Stage 2
  favoriteBtn.textContent = isFavorite
    ? "Remove from Favorites"
    : "Add to Favorites";

  // Stage 3
  mainImage.src = images[currentImageIndex];
  viewportSize.textContent = `Viewport: ${viewportWidth} x ${viewportHeight}`;

  // Stage 4
  const searchText = search.trim().toLowerCase();
  let resultsCount = 0;

  products.forEach((product, index) => {
    const isMatch = product.name.toLowerCase().includes(searchText);
    productItems[index].hidden = !isMatch;

    if (isMatch) {
      resultsCount++;
    }
  });

  if (searchText !== "") {
    searchPreview.textContent = `Searching for: ${search}`;
  } else if (isSearchFocused) {
    searchPreview.textContent = "Type a product name...";
  } else {
    searchPreview.textContent = "Showing all products";
  }

  searchStatus.textContent = `Results: ${resultsCount}`;

  // Stage 5
  cartCountElement.textContent = cartCount;

  // Stage 6
  confirmation.textContent = submittedInquiry
    ? `Thank you ${submittedInquiry.name}, your inquiry was sent.`
    : "";
};

// ================= Events =================

// Stage 1
likeBtn.addEventListener("click", () => {
  likes++;
  render();
});

resetBtn.addEventListener("click", () => {
  likes = 0;
  render();
});

// Stage 2
favoriteBtn.addEventListener("click", () => {
  isFavorite = !isFavorite;
  render();
});

// Stage 3
gallery.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-image-index]");

  if (!btn) {
    return;
  }

  currentImageIndex = Number(btn.dataset.imageIndex);
  render();
});

document.addEventListener("keydown", (event) => {
  // Ignore the arrows while the user is typing in a field
  if (event.target.closest("input, textarea")) {
    return;
  }

  if (event.key === "ArrowRight") {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    render();
  }

  if (event.key === "ArrowLeft") {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    render();
  }
});

window.addEventListener("resize", () => {
  viewportWidth = window.innerWidth;
  viewportHeight = window.innerHeight;
  render();
});

// Stage 4
searchInput.addEventListener("input", (event) => {
  search = event.target.value;
  render();
});

// change runs when the user finishes typing: remove the extra spaces
searchInput.addEventListener("change", (event) => {
  search = event.target.value.trim();
  searchInput.value = search;
  render();
});

searchInput.addEventListener("focus", () => {
  isSearchFocused = true;
  render();
});

searchInput.addEventListener("blur", () => {
  isSearchFocused = false;
  render();
});

// Stage 5: one listener on the fixed ul (Event Delegation)
productList.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-action='add-to-cart']");

  if (!btn) {
    return;
  }

  cartCount++;
  render();
});

// Stage 6
inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(inquiryForm);

  submittedInquiry = {
    name: formData.get("name").trim() || "customer",
    email: formData.get("email"),
    message: formData.get("message"),
  };

  render();
  inquiryForm.reset();
});

// ================= First Render =================
render();

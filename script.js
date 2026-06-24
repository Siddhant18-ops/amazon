/* ===========================
   AMAZON CLONE — script.js
   =========================== */

// ===========================
// PRODUCT DATABASE
// ===========================
const PRODUCTS = [
  // Electronics
  { id: 1, title: "Apple iPhone 15 (128GB) - Black", brand: "Apple", category: "electronics", price: 79900, originalPrice: 89900, rating: 4.5, reviews: 12483, img: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg", badge: "15% off", prime: true, description: "Experience the power of the A16 Bionic chip, Dynamic Island, and a 48MP camera system.", features: ["6.1-inch Super Retina XDR display", "A16 Bionic chip", "48MP Main camera system", "USB-C connector", "Up to 20 hours video playback"] },
  { id: 2, title: "Samsung Galaxy S24 Ultra 5G (256GB)", brand: "Samsung", category: "electronics", price: 109999, originalPrice: 134999, rating: 4.4, reviews: 8721, img: "https://m.media-amazon.com/images/I/71YF0MIiCcL._SX679_.jpg", badge: "19% off", prime: true, description: "The ultimate AI smartphone with 200MP camera and S Pen for next-level creativity.", features: ["6.8-inch QHD+ Dynamic AMOLED 2X", "Snapdragon 8 Gen 3", "200MP Quad-camera", "Built-in S Pen", "5000mAh battery"] },
  { id: 3, title: "boAt Airdopes 141 Bluetooth Earbuds", brand: "boAt", category: "electronics", price: 1299, originalPrice: 4990, rating: 4.1, reviews: 245310, img: "https://m.media-amazon.com/images/I/61QCIsOlnuL._SX679_.jpg", badge: "74% off", prime: true, description: "True wireless earbuds with 42H total playback, IWS technology, and ENx noise isolation.", features: ["42 Hours total playback", "ENx Technology", "ASAP Charge", "IPX4 water resistance", "Instant Wake N Pair"] },
  { id: 4, title: "Redmi Note 13 Pro+ 5G (256GB)", brand: "Redmi", category: "electronics", price: 31999, originalPrice: 38999, rating: 4.3, reviews: 18092, img: "https://m.media-amazon.com/images/I/71WFMZIF4nL._SX679_.jpg", badge: "18% off", prime: true, description: "Ultra-fast 120W HyperCharge and 200MP OIS camera in a premium curved glass design.", features: ["6.67-inch AMOLED curved display", "MediaTek Dimensity 7200 Ultra", "200MP OIS Camera", "120W HyperCharge", "5000mAh battery"] },
  { id: 5, title: "Sony WH-1000XM5 Wireless Headphones", brand: "Sony", category: "electronics", price: 24990, originalPrice: 34990, rating: 4.6, reviews: 9234, img: "https://m.media-amazon.com/images/I/61vWlGYHXQL._SX679_.jpg", badge: "29% off", prime: true, description: "Industry-leading noise cancellation with crystal-clear hands-free calling.", features: ["Industry-leading noise cancellation", "30 hours battery life", "Multipoint connection", "Quick Charge (3 min = 3 hrs)", "360 Reality Audio certified"] },
  { id: 6, title: "Dell 27 Inch FHD IPS Monitor", brand: "Dell", category: "electronics", price: 16999, originalPrice: 22999, rating: 4.4, reviews: 5678, img: "https://m.media-amazon.com/images/I/71yB+VJJocL._SX679_.jpg", badge: "26% off", prime: false, description: "Full HD IPS panel with 75Hz refresh rate and AMD FreeSync for smooth visuals.", features: ["27-inch Full HD 1920x1080", "IPS panel with 178° wide view", "75Hz refresh rate", "AMD FreeSync", "VESA mount compatible"] },

  // Books
  { id: 7, title: "Atomic Habits by James Clear", brand: "Penguin Random House", category: "books", price: 399, originalPrice: 999, rating: 4.8, reviews: 87543, img: "https://m.media-amazon.com/images/I/81wgcld4wxL._SY466_.jpg", badge: "60% off", prime: true, description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones.", features: ["Proven framework for habit change", "Backed by scientific research", "Practical strategies", "New York Times Bestseller", "Available in Hindi also"] },
  { id: 8, title: "Rich Dad Poor Dad – Robert Kiyosaki", brand: "Manjul Publishing", category: "books", price: 299, originalPrice: 595, rating: 4.6, reviews: 43210, img: "https://m.media-amazon.com/images/I/81BE7eeKzAL._SY466_.jpg", badge: "50% off", prime: true, description: "What the Rich Teach Their Kids About Money That the Poor and Middle Class Do Not!", features: ["Financial literacy for everyone", "Lesson on assets vs liabilities", "Entrepreneurial mindset", "25th Anniversary Edition", "Global bestseller"] },
  { id: 9, title: "The Psychology of Money – Morgan Housel", brand: "Jaico Publishing", category: "books", price: 349, originalPrice: 699, rating: 4.7, reviews: 31098, img: "https://m.media-amazon.com/images/I/71aG7ne0j6L._SY466_.jpg", badge: "50% off", prime: false, description: "Timeless lessons on wealth, greed, and happiness.", features: ["18 short stories on investing", "Easy-to-read language", "Applicable to Indian context", "Recommended by top investors", "Award-winning book"] },

  // Clothing
  { id: 10, title: "Peter England Men's Slim Fit Formal Shirt", brand: "Peter England", category: "clothing", price: 799, originalPrice: 1499, rating: 4.2, reviews: 15234, img: "https://m.media-amazon.com/images/I/71aFt4+OTOL._AC_UL480_FMwebp_QL65_.jpg", badge: "47% off", prime: true, description: "Premium cotton formal shirt for office and occasions, slim fit cut.", features: ["100% Cotton", "Slim Fit", "Machine Washable", "Full sleeves", "Available S to XXL"] },
  { id: 11, title: "Levi's 511 Slim Fit Men's Jeans", brand: "Levi's", category: "clothing", price: 1799, originalPrice: 3999, rating: 4.4, reviews: 28901, img: "https://m.media-amazon.com/images/I/71f9FT1BBPL._AC_UL480_FMwebp_QL65_.jpg", badge: "55% off", prime: true, description: "The iconic slim straight jeans – sits below waist, slim through hip and thigh.", features: ["99% Cotton 1% Elastane", "Slim Fit", "Button fly", "5 pocket styling", "Machine wash"] },
  { id: 12, title: "Nike Men's Running Sports Shoes", brand: "Nike", category: "clothing", price: 3295, originalPrice: 5995, rating: 4.3, reviews: 9876, img: "https://m.media-amazon.com/images/I/71f9FT1BBPL._AC_UL480_FMwebp_QL65_.jpg", badge: "45% off", prime: true, description: "Lightweight running shoes with Air cushioning for everyday training.", features: ["Air cushioning", "Breathable mesh upper", "Rubber outsole", "Lightweight design", "Available UK 6–11"] },

  // Home & Kitchen
  { id: 13, title: "Instant Pot Duo 7-in-1 Electric Pressure Cooker", brand: "Instant Pot", category: "home", price: 6995, originalPrice: 12999, rating: 4.5, reviews: 34521, img: "https://m.media-amazon.com/images/I/61B5PtWQ1IL._AC_UL480_FMwebp_QL65_.jpg", badge: "46% off", prime: true, description: "7-in-1 multifunctional: Pressure Cooker, Slow Cooker, Rice Cooker, Steamer, Sauté, Yogurt Maker & Warmer.", features: ["7 appliances in 1", "14 smart programs", "Stainless steel inner pot", "Delay start", "Keep warm function"] },
  { id: 14, title: "Philips 750W Mixer Grinder", brand: "Philips", category: "home", price: 2999, originalPrice: 5995, rating: 4.3, reviews: 21098, img: "https://m.media-amazon.com/images/I/61B5PtWQ1IL._AC_UL480_FMwebp_QL65_.jpg", badge: "50% off", prime: true, description: "Powerful 750W motor with 3 jars for grinding, blending and chutney making.", features: ["750W motor", "3 stainless steel jars", "3 speed control + pulse", "Motor overload protection", "2 year warranty"] },
  { id: 15, title: "AmazonBasics Microfiber Towel Set (6 Pack)", brand: "AmazonBasics", category: "home", price: 799, originalPrice: 1499, rating: 4.1, reviews: 8765, img: "https://m.media-amazon.com/images/I/61B5PtWQ1IL._AC_UL480_FMwebp_QL65_.jpg", badge: "47% off", prime: true, description: "Ultra-soft, quick-dry microfiber towels. Machine washable.", features: ["Set of 6 towels", "Quick-dry technology", "Ultra-soft microfiber", "Machine washable", "Multiple colors"] },

  // Sports
  { id: 16, title: "Yonex Arcsaber 11 Badminton Racket", brand: "Yonex", category: "sports", price: 6999, originalPrice: 9999, rating: 4.6, reviews: 4321, img: "https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UL480_FMwebp_QL65_.jpg", badge: "30% off", prime: false, description: "Professional badminton racket with CompactFrame technology for sharp attack.", features: ["CompactFrame technology", "HM Graphite construction", "4U weight (83g)", "Isometric head shape", "Includes full cover"] },
  { id: 17, title: "Nivia Storm Football Size 5", brand: "Nivia", category: "sports", price: 599, originalPrice: 999, rating: 4.2, reviews: 12876, img: "https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UL480_FMwebp_QL65_.jpg", badge: "40% off", prime: true, description: "Machine stitched PVC football for outdoor play, suitable for grass and turf.", features: ["Size 5", "PVC material", "Machine stitched", "32 panel design", "FIFA approved design"] },
  { id: 18, title: "Decathlon Kipsta Knee Support Brace", brand: "Decathlon", category: "sports", price: 499, originalPrice: 799, rating: 4.3, reviews: 7654, img: "https://m.media-amazon.com/images/I/71Swqqe7XAL._AC_UL480_FMwebp_QL65_.jpg", badge: "38% off", prime: true, description: "Breathable knee support for sports, gym, and daily activities.", features: ["Breathable material", "Adjustable velcro strap", "Non-slip inner band", "Suitable for all sports", "Available S to XL"] },

  // Toys
  { id: 19, title: "LEGO Classic Brick Box 484 Pieces", brand: "LEGO", category: "toys", price: 3999, originalPrice: 5999, rating: 4.8, reviews: 9876, img: "https://m.media-amazon.com/images/I/81Ety8F3QIL._AC_UL480_FMwebp_QL65_.jpg", badge: "33% off", prime: true, description: "Endless creative fun with 484 LEGO bricks in multiple colors. Ages 4 and up.", features: ["484 bricks in 29 colors", "Ages 4+", "Compatible with all LEGO sets", "Includes building inspiration booklet", "Sturdy storage box"] },
  { id: 20, title: "Hot Wheels 20-Car Gift Pack", brand: "Hot Wheels", category: "toys", price: 899, originalPrice: 1599, rating: 4.5, reviews: 23456, img: "https://m.media-amazon.com/images/I/81Ety8F3QIL._AC_UL480_FMwebp_QL65_.jpg", badge: "44% off", prime: true, description: "20 die-cast toy cars in one pack — perfect for collectors and young racers!", features: ["20 die-cast vehicles", "1:64 scale", "Ages 3+", "Unique designs and colors", "Compatible with Hot Wheels tracks"] },
];

// ===========================
// STATE
// ===========================
let cart = JSON.parse(localStorage.getItem('amz_cart') || '[]');
let orders = JSON.parse(localStorage.getItem('amz_orders') || '[]');
let currentSearchResults = [];
let currentProductId = null;
let heroSlideIndex = 0;
let heroTimer = null;

// ===========================
// INIT
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderHomeProducts();
  renderDealProducts();
  initHero();
  initSearchEnter();
  initPaymentToggle();
});

// ===========================
// NAVIGATION
// ===========================
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(page + 'Page').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'cart') renderCart();
  if (page === 'orders') renderOrders();
  if (page === 'checkout') renderCheckout();
}

// ===========================
// HERO SLIDER
// ===========================
function initHero() {
  const dotsContainer = document.getElementById('heroDots');
  const slides = document.querySelectorAll('.hero-slide');
  dotsContainer.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });
  startHeroTimer();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  heroSlideIndex = (index + slides.length) % slides.length;
  document.getElementById('heroSlides').style.transform = `translateX(-${heroSlideIndex * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === heroSlideIndex));
}

function slideHero(dir) {
  goToSlide(heroSlideIndex + dir);
  resetHeroTimer();
}

function startHeroTimer() {
  heroTimer = setInterval(() => goToSlide(heroSlideIndex + 1), 4000);
}

function resetHeroTimer() {
  clearInterval(heroTimer);
  startHeroTimer();
}

// ===========================
// PRODUCT CARD RENDERER
// ===========================
function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let html = '<span class="star-icons">';
  for (let i = 0; i < 5; i++) {
    if (i < full) html += '<i class="fas fa-star"></i>';
    else if (i === full && half) html += '<i class="fas fa-star-half-alt"></i>';
    else html += '<i class="far fa-star"></i>';
  }
  html += '</span>';
  return html;
}

function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN');
}

function savingPercent(orig, curr) {
  return Math.round((1 - curr / orig) * 100);
}

function createProductCard(product) {
  const discount = savingPercent(product.originalPrice, product.price);
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
    <div class="product-img-wrap" onclick="showProduct(${product.id})">
      <img src="${product.img}" alt="${product.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/200?text=No+Image'" />
    </div>
    <div class="product-info">
      <div class="product-brand">${product.brand}</div>
      <div class="product-title" onclick="showProduct(${product.id})">${product.title}</div>
      <div class="stars">
        ${renderStars(product.rating)}
        <span class="review-count">${product.reviews.toLocaleString('en-IN')}</span>
      </div>
      <div class="price-block">
        <span class="price-current"><span class="currency">₹</span>${product.price.toLocaleString('en-IN')}</span>
        <span class="price-original">₹${product.originalPrice.toLocaleString('en-IN')}</span>
        <span class="price-saving">(${discount}% off)</span>
      </div>
      ${product.prime ? `<div class="prime-badge">✦ prime <span>FREE Delivery</span></div>` : ''}
      <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
    </div>`;
  return card;
}

// ===========================
// HOME PAGE PRODUCTS
// ===========================
function renderHomeProducts() {
  const container = document.getElementById('homeProducts');
  container.innerHTML = '';
  PRODUCTS.slice(0, 8).forEach(p => container.appendChild(createProductCard(p)));
}

function renderDealProducts() {
  const container = document.getElementById('dealProducts');
  container.innerHTML = '';
  const deals = [...PRODUCTS].sort(() => 0.5 - Math.random()).slice(0, 4);
  deals.forEach(p => container.appendChild(createProductCard(p)));
}

// ===========================
// CATEGORY FILTER
// ===========================
function filterCategory(category) {
  const results = PRODUCTS.filter(p => p.category === category);
  showSearchResults(results, category.charAt(0).toUpperCase() + category.slice(1));
}

// ===========================
// SEARCH
// ===========================
function initSearchEnter() {
  const input = document.getElementById('searchInput');
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') performSearch();
  });
}

function performSearch() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  const category = document.getElementById('searchCategory').value;
  if (!query) {
    if (category !== 'all') { filterCategory(category); return; }
    showPage('home'); return;
  }

  let results = PRODUCTS.filter(p => {
    const matchesQuery =
      p.title.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.features.some(f => f.toLowerCase().includes(query));
    const matchesCat = category === 'all' || p.category === category;
    return matchesQuery && matchesCat;
  });

  showSearchResults(results, `"${query}"`);
}

function showSearchResults(results, label) {
  currentSearchResults = [...results];
  const countLabel = results.length;
  document.getElementById('searchResultsText').innerHTML =
    `${countLabel > 0 ? countLabel : 'No'} result${countLabel !== 1 ? 's' : ''} for <span>${label}</span>`;

  const grid = document.getElementById('searchProducts');
  const noResults = document.getElementById('noResults');
  grid.innerHTML = '';

  if (results.length === 0) {
    noResults.classList.remove('hidden');
    grid.classList.add('hidden');
  } else {
    noResults.classList.add('hidden');
    grid.classList.remove('hidden');
    results.forEach(p => grid.appendChild(createProductCard(p)));
  }

  showPage('search');
}

function applySortFilter() {
  const sort = document.getElementById('sortSelect').value;
  let sorted = [...currentSearchResults];
  if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating);

  const grid = document.getElementById('searchProducts');
  grid.innerHTML = '';
  sorted.forEach(p => grid.appendChild(createProductCard(p)));
}

// ===========================
// PRODUCT DETAIL
// ===========================
function showProduct(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  currentProductId = id;

  document.getElementById('productBreadcrumb').innerHTML =
    `<span onclick="showPage('home')">Home</span> › <span onclick="filterCategory('${product.category}')">${product.category}</span> › ${product.title.slice(0, 50)}...`;

  const discount = savingPercent(product.originalPrice, product.price);

  document.getElementById('productDetail').innerHTML = `
    <div class="detail-gallery">
      <img id="mainProductImg" class="detail-main-img" src="${product.img}" alt="${product.title}" onerror="this.src='https://via.placeholder.com/300?text=No+Image'" />
      <div class="detail-thumbs">
        <img class="thumb active" src="${product.img}" alt="" onclick="changeMainImg(this, '${product.img}')" />
        <img class="thumb" src="${product.img}" alt="" onclick="changeMainImg(this, '${product.img}')" style="filter:hue-rotate(30deg)" />
        <img class="thumb" src="${product.img}" alt="" onclick="changeMainImg(this, '${product.img}')" style="filter:hue-rotate(60deg)" />
      </div>
    </div>

    <div class="detail-info">
      <h1 class="detail-title">${product.title}</h1>
      <p class="detail-brand">Visit the <strong>${product.brand}</strong> Store</p>
      <div class="detail-stars">
        ${renderStars(product.rating)}
        <span class="review-count">${product.reviews.toLocaleString('en-IN')} ratings</span>
      </div>
      <div class="detail-price-block">
        <div class="detail-price"><span class="currency">₹</span>${product.price.toLocaleString('en-IN')}</div>
        <div class="detail-savings">
          M.R.P.: <s>₹${product.originalPrice.toLocaleString('en-IN')}</s>
          &nbsp; Save ₹${(product.originalPrice - product.price).toLocaleString('en-IN')} (${discount}%)
        </div>
        ${product.prime ? `<div class="prime-badge" style="margin-top:8px">✦ prime &nbsp; FREE delivery on orders above ₹499</div>` : ''}
      </div>
      <p class="detail-description">${product.description}</p>
      <ul class="detail-features">
        ${product.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
    </div>

    <div class="detail-buy-box">
      <div class="buy-price">₹${product.price.toLocaleString('en-IN')}</div>
      <div class="buy-delivery">FREE Delivery by Tomorrow</div>
      <div class="buy-stock">In Stock</div>
      <div class="qty-row">
        <label>Qty:</label>
        <select id="detailQty">
          ${[1,2,3,4,5].map(n => `<option value="${n}">${n}</option>`).join('')}
        </select>
      </div>
      <button class="buy-btn" onclick="addToCartFromDetail(${product.id})">Add to Cart</button>
      <button class="buy-now-btn" onclick="buyNowFromDetail(${product.id})">Buy Now</button>
      <p class="secure-note"><i class="fas fa-lock"></i> Secure transaction</p>
    </div>`;

  // Related products
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
  const relContainer = document.getElementById('relatedProducts');
  relContainer.innerHTML = '';
  related.slice(0, 4).forEach(p => relContainer.appendChild(createProductCard(p)));

  showPage('product');
}

function changeMainImg(thumb, src) {
  document.getElementById('mainProductImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  thumb.classList.add('active');
}

function addToCartFromDetail(id) {
  const qty = parseInt(document.getElementById('detailQty').value);
  for (let i = 0; i < qty; i++) addToCart(id, false);
  updateCartCount();
  showToast(`${qty} item(s) added to cart`, 'success');
}

function buyNowFromDetail(id) {
  addToCart(id, false);
  updateCartCount();
  showPage('cart');
}

// ===========================
// CART
// ===========================
function addToCart(productId, showMsg = true) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  saveCart();
  updateCartCount();
  if (showMsg) showToast(`"${product.title.slice(0, 40)}..." added to cart`, 'success');
}

function saveCart() {
  localStorage.setItem('amz_cart', JSON.stringify(cart));
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  const empty = document.getElementById('emptyCart');

  if (cart.length === 0) {
    container.innerHTML = '';
    summary.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  container.innerHTML = '<h2 style="font-size:22px;font-weight:400;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border)">Shopping Cart</h2>';

  let subtotal = 0;
  cart.forEach(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img class="cart-item-img" src="${p.img}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/100?text=No+Image'" onclick="showProduct(${p.id})" style="cursor:pointer"/>
      <div>
        <div class="cart-item-title" onclick="showProduct(${p.id})">${p.title}</div>
        <div class="cart-item-stock">In Stock</div>
        ${p.prime ? '<div class="prime-badge">✦ prime — FREE Delivery</div>' : ''}
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty(${p.id}, -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
          <button class="cart-item-delete" onclick="removeFromCart(${p.id})">Delete</button>
        </div>
      </div>
      <div class="cart-item-price">${formatPrice(lineTotal)}</div>`;
    container.appendChild(div);
  });

  const itemCount = cart.reduce((s, i) => s + i.qty, 0);
  const shipping = subtotal >= 499 ? 0 : 40;
  const total = subtotal + shipping;

  summary.innerHTML = `
    <h3>Order Summary</h3>
    <div class="summary-row"><span>Items (${itemCount}):</span><span>${formatPrice(subtotal)}</span></div>
    <div class="summary-row"><span>Delivery:</span><span>${shipping === 0 ? '<span style="color:var(--success)">FREE</span>' : formatPrice(shipping)}</span></div>
    ${shipping === 0 ? '' : `<div class="summary-row" style="color:var(--amazon-link);font-size:12px"><span>Add ₹${(499 - subtotal)} more for free delivery</span></div>`}
    <div class="summary-row summary-total"><span>Order Total:</span><span>${formatPrice(total)}</span></div>
    <button class="checkout-now-btn" onclick="showPage('checkout')">Proceed to Checkout (${itemCount} item${itemCount > 1 ? 's' : ''})</button>`;
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartCount();
  renderCart();
  showToast('Item removed from cart');
}

// ===========================
// CHECKOUT
// ===========================
function renderCheckout() {
  renderCheckoutSidebar();
  // Reset steps
  goToStepUI(1);
}

function renderCheckoutSidebar() {
  const sidebar = document.getElementById('checkoutSidebar');
  let subtotal = 0;
  let rows = '';
  cart.forEach(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    rows += `<div class="sidebar-item"><span>${p.title.slice(0, 30)}... x${item.qty}</span><span>${formatPrice(lineTotal)}</span></div>`;
  });
  const shipping = subtotal >= 499 ? 0 : 40;
  const total = subtotal + shipping;
  sidebar.innerHTML = `
    <h3>Order Summary (${cart.reduce((s,i)=>s+i.qty,0)} items)</h3>
    ${rows}
    <div class="sidebar-item"><span>Delivery:</span><span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span></div>
    <div class="sidebar-total"><span>Total:</span><span>${formatPrice(total)}</span></div>`;
}

function goToStep(step) {
  if (step === 2 && !validateStep1()) return;
  if (step === 3 && !validateStep2()) return;
  if (step === 3) renderOrderReview();
  goToStepUI(step);
}

function goToStepUI(step) {
  document.querySelectorAll('.checkout-step').forEach((el, i) => {
    el.classList.toggle('active-step', i + 1 === step);
  });
  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`step${i}Indicator`);
    if (el) {
      el.classList.toggle('active', i === step);
      el.classList.toggle('done', i < step);
    }
  }
}

function validateStep1() {
  const fields = ['fullName', 'mobile', 'address1', 'city', 'state', 'pincode'];
  for (const f of fields) {
    const el = document.getElementById(f);
    if (!el || !el.value.trim()) {
      showToast('Please fill all required fields', 'error');
      if (el) { el.style.borderColor = 'red'; el.focus(); }
      return false;
    }
    el.style.borderColor = '';
  }
  const pin = document.getElementById('pincode').value;
  if (!/^\d{6}$/.test(pin)) { showToast('Enter a valid 6-digit PIN code', 'error'); return false; }
  const mob = document.getElementById('mobile').value;
  if (!/^\d{10}$/.test(mob)) { showToast('Enter a valid 10-digit mobile number', 'error'); return false; }
  return true;
}

function validateStep2() {
  const method = document.querySelector('input[name="payment"]:checked').value;
  if (method === 'upi') {
    const upi = document.getElementById('upiId').value.trim();
    if (!upi || !upi.includes('@')) { showToast('Enter a valid UPI ID (e.g. name@upi)', 'error'); return false; }
  }
  if (method === 'card') {
    const cn = document.getElementById('cardNumber').value.replace(/\s/g, '');
    if (cn.length < 12) { showToast('Enter a valid card number', 'error'); return false; }
    if (!document.getElementById('expiry').value.trim()) { showToast('Enter card expiry', 'error'); return false; }
    if (!document.getElementById('cvv').value.trim()) { showToast('Enter CVV', 'error'); return false; }
  }
  return true;
}

function renderOrderReview() {
  const method = document.querySelector('input[name="payment"]:checked').value;
  let rows = '';
  let subtotal = 0;
  cart.forEach(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    rows += `
      <div class="review-item">
        <img src="${p.img}" alt="${p.title}" onerror="this.src='https://via.placeholder.com/70?text=No+Image'" />
        <div class="review-item-info">
          <h4>${p.title}</h4>
          <p>Qty: ${item.qty} &nbsp; | &nbsp; ${p.prime ? '✦ Prime FREE Delivery' : 'Standard Delivery'}</p>
        </div>
        <div class="review-item-price">${formatPrice(lineTotal)}</div>
      </div>`;
  });
  const shipping = subtotal >= 499 ? 0 : 40;
  const total = subtotal + shipping;
  const name = document.getElementById('fullName').value;
  const addr = `${document.getElementById('address1').value}${document.getElementById('address2').value ? ', ' + document.getElementById('address2').value : ''}, ${document.getElementById('city').value}, ${document.getElementById('state').value} - ${document.getElementById('pincode').value}`;
  const methodLabels = { upi: 'UPI', card: 'Credit/Debit Card', netbanking: 'Net Banking', cod: 'Cash on Delivery' };

  document.getElementById('orderReview').innerHTML = `
    <div class="review-address">
      <strong>📦 Deliver to: ${name}</strong><br>
      ${addr}<br>
      📱 ${document.getElementById('mobile').value}
    </div>
    <div class="review-payment">💳 Payment: ${methodLabels[method]}</div>
    ${rows}
    <div class="summary-row summary-total" style="padding:12px 0"><span>Grand Total:</span><span>${formatPrice(total)}</span></div>`;
}

function placeOrder() {
  const orderId = 'AMZ-' + Date.now();
  let subtotal = 0;
  const items = cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    subtotal += p.price * item.qty;
    return { id: p.id, title: p.title, price: p.price, qty: item.qty, img: p.img };
  });
  const shipping = subtotal >= 499 ? 0 : 40;
  const total = subtotal + shipping;
  const order = {
    orderId,
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    items,
    total,
    address: `${document.getElementById('address1').value}, ${document.getElementById('city').value}, ${document.getElementById('state').value} - ${document.getElementById('pincode').value}`,
    payment: document.querySelector('input[name="payment"]:checked').value,
    status: 'Confirmed'
  };
  orders.unshift(order);
  localStorage.setItem('amz_orders', JSON.stringify(orders));
  cart = [];
  saveCart();
  updateCartCount();
  showSuccessPage(order);
}

function showSuccessPage(order) {
  document.getElementById('successOrderId').textContent = `Order ID: ${order.orderId}`;
  let itemRows = order.items.map(i =>
    `<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px">
       <img src="${i.img}" style="width:50px;height:50px;object-fit:contain;border:1px solid var(--border);border-radius:4px;background:#f8f8f8;padding:4px" onerror="this.src='https://via.placeholder.com/50'"/>
       <div><div style="font-weight:500">${i.title.slice(0, 50)}...</div><div style="color:var(--text-muted);font-size:12px">Qty: ${i.qty} | ${formatPrice(i.price * i.qty)}</div></div>
     </div>`).join('');
  document.getElementById('successDetails').innerHTML = `
    ${itemRows}
    <hr style="margin:10px 0"/>
    <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px"><span>Shipping to:</span><span style="text-align:right;max-width:200px">${order.address}</span></div>
    <div style="display:flex;justify-content:space-between;font-weight:700;font-size:16px"><span>Total Paid:</span><span>${formatPrice(order.total)}</span></div>`;
  showPage('success');
}

// ===========================
// ORDERS PAGE
// ===========================
function renderOrders() {
  const container = document.getElementById('ordersList');
  const empty = document.getElementById('noOrders');
  if (orders.length === 0) {
    container.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');
  container.innerHTML = '';
  orders.forEach(order => {
    const card = document.createElement('div');
    card.className = 'order-card';
    let productsHtml = order.items.map(item => `
      <div class="order-product-row">
        <img src="${item.img}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/70'"/>
        <div class="order-product-info">
          <h4>${item.title}</h4>
          <p>Qty: ${item.qty} &nbsp;|&nbsp; ${formatPrice(item.price * item.qty)}</p>
        </div>
      </div>`).join('');
    card.innerHTML = `
      <div class="order-card-header">
        <div><span class="label">ORDER PLACED</span><span class="value">${order.date}</span></div>
        <div><span class="label">TOTAL</span><span class="value">${formatPrice(order.total)}</span></div>
        <div><span class="label">SHIP TO</span><span class="value">${order.address.split(',')[0]}</span></div>
        <div><span class="label">ORDER #</span><span class="value" style="font-size:11px">${order.orderId}</span></div>
      </div>
      <div class="order-card-body">
        <div class="order-status"><i class="fas fa-check-circle"></i> ${order.status} — Arriving in 3-5 days</div>
        ${productsHtml}
      </div>`;
    container.appendChild(card);
  });
}

// ===========================
// PAYMENT METHOD TOGGLE
// ===========================
function initPaymentToggle() {
  document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', () => {
      document.getElementById('upiDetail').classList.toggle('hidden', radio.value !== 'upi');
      document.getElementById('cardDetail').classList.toggle('hidden', radio.value !== 'card');
    });
  });
}

// ===========================
// TOAST
// ===========================
function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast' + (type ? ' ' + type : '') + ' show';
  setTimeout(() => toast.classList.remove('show'), 3000);
}
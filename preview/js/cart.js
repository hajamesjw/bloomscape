// ============================================
// BLOOMSCAPE CART SYSTEM
// ============================================

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('bloomscape_cart')) || [];

// ============================================
// CART OPERATIONS
// ============================================

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      handle: product.handle,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }

  saveCart();
  updateCartUI();
  openCart();
  showToast(`${product.title} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      updateCartUI();
    }
  }
}

function setQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      saveCart();
      updateCartUI();
    }
  }
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('bloomscape_cart', JSON.stringify(cart));
}

// ============================================
// CART CALCULATIONS
// ============================================

function getCartTotal() {
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function getShippingThreshold() {
  return 75;
}

function getRemainingForFreeShipping() {
  const total = getCartTotal();
  const threshold = getShippingThreshold();
  return Math.max(0, threshold - total);
}

// ============================================
// CART UI UPDATES
// ============================================

function updateCartUI() {
  // Update cart count in header
  const cartCountElements = document.querySelectorAll('#cart-count, .cart-count');
  cartCountElements.forEach(el => {
    el.textContent = getCartCount();
  });

  // Update cart drawer if it exists
  const cartContent = document.getElementById('cart-items');
  const cartEmpty = document.getElementById('cart-empty');
  const cartFooter = document.getElementById('cart-footer');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const shippingMessage = document.getElementById('shipping-message');
  const shippingProgress = document.getElementById('shipping-progress');

  if (!cartContent) return;

  const count = getCartCount();
  const total = getCartTotal();

  if (count === 0) {
    if (cartEmpty) cartEmpty.style.display = 'block';
    cartContent.innerHTML = '';
    if (cartFooter) cartFooter.style.display = 'none';
  } else {
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';
    if (cartSubtotal) cartSubtotal.textContent = formatPrice(total);

    // Shipping progress
    if (shippingMessage && shippingProgress) {
      const remaining = getRemainingForFreeShipping();
      const progress = Math.min(100, (total / getShippingThreshold()) * 100);
      shippingProgress.style.width = `${progress}%`;

      if (remaining > 0) {
        shippingMessage.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for free shipping!`;
      } else {
        shippingMessage.innerHTML = `<strong>You've unlocked free shipping!</strong>`;
      }
    }

    // Render cart items
    cartContent.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item__image">
          <a href="product.html?id=${item.id}">
            <img src="${item.image}" alt="${item.title}">
          </a>
        </div>
        <div class="cart-item__details">
          <div class="cart-item__title">
            <a href="product.html?id=${item.id}">${item.title}</a>
          </div>
          <div class="cart-item__price">${formatPrice(item.price)}</div>
          <div class="cart-item__actions">
            <div class="cart-item__quantity">
              <button class="cart-item__qty-btn" onclick="updateQuantity(${item.id}, -1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>
              </button>
              <span class="cart-item__qty-value">${item.quantity}</span>
              <button class="cart-item__qty-btn" onclick="updateQuantity(${item.id}, 1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
              </button>
            </div>
            <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Update cart page if it exists
  updateCartPage();
}

function updateCartPage() {
  const cartTableBody = document.getElementById('cart-table-body');
  const cartPageEmpty = document.getElementById('cart-page-empty');
  const cartPageContent = document.getElementById('cart-page-content');
  const cartPageSubtotal = document.getElementById('cart-page-subtotal');
  const cartPageTotal = document.getElementById('cart-page-total');
  const cartPageShipping = document.getElementById('cart-page-shipping');

  if (!cartTableBody) return;

  const count = getCartCount();
  const total = getCartTotal();

  if (count === 0) {
    if (cartPageEmpty) cartPageEmpty.style.display = 'block';
    if (cartPageContent) cartPageContent.style.display = 'none';
  } else {
    if (cartPageEmpty) cartPageEmpty.style.display = 'none';
    if (cartPageContent) cartPageContent.style.display = 'grid';
    if (cartPageSubtotal) cartPageSubtotal.textContent = formatPrice(total);
    if (cartPageTotal) cartPageTotal.textContent = formatPrice(total);

    // Shipping message
    if (cartPageShipping) {
      const remaining = getRemainingForFreeShipping();
      if (remaining > 0) {
        cartPageShipping.innerHTML = `Add <strong>${formatPrice(remaining)}</strong> more for free shipping!`;
      } else {
        cartPageShipping.innerHTML = `<strong>You've unlocked free shipping!</strong>`;
      }
    }

    // Render cart table rows
    cartTableBody.innerHTML = cart.map(item => `
      <tr>
        <td>
          <div class="cart-table__product">
            <div class="cart-table__image">
              <a href="product.html?id=${item.id}">
                <img src="${item.image}" alt="${item.title}">
              </a>
            </div>
            <div>
              <div class="cart-table__title">
                <a href="product.html?id=${item.id}">${item.title}</a>
              </div>
              <button class="cart-table__remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
          </div>
        </td>
        <td>${formatPrice(item.price)}</td>
        <td>
          <div class="quantity-selector">
            <button class="quantity-selector__btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span class="quantity-selector__value">${item.quantity}</span>
            <button class="quantity-selector__btn" onclick="updateQuantity(${item.id}, 1)">+</button>
          </div>
        </td>
        <td><strong>${formatPrice(item.price * item.quantity)}</strong></td>
      </tr>
    `).join('');
  }
}

// ============================================
// DRAWER/MENU FUNCTIONS
// ============================================

function openCart() {
  const cartDrawer = document.getElementById('cart-drawer');
  if (cartDrawer) {
    cartDrawer.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }
}

function closeCart() {
  const cartDrawer = document.getElementById('cart-drawer');
  if (cartDrawer) {
    cartDrawer.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }
}

function openMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }
}

function closeMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }
}

// ============================================
// POPUP FUNCTIONS
// ============================================

function openPopup() {
  const popup = document.getElementById('newsletter-popup');
  if (popup) {
    popup.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }
}

function closePopup() {
  const popup = document.getElementById('newsletter-popup');
  if (popup) {
    popup.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    localStorage.setItem('popup_closed', 'true');
  }
}

function submitPopup(e) {
  e.preventDefault();
  closePopup();
  showToast('Thanks! Your 10% discount code: WELCOME10');
}

// ============================================
// NEWSLETTER
// ============================================

function submitNewsletter(e) {
  e.preventDefault();
  const success = document.getElementById('newsletter-success');
  if (success) {
    success.classList.add('show');
  }
  e.target.reset();
  showToast('Thanks for subscribing!');
}

// ============================================
// TOAST NOTIFICATION
// ============================================

function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }
}

// ============================================
// EVENT LISTENERS SETUP
// ============================================

function initializeCart() {
  // Cart toggle
  const cartToggle = document.getElementById('cart-toggle');
  if (cartToggle) {
    cartToggle.addEventListener('click', openCart);
  }

  // Cart close buttons
  const cartClose = document.getElementById('cart-close');
  if (cartClose) {
    cartClose.addEventListener('click', closeCart);
  }

  const cartCloseBtn = document.getElementById('cart-close-btn');
  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', closeCart);
  }

  // Mobile menu
  const menuToggle = document.getElementById('menu-toggle');
  if (menuToggle) {
    menuToggle.addEventListener('click', openMenu);
  }

  const mobileMenuClose = document.getElementById('mobile-menu-close');
  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMenu);
  }

  const mobileMenuCloseBtn = document.getElementById('mobile-menu-close-btn');
  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener('click', closeMenu);
  }

  // Close on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeMenu();
      closePopup();
    }
  });

  // Update cart UI on load
  updateCartUI();
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeCart);

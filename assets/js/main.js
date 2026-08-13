// Global Mock Database (Instantly available to other scripts)
window.productsDB = [
  { id: 1, name: 'Organic Strawberries', category: 'fruits', price: 5.99, subPrice: 4.99, weight: '500g', rating: 4.8, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Best Seller' },
  { id: 2, name: 'Cavendish Bananas', category: 'fruits', price: 2.49, subPrice: 1.99, weight: '1kg', rating: 4.6, image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&auto=format&fit=crop&q=80', isOrganic: false, badge: 'Popular' },
  { id: 3, name: 'Gala Apples', category: 'fruits', price: 3.99, subPrice: 3.29, weight: '1kg', rating: 4.7, image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Organic' },
  { id: 4, name: 'Navel Oranges', category: 'fruits', price: 4.49, subPrice: 3.79, weight: '1.5kg', rating: 4.5, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?w=600&auto=format&fit=crop&q=80', isOrganic: false, badge: '' },
  { id: 5, name: 'Fresh Organic Carrots', category: 'vegetables', price: 2.99, subPrice: 2.49, weight: '1kg', rating: 4.9, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Fresh Crop' },
  { id: 6, name: 'Crown Broccoli', category: 'vegetables', price: 3.49, subPrice: 2.89, weight: '500g', rating: 4.5, image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: '' },
  { id: 7, name: 'Baby Spinach Leaves', category: 'vegetables', price: 2.29, subPrice: 1.89, weight: '200g', rating: 4.8, image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: '' },
  { id: 8, name: 'Vine Ripened Tomatoes', category: 'vegetables', price: 4.29, subPrice: 3.59, weight: '750g', rating: 4.7, image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Popular' },
  { id: 9, name: 'Organic Full Cream Milk', category: 'dairy', price: 3.29, subPrice: 2.79, weight: '1L', rating: 4.9, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Daily Fresh' },
  { id: 10, name: 'Free Range Large Eggs', category: 'dairy', price: 5.49, subPrice: 4.59, weight: '12-Pack', rating: 4.8, image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=600&auto=format&fit=crop&q=80', isOrganic: false, badge: 'Best Seller' },
  { id: 12, name: 'Artisan Sourdough Loaf', category: 'bakery', price: 4.99, subPrice: 3.99, weight: '600g', rating: 4.8, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80', isOrganic: false, badge: 'Fresh Baked' },
  { id: 13, name: 'Butter Croissants', category: 'bakery', price: 3.99, subPrice: 3.19, weight: '4-Pack', rating: 4.6, image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80', isOrganic: false, badge: '' },
  { id: 14, name: 'Organic Rolled Oats', category: 'pantry', price: 4.19, subPrice: 3.49, weight: '1kg', rating: 4.7, image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Organic' },
  { id: 15, name: 'Raw Wildflower Honey', category: 'pantry', price: 8.99, subPrice: 7.49, weight: '500g', rating: 4.9, image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Pure' },
  { id: 16, name: 'Cold Pressed Olive Oil', category: 'pantry', price: 14.99, subPrice: 12.49, weight: '750ml', rating: 4.8, image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=80', isOrganic: true, badge: 'Imported' }
];

// Cart & Wishlist LocalStorage Init
window.getCart = () => JSON.parse(localStorage.getItem('cart')) || [];
window.setCart = (cart) => {
  localStorage.setItem('cart', JSON.stringify(cart));
  if (window.updateCartCountGlobal) window.updateCartCountGlobal();
  if (window.renderCartPage) window.renderCartPage();
  if (window.renderCheckoutSummary) window.renderCheckoutSummary();
};

window.getWishlist = () => JSON.parse(localStorage.getItem('wishlist')) || [];
window.setWishlist = (wishlist) => {
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  if (window.updateWishlistCountGlobal) window.updateWishlistCountGlobal();
  if (window.renderWishlistPage) window.renderWishlistPage();
};

// Global Item Operations
window.addToCart = (productId, isSubscription = false, qty = 1) => {
  const product = window.productsDB.find(p => p.id === productId);
  if (!product) return;
  
  let cart = window.getCart();
  const existing = cart.find(item => item.id === productId && item.isSubscription === isSubscription);
  
  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: isSubscription ? product.subPrice : product.price,
      weight: product.weight,
      image: product.image,
      isSubscription: isSubscription,
      quantity: qty
    });
  }
  window.setCart(cart);
  window.showToast(`${product.name} added to cart!`);
};

window.toggleWishlist = (productId) => {
  let wishlist = window.getWishlist();
  const index = wishlist.indexOf(productId);
  const product = window.productsDB.find(p => p.id === productId);
  if (!product) return;
  
  if (index > -1) {
    wishlist.splice(index, 1);
    window.showToast(`${product.name} removed from wishlist`);
  } else {
    wishlist.push(productId);
    window.showToast(`${product.name} added to wishlist!`);
  }
  window.setWishlist(wishlist);
  
  // Toggle active state on buttons if present
  document.querySelectorAll(`.wishlist-btn-${productId}`).forEach(btn => {
    btn.classList.toggle('active');
  });
};

// Utility toast system for UI events
window.showToast = (message) => {
  let container = document.querySelector('#toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.position = 'fixed';
    container.style.bottom = '20px';
    container.style.right = '20px';
    container.style.zIndex = '9999';
    document.body.appendChild(container);
  }
  
  const toast = document.createElement('div');
  toast.className = 'glass-card animate-fade-up';
  toast.style.padding = '1rem 1.5rem';
  toast.style.marginBottom = '10px';
  toast.style.backgroundColor = 'var(--surface)';
  toast.style.color = 'var(--text-primary)';
  toast.style.border = '1px solid var(--primary)';
  toast.style.borderRadius = 'var(--border-radius-sm)';
  toast.style.display = 'flex';
  toast.style.alignItems = 'center';
  toast.style.gap = '0.5rem';
  toast.style.boxShadow = 'var(--shadow-md)';
  
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="var(--primary)" stroke-width="2">
      <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <span class="font-ui" style="font-size: 0.9rem; font-weight:600;">${message}</span>
  `;
  
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
};

// DOM Interactivity Layer
document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Class Toggle
  const header = document.querySelector('.navbar-custom');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // Mobile Hamburger Toggle Closure on Click-Outside
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggler = document.querySelector('.navbar-toggler-custom');
    if (navbarCollapse && navbarToggler) {
      document.addEventListener('click', (event) => {
        const isClickInside = header.contains(event.target);
        if (!isClickInside && navbarCollapse.classList.contains('show')) {
          navbarToggler.click();
        }
      });
    }
  }

  // Sync Header Counts
  window.updateCartCountGlobal = () => {
    const badge = document.querySelector('#cart-count');
    if (badge) {
      const cart = window.getCart();
      const count = cart.reduce((sum, item) => sum + item.quantity, 0);
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  };

  window.updateWishlistCountGlobal = () => {
    const badge = document.querySelector('#wishlist-count');
    if (badge) {
      const wishlist = window.getWishlist();
      badge.textContent = wishlist.length;
      badge.style.display = wishlist.length > 0 ? 'flex' : 'none';
    }
  };

  // Savings Calculator Logic
  const calcBtn = document.querySelector('#calculate-savings-btn');
  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      const familySize = parseFloat(document.querySelector('#calc-family-size').value) || 2;
      const originalSpend = familySize * 45; // average spend base
      const subscriptionCost = familySize * 36; // 20% discount
      const savings = originalSpend - subscriptionCost;
      
      const resOriginal = document.querySelector('#calc-res-original');
      const resSub = document.querySelector('#calc-res-sub');
      const resSavings = document.querySelector('#calc-res-savings');
      
      if (resOriginal && resSub && resSavings) {
        resOriginal.textContent = `$${originalSpend.toFixed(2)}`;
        resSub.textContent = `$${subscriptionCost.toFixed(2)}`;
        resSavings.textContent = `$${savings.toFixed(2)}`;
      }
    });
  }

  // Run initial state checks
  window.updateCartCountGlobal();
  window.updateWishlistCountGlobal();
  
  // Hide loading spinner if exists
  const loader = document.querySelector('.page-loader');
  if (loader) {
    loader.classList.add('loaded');
  }

  // Back to Top Button Injection
  const backToTopBtn = document.createElement('button');
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  backToTopBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
    </svg>
  `;
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});

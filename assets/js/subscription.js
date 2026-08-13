// Subscription Box Customizer Controller
document.addEventListener('DOMContentLoaded', () => {
  // Wizard variables
  let currentStep = 1;
  const totalSteps = 7;
  const config = {
    householdSize: 'couple', // 'single', 'couple', 'family', 'large'
    boxType: 'essential',    // 'essential', 'organic', 'fruitveg', 'custom'
    maxItems: 12,
    selectedItems: {},       // id: quantity
    deliveryDay: 'Wednesday',
    frequency: 'weekly'      // 'weekly', 'biweekly'
  };

  // DOM elements
  const steps = document.querySelectorAll('.customize-step-card');
  const nodes = document.querySelectorAll('.customize-step-node');
  const progressLine = document.querySelector('.customize-step-progress');
  const prevBtn = document.querySelector('#customize-prev-btn');
  const nextBtn = document.querySelector('#customize-next-btn');

  // Load wizard logic if elements exist
  if (steps.length === 0) return;

  function updateWizard() {
    // Show/hide cards
    steps.forEach((step, index) => {
      if (index + 1 === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update nodes
    nodes.forEach((node, index) => {
      const stepNum = index + 1;
      node.classList.remove('active', 'completed');
      if (stepNum === currentStep) {
        node.classList.add('active');
      } else if (stepNum < currentStep) {
        node.classList.add('completed');
      }
    });

    // Update progress bar line width
    const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
    if (progressLine) progressLine.style.width = `${percentage}%`;

    // Toggle navigation buttons visibility
    if (prevBtn) prevBtn.style.visibility = currentStep === 1 ? 'hidden' : 'visible';
    if (nextBtn) {
      if (currentStep === totalSteps) {
        nextBtn.textContent = 'Confirm & Checkout';
      } else {
        nextBtn.textContent = 'Next Step';
      }
    }

    // Refresh dynamic content per step
    renderStepContent();
  }

  function renderStepContent() {
    switch (currentStep) {
      case 1:
        // Household size selection
        document.querySelectorAll('.household-card').forEach(card => {
          card.classList.toggle('active', card.dataset.size === config.householdSize);
        });
        break;
      case 2:
        // Box type selection
        document.querySelectorAll('.boxtype-card').forEach(card => {
          card.classList.toggle('active', card.dataset.type === config.boxType);
        });
        break;
      case 3:
        // Product Selection Grid
        renderProductsSelector();
        break;
      case 4:
        // Adjust Quantities
        renderQuantitiesStep();
        break;
      case 5:
        // Delivery Schedule options
        document.querySelectorAll('.day-card').forEach(card => {
          card.classList.toggle('active', card.dataset.day === config.deliveryDay);
        });
        document.querySelectorAll('.frequency-card').forEach(card => {
          card.classList.toggle('active', card.dataset.freq === config.frequency);
        });
        break;
      case 6:
        // Review Box Subscription
        renderSubscriptionReview();
        break;
      case 7:
        // Handover to checkout
        saveCustomSubscriptionToCart();
        break;
    }
    updateStickySummary();
  }

  // Step 1: Household size click handlers
  document.querySelectorAll('.household-card').forEach(card => {
    card.addEventListener('click', () => {
      config.householdSize = card.dataset.size;
      // adjust item limit based on household size
      if (config.householdSize === 'single') config.maxItems = 8;
      else if (config.householdSize === 'couple') config.maxItems = 12;
      else if (config.householdSize === 'family') config.maxItems = 18;
      else if (config.householdSize === 'large') config.maxItems = 24;
      renderStepContent();
    });
  });

  // Step 2: Box type click handlers
  document.querySelectorAll('.boxtype-card').forEach(card => {
    card.addEventListener('click', () => {
      config.boxType = card.dataset.type;
      renderStepContent();
    });
  });

  // Step 3: Product picker rendering
  function renderProductsSelector() {
    const grid = document.querySelector('#custom-products-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const products = window.productsDB || [];

    // Count selected items total
    const totalSelected = Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0);
    const limitBar = document.querySelector('#picker-progress-bar');
    const limitText = document.querySelector('#picker-progress-text');
    
    if (limitBar && limitText) {
      const pct = Math.min((totalSelected / config.maxItems) * 100, 100);
      limitBar.style.width = `${pct}%`;
      limitText.textContent = `${totalSelected} of ${config.maxItems} Items Selected`;
      if (totalSelected >= config.maxItems) {
        limitBar.classList.add('bg-success');
      } else {
        limitBar.classList.remove('bg-success');
      }
    }

    products.forEach(p => {
      const isSelected = config.selectedItems[p.id] > 0;
      const count = config.selectedItems[p.id] || 0;
      
      const col = document.createElement('div');
      col.className = 'col-6 col-md-4 col-lg-3 mb-4';
      col.innerHTML = `
        <div class="product-card ${isSelected ? 'border-primary' : ''}">
          <div class="product-image-container">
            <img src="${p.image}" class="product-image" alt="${p.name}">
          </div>
          <span class="product-category">${p.category}</span>
          <h4 class="product-title">${p.name}</h4>
          <div class="product-meta">
            <span class="product-weight">${p.weight}</span>
            <span class="product-rating">★ ${p.rating}</span>
          </div>
          <div class="product-card-footer mt-3">
            ${count > 0 ? `
              <div class="d-flex align-items-center justify-content-between w-100 bg-light p-1 rounded">
                <button class="btn btn-sm btn-outline-success border-0 px-2 py-1 qty-dec-btn" data-id="${p.id}">-</button>
                <span class="font-ui fw-bold px-2">${count}</span>
                <button class="btn btn-sm btn-outline-success border-0 px-2 py-1 qty-inc-btn" data-id="${p.id}">+</button>
              </div>
            ` : `
              <button class="product-card-btn add-picker-btn" data-id="${p.id}">Add to Box</button>
            `}
          </div>
        </div>
      `;
      grid.appendChild(col);
    });

    // Attach click events
    grid.querySelectorAll('.qty-dec-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        if (config.selectedItems[id] > 0) {
          config.selectedItems[id]--;
          if (config.selectedItems[id] === 0) delete config.selectedItems[id];
        }
        renderStepContent();
      });
    });

    grid.querySelectorAll('.qty-inc-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        const totalSelected = Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0);
        if (totalSelected < config.maxItems) {
          config.selectedItems[id] = (config.selectedItems[id] || 0) + 1;
        } else {
          alert('You have reached the item limit for your household size!');
        }
        renderStepContent();
      });
    });

    grid.querySelectorAll('.add-picker-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        const totalSelected = Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0);
        if (totalSelected < config.maxItems) {
          config.selectedItems[id] = 1;
        } else {
          alert('You have reached the item limit for your household size!');
        }
        renderStepContent();
      });
    });
  }

  // Step 4: Quantities table rendering
  function renderQuantitiesStep() {
    const listContainer = document.querySelector('#quantities-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    const selectedIds = Object.keys(config.selectedItems);

    if (selectedIds.length === 0) {
      listContainer.innerHTML = `
        <div class="text-center py-5">
          <p class="mb-3">Your box is currently empty.</p>
          <button class="btn btn-primary-custom" onclick="document.querySelector('#customize-prev-btn').click()">Select Products First</button>
        </div>
      `;
      return;
    }

    selectedIds.forEach(idStr => {
      const id = parseInt(idStr);
      const product = window.productsDB.find(p => p.id === id);
      if (!product) return;

      const qty = config.selectedItems[id];
      const row = document.createElement('div');
      row.className = 'd-flex align-items-center justify-content-between p-3 mb-3 border rounded bg-white';
      row.innerHTML = `
        <div class="d-flex align-items-center gap-3">
          <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: var(--border-radius-sm);">
          <div>
            <h5 class="mb-0 font-ui">${product.name}</h5>
            <span class="text-muted" style="font-size: 0.85rem;">${product.weight} • $${product.subPrice.toFixed(2)}/each</span>
          </div>
        </div>
        <div class="d-flex align-items-center gap-3">
          <div class="d-flex align-items-center border rounded bg-light">
            <button class="btn btn-sm btn-outline-success border-0 px-3 py-1 q-dec" data-id="${product.id}">-</button>
            <span class="font-ui fw-bold px-3">${qty}</span>
            <button class="btn btn-sm btn-outline-success border-0 px-3 py-1 q-inc" data-id="${product.id}">+</button>
          </div>
          <span class="font-ui fw-bold price" style="min-width: 70px; text-align: right;">$${(product.subPrice * qty).toFixed(2)}</span>
        </div>
      `;
      listContainer.appendChild(row);
    });

    listContainer.querySelectorAll('.q-dec').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        if (config.selectedItems[id] > 1) {
          config.selectedItems[id]--;
        } else {
          delete config.selectedItems[id];
        }
        renderStepContent();
      });
    });

    listContainer.querySelectorAll('.q-inc').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.dataset.id);
        const totalSelected = Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0);
        if (totalSelected < config.maxItems) {
          config.selectedItems[id]++;
        } else {
          alert('You have reached the item limit for your household size!');
        }
        renderStepContent();
      });
    });
  }

  // Step 5 Delivery preference triggers
  document.querySelectorAll('.day-card').forEach(card => {
    card.addEventListener('click', () => {
      config.deliveryDay = card.dataset.day;
      renderStepContent();
    });
  });

  document.querySelectorAll('.frequency-card').forEach(card => {
    card.addEventListener('click', () => {
      config.frequency = card.dataset.freq;
      renderStepContent();
    });
  });

  // Step 6: Review subscription details
  function renderSubscriptionReview() {
    const reviewBody = document.querySelector('#subscription-review-details');
    if (!reviewBody) return;

    let itemsHTML = '';
    let totalItems = 0;
    let itemsPriceTotal = 0;

    Object.keys(config.selectedItems).forEach(idStr => {
      const id = parseInt(idStr);
      const product = window.productsDB.find(p => p.id === id);
      if (!product) return;

      const qty = config.selectedItems[id];
      totalItems += qty;
      const price = product.subPrice * qty;
      itemsPriceTotal += price;

      itemsHTML += `
        <li class="list-group-item d-flex justify-content-between align-items-center bg-transparent border-0 px-0">
          <div>
            <span class="badge bg-success rounded-pill me-2">${qty}x</span>
            <span>${product.name}</span>
          </div>
          <span class="font-ui fw-bold">$${price.toFixed(2)}</span>
        </li>
      `;
    });

    const deliveryCost = 0.00;
    const finalTotal = itemsPriceTotal + deliveryCost;

    reviewBody.innerHTML = `
      <div class="row">
        <div class="col-md-7 mb-4">
          <div class="card p-4">
            <h4 class="mb-3 border-bottom pb-2">Custom Box Configuration</h4>
            <div class="row mb-3">
              <div class="col-sm-6">
                <strong>Household Size:</strong>
                <p class="text-capitalize">${config.householdSize} (${config.maxItems} items limit)</p>
              </div>
              <div class="col-sm-6">
                <strong>Box Theme:</strong>
                <p class="text-capitalize">${config.boxType}</p>
              </div>
              <div class="col-sm-6">
                <strong>Delivery Day:</strong>
                <p>Every ${config.deliveryDay}</p>
              </div>
              <div class="col-sm-6">
                <strong>Frequency:</strong>
                <p class="text-capitalize">${config.frequency}</p>
              </div>
            </div>
            
            <h4 class="mb-3 border-bottom pb-2">Selected Produce (${totalItems} items)</h4>
            <ul class="list-group list-group-flush bg-transparent">
              ${itemsHTML || '<li class="list-group-item bg-transparent text-muted">No items selected</li>'}
            </ul>
          </div>
        </div>
        
        <div class="col-md-5">
          <div class="card p-4 bg-light border-primary">
            <h4 class="mb-4">Subscription Total</h4>
            <div class="d-flex justify-content-between mb-2">
              <span>Weekly Produce Cost</span>
              <span class="font-ui fw-bold">$${itemsPriceTotal.toFixed(2)}</span>
            </div>
            <div class="d-flex justify-content-between mb-2">
              <span>Eco-Friendly Delivery</span>
              <span class="text-success font-ui fw-bold">FREE</span>
            </div>
            <hr>
            <div class="d-flex justify-content-between align-items-center mb-4">
              <span class="h5 mb-0">Total / Delivery</span>
              <span class="h3 mb-0 price">$${finalTotal.toFixed(2)}</span>
            </div>
            <div class="alert alert-success d-flex align-items-center gap-2 mb-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span style="font-size: 0.85rem;">You are saving <strong>20%</strong> with subscription pricing!</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Update Sticky Summary Widget (if present in customizer layout)
  function updateStickySummary() {
    const summaryCard = document.querySelector('#sticky-box-summary');
    if (!summaryCard) return;

    let itemsPriceTotal = 0;
    let totalItems = 0;

    Object.keys(config.selectedItems).forEach(idStr => {
      const id = parseInt(idStr);
      const product = window.productsDB.find(p => p.id === id);
      if (product) {
        const qty = config.selectedItems[id];
        itemsPriceTotal += product.subPrice * qty;
        totalItems += qty;
      }
    });

    summaryCard.innerHTML = `
      <h4 class="mb-4">Weekly Summary</h4>
      <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
        <span class="text-muted">Household</span>
        <span class="fw-bold text-capitalize">${config.householdSize}</span>
      </div>
      <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
        <span class="text-muted">Items Limit</span>
        <span class="fw-bold">${totalItems} / ${config.maxItems}</span>
      </div>
      <div class="d-flex justify-content-between mb-3 border-bottom pb-2">
        <span class="text-muted">Delivery Day</span>
        <span class="fw-bold">Every ${config.deliveryDay}</span>
      </div>
      <div class="d-flex justify-content-between mb-4">
        <span class="text-muted">Cost</span>
        <span class="price h4 mb-0">$${itemsPriceTotal.toFixed(2)}</span>
      </div>
      <div class="text-center" style="font-size: 0.8rem; color: var(--highlight);">
        📦 Subscriptions skip/pause anytime
      </div>
    `;
  }

  // Save the custom box details and push to checkout
  function saveCustomSubscriptionToCart() {
    let cart = window.getCart();
    
    // Calculate total price of chosen items
    let totalPrice = 0;
    Object.keys(config.selectedItems).forEach(idStr => {
      const id = parseInt(idStr);
      const product = window.productsDB.find(p => p.id === id);
      if (product) {
        totalPrice += product.subPrice * config.selectedItems[id];
      }
    });

    // Create a special customizable box item in cart
    const customBoxCartItem = {
      id: 999, // special ID for customizable box
      name: `Custom ${config.householdSize.toUpperCase()} Box (${config.boxType} theme)`,
      price: totalPrice > 0 ? totalPrice : 39.99, // fallback if empty
      weight: `${Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0)} Items`,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
      isSubscription: true,
      quantity: 1,
      deliveryDay: config.deliveryDay,
      frequency: config.frequency,
      selectedItems: config.selectedItems
    };

    // Remove any previous custom box from cart
    cart = cart.filter(item => item.id !== 999);
    cart.push(customBoxCartItem);
    
    window.setCart(cart);
    window.location.href = 'checkout.html';
  }

  // Navigation Button Handlers
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentStep > 1) {
        currentStep--;
        updateWizard();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentStep < totalSteps) {
        // Validation before moving steps
        if (currentStep === 3) {
          const totalSelected = Object.values(config.selectedItems).reduce((sum, qty) => sum + qty, 0);
          if (totalSelected === 0) {
            alert('Please select at least 1 item to proceed.');
            return;
          }
        }
        currentStep++;
        updateWizard();
      }
    });
  }

  // Initialization
  updateWizard();
});

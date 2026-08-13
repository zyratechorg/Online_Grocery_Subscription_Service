// Customer Dashboard Controller (Subscription, Quantities & Invoices)
document.addEventListener('DOMContentLoaded', () => {
  
  // --- SUBSCRIPTION STATE UTILITIES ---
  const getSubscriptionState = () => {
    const defaults = {
      status: 'Active', // 'Active', 'Paused', 'Cancelled'
      frequency: 'Weekly',
      nextDelivery: 'Wednesday, August 19, 2026',
      skipNext: false,
      address: '128 Fresh Meadows Lane, Greenfield, GF 84021',
      paymentMethod: 'Visa ending in 4242'
    };
    const saved = localStorage.getItem('subscription_state');
    return saved ? JSON.parse(saved) : defaults;
  };

  const saveSubscriptionState = (state) => {
    localStorage.setItem('subscription_state', JSON.stringify(state));
    renderDashboardUI();
  };

  // --- BOX ITEMS STATE UTILITIES ---
  const defaultBoxItems = [
    { id: 1, name: 'Organic Strawberries', price: 4.99, weight: '500g', quantity: 2, image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&auto=format&fit=crop&q=80' },
    { id: 5, name: 'Fresh Organic Carrots', price: 2.49, weight: '1kg', quantity: 3, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&auto=format&fit=crop&q=80' },
    { id: 9, name: 'Organic Full Cream Milk', price: 2.79, weight: '1L', quantity: 1, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&auto=format&fit=crop&q=80' }
  ];

  const getBoxItems = () => {
    const saved = localStorage.getItem('active_box_items');
    return saved ? JSON.parse(saved) : defaultBoxItems;
  };

  const saveBoxItems = (items) => {
    localStorage.setItem('active_box_items', JSON.stringify(items));
    renderBoxEditor();
  };

  // --- RENDER PORTAL UI ---
  function renderDashboardUI() {
    const state = getSubscriptionState();
    
    // Status text & badges
    const statusBadges = document.querySelectorAll('.sub-status-badge');
    statusBadges.forEach(badge => {
      badge.textContent = state.status;
      badge.className = 'badge sub-status-badge';
      if (state.status === 'Active') badge.classList.add('bg-success');
      else if (state.status === 'Paused') badge.classList.add('bg-warning', 'text-dark');
      else badge.classList.add('bg-danger');
    });

    // Pause/Resume button triggers
    const togglePauseBtn = document.querySelector('#toggle-pause-btn');
    if (togglePauseBtn) {
      togglePauseBtn.textContent = state.status === 'Active' ? 'Pause Subscription' : 'Resume Subscription';
      togglePauseBtn.className = state.status === 'Active' ? 'btn btn-outline-warning btn-sm' : 'btn btn-success btn-sm';
    }

    // Skip next delivery checkbox/btn
    const skipToggleBtn = document.querySelector('#skip-next-btn');
    if (skipToggleBtn) {
      skipToggleBtn.textContent = state.skipNext ? 'Resume Next Delivery' : 'Skip Next Delivery';
      skipToggleBtn.className = state.skipNext ? 'btn btn-warning btn-sm' : 'btn btn-outline-secondary btn-sm';
      
      const skipAlert = document.querySelector('#skip-delivery-alert');
      if (skipAlert) {
        skipAlert.style.display = state.skipNext ? 'block' : 'none';
      }
    }

    // Details sync
    const nextDeliveryEl = document.querySelector('#sub-next-delivery');
    if (nextDeliveryEl) {
      nextDeliveryEl.textContent = state.skipNext ? 'Skipped (Resumes August 26, 2026)' : state.nextDelivery;
    }

    const freqEl = document.querySelector('#sub-frequency');
    if (freqEl) freqEl.textContent = state.frequency;

    const addressEl = document.querySelector('#sub-address-input');
    if (addressEl) addressEl.value = state.address;

    const paymentEl = document.querySelector('#sub-payment-input');
    if (paymentEl) paymentEl.value = state.paymentMethod;
  }

  // --- RENDER DYNAMIC BOX CONTENT EDITOR ---
  function renderBoxEditor() {
    const tbody = document.querySelector('#box-editor-tbody');
    if (!tbody) return;

    const items = getBoxItems();
    tbody.innerHTML = '';
    
    let totalPrice = 0;
    let totalItems = 0;

    items.forEach(item => {
      const itemSubtotal = item.price * item.quantity;
      totalPrice += itemSubtotal;
      totalItems += item.quantity;

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
            <div>
              <h5 class="font-ui h6 mb-0">${item.name}</h5>
              <span class="text-secondary small">Subscription product</span>
            </div>
          </div>
        </td>
        <td class="small text-secondary">${item.weight}</td>
        <td class="font-ui small">$${item.price.toFixed(2)}</td>
        <td>
          <div class="input-group input-group-sm justify-content-center">
            <button class="btn btn-outline-secondary px-2" type="button" onclick="window.updateDashboardQty(${item.id}, -1)">-</button>
            <input type="text" class="form-control text-center bg-white" value="${item.quantity}" style="max-width: 40px;" readonly>
            <button class="btn btn-outline-secondary px-2" type="button" onclick="window.updateDashboardQty(${item.id}, 1)">+</button>
          </div>
        </td>
        <td class="text-end font-ui fw-bold">$${itemSubtotal.toFixed(2)}</td>
      `;
      tbody.appendChild(row);
    });

    // Update Totals Labels
    const totalsLabel = document.querySelector('#box-totals');
    if (totalsLabel) totalsLabel.textContent = `${totalItems} Items Total`;

    const priceLabel = document.querySelector('#box-price-total');
    if (priceLabel) priceLabel.textContent = `$${totalPrice.toFixed(2)}`;
  }

  // --- DYNAMIC QUANTITY CONTROLLER ---
  window.updateDashboardQty = (id, delta) => {
    let items = getBoxItems();
    const item = items.find(i => i.id === id);
    if (!item) return;

    item.quantity = Math.max(0, item.quantity + delta);
    
    // Remove if quantity is 0
    if (item.quantity === 0) {
      if (confirm(`Do you want to remove ${item.name} from your weekly box?`)) {
        items = items.filter(i => i.id !== id);
      } else {
        item.quantity = 1;
      }
    }
    saveBoxItems(items);
  };

  // --- EVENT LISTENERS ---

  // Pause / Resume Delivery
  const pauseBtn = document.querySelector('#toggle-pause-btn');
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      const state = getSubscriptionState();
      if (state.status === 'Active') {
        state.status = 'Paused';
        alert('Your subscription is now paused. No further boxes will be shipped.');
      } else {
        state.status = 'Active';
        alert('Your subscription is now resumed successfully!');
      }
      saveSubscriptionState(state);
    });
  }

  // Skip Next Delivery
  const skipBtn = document.querySelector('#skip-next-btn');
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      const state = getSubscriptionState();
      state.skipNext = !state.skipNext;
      if (state.skipNext) {
        alert('Next delivery skipped successfully.');
      } else {
        alert('Next delivery resumed.');
      }
      saveSubscriptionState(state);
    });
  }

  // Details Profile Form Submit
  const detailsForm = document.querySelector('#details-form');
  if (detailsForm) {
    detailsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const addr = document.querySelector('#sub-address-input').value;
      const payment = document.querySelector('#sub-payment-input').value;

      const state = getSubscriptionState();
      state.address = addr;
      state.paymentMethod = payment;
      saveSubscriptionState(state);

      alert('Shipping address and payment method saved successfully.');
    });
  }

  // Save Box Contents Button
  const saveBoxBtn = document.querySelector('#save-box-items-btn');
  if (saveBoxBtn) {
    saveBoxBtn.addEventListener('click', () => {
      alert('Subscription box item quantities saved successfully for next week!');
    });
  }

  // Mock Receipt Download Action
  window.downloadInvoice = (invId, amount) => {
    alert(`Downloading receipt for invoice #${invId} ($${amount})...\nReceipt saved successfully as PDF (simulated).`);
  };

  // --- INITIALIZE VIEWS ---
  renderDashboardUI();
  renderBoxEditor();
});

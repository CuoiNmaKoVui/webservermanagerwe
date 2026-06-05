(() => {
  const STORAGE_KEYS = {
    cart: 'sportx-cart',
    wishlist: 'sportx-wishlist',
    users: 'sportx-users',
    currentUser: 'sportx-current-user',
    orders: 'sportx-orders',
    products: 'sportx-products',
  };

  const DEFAULT_USERS = [
    {
      id: 1,
      name: 'Admin Sportx',
      email: 'admin@sportx.com',
      password: 'Admin@123',
      role: 'admin',
      joinedAt: '2026-01-12',
    },
    {
      id: 2,
      name: 'Alicia Runner',
      email: 'member@sportx.com',
      password: 'Member@123',
      role: 'customer',
      joinedAt: '2026-02-03',
    },
  ];

  const categoryShowcase = [
    {
      name: 'Football',
      icon: 'fa-futbol',
      image:
        'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80',
      description: 'Control the pitch with precision boots, elite match balls, and training staples.',
    },
    {
      name: 'Basketball',
      icon: 'fa-basketball',
      image:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
      description: 'Court-ready footwear, statement apparel, and pro-level game accessories.',
    },
    {
      name: 'Running',
      icon: 'fa-person-running',
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      description: 'Lightweight silhouettes and smart layering built for every pace and distance.',
    },
    {
      name: 'Gym',
      icon: 'fa-dumbbell',
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      description: 'Engineered training pieces for strength, mobility, and high-performance sessions.',
    },
    {
      name: 'Outdoor',
      icon: 'fa-mountain-sun',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      description: 'Weather-ready outerwear, trail shoes, and gear for every adventure beyond the city.',
    },
  ];

  const spotlightCards = [
    {
      label: 'Curated performance',
      title: 'Designed for athletes, styled for everyday life.',
      copy:
        'Discover premium selections inspired by the design language of Nike, Adidas, Puma, and Decathlon.',
      points: ['Fast worldwide shipping', '30-day easy returns', 'Exclusive drops every Friday'],
    },
    {
      label: 'Member rewards',
      title: 'Unlock perks with every purchase.',
      copy:
        'Earn reward points, early-access invites, and personalized bundles tailored to your sport profile.',
      points: ['Tiered loyalty benefits', 'Birthday discount drops', 'Private seasonal collections'],
    },
    {
      label: 'Storefront operations',
      title: 'Built-in admin workflows ready for demos.',
      copy:
        'Manage products, users, and order analytics from a polished admin cockpit designed for presentations.',
      points: ['Product CRUD flows', 'Order management UI', 'Revenue and user analytics cards'],
    },
  ];

  const infoCards = [
    {
      icon: 'fa-truck-fast',
      title: 'Fast delivery',
      copy: 'Same-day dispatch for selected metro areas and tracked global shipping on every order.',
    },
    {
      icon: 'fa-shield-heart',
      title: 'Premium guarantee',
      copy: 'Authentic sportswear sourced from trusted brands and protected by a premium quality promise.',
    },
    {
      icon: 'fa-headset',
      title: 'Athlete support',
      copy: 'Get sizing, bundle, and equipment guidance from a dedicated support team 7 days a week.',
    },
  ];

  const state = {
    initialized: false,
    loading: true,
    apiStatus: 'Checking service health...',
    products: [],
    cart: loadFromStorage(STORAGE_KEYS.cart, []),
    wishlist: loadFromStorage(STORAGE_KEYS.wishlist, []),
    users: loadFromStorage(STORAGE_KEYS.users, DEFAULT_USERS),
    currentUser: loadFromStorage(STORAGE_KEYS.currentUser, null),
    orders: loadFromStorage(STORAGE_KEYS.orders, []),
    filters: {
      category: 'All',
      brand: 'All',
      price: 'All',
      rating: 'All',
      sort: 'featured',
      search: '',
    },
    ui: {
      cartOpen: false,
      authOpen: false,
      authView: 'login',
      adminOpen: false,
      adminView: 'products',
      editingProductId: null,
    },
    toasts: [],
  };

  function loadFromStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveToStorage(key, value) {
    window.localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value || 0);
  }

  function generateId(list) {
    return list.length ? Math.max(...list.map((item) => Number(item.id) || 0)) + 1 : 1;
  }

  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartItemsDetailed() {
    return state.cart
      .map((item) => {
        const product = state.products.find((productItem) => productItem.id === item.id);
        return product ? { ...product, quantity: item.quantity } : null;
      })
      .filter(Boolean);
  }

  function getCartSubtotal() {
    return getCartItemsDetailed().reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function getShippingFee() {
    return getCartCount() > 0 ? 12.99 : 0;
  }

  function getCartTotal() {
    return getCartSubtotal() + getShippingFee();
  }

  function getUniqueCategories() {
    return ['All', ...new Set(state.products.map((item) => item.category))];
  }

  function getUniqueBrands() {
    return ['All', ...new Set(state.products.map((item) => item.brand))];
  }

  function getFilteredProducts() {
    let results = [...state.products];
    const query = state.filters.search.trim().toLowerCase();

    if (query) {
      results = results.filter((item) => {
        const haystack = `${item.name} ${item.category} ${item.brand}`.toLowerCase();
        return haystack.includes(query);
      });
    }

    if (state.filters.category !== 'All') {
      results = results.filter((item) => item.category === state.filters.category);
    }

    if (state.filters.brand !== 'All') {
      results = results.filter((item) => item.brand === state.filters.brand);
    }

    if (state.filters.price !== 'All') {
      results = results.filter((item) => {
        if (state.filters.price === 'under-75') return item.price < 75;
        if (state.filters.price === '75-150') return item.price >= 75 && item.price <= 150;
        if (state.filters.price === '150-220') return item.price > 150 && item.price <= 220;
        if (state.filters.price === '220-plus') return item.price > 220;
        return true;
      });
    }

    if (state.filters.rating !== 'All') {
      const minimum = Number(state.filters.rating);
      results = results.filter((item) => item.rating >= minimum);
    }

    switch (state.filters.sort) {
      case 'price-low':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        results.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        results.sort((a, b) => b.id - a.id);
        break;
      default:
        results.sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews));
        break;
    }

    return results;
  }

  function getNewArrivals() {
    return [...state.products].sort((a, b) => b.id - a.id).slice(0, 4);
  }

  function getRatingStars(rating) {
    let stars = '';
    for (let index = 1; index <= 5; index += 1) {
      stars += `<i class="${index <= Math.round(rating) ? 'fa-solid' : 'fa-regular'} fa-star"></i>`;
    }
    return stars;
  }

  function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      return { valid: false, width: '35%', label: 'Weak password', color: '#fb7185' };
    }
    if (score === 3 || score === 4) {
      return { valid: true, width: '70%', label: 'Strong enough', color: '#f59e0b' };
    }
    return { valid: true, width: '100%', label: 'Excellent password', color: '#00ef8a' };
  }

  function ensureSampleOrders() {
    if (state.orders.length || state.products.length < 3) return;
    state.orders = [
      {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        customer: 'Alicia Runner',
        email: 'member@sportx.com',
        total: 239.98,
        status: 'Paid',
        createdAt: '2026-05-29',
      },
      {
        id: `ORD-${(Date.now() + 1).toString().slice(-6)}`,
        customer: 'Admin Sportx',
        email: 'admin@sportx.com',
        total: 189.99,
        status: 'Fulfilled',
        createdAt: '2026-05-31',
      },
    ];
    saveToStorage(STORAGE_KEYS.orders, state.orders);
  }

  async function loadProducts() {
    const cached = loadFromStorage(STORAGE_KEYS.products, null);
    if (cached && Array.isArray(cached) && cached.length) {
      state.products = cached;
      return;
    }

    const response = await fetch('products.json');
    const payload = await response.json();
    state.products = payload.products || [];
    saveToStorage(STORAGE_KEYS.products, state.products);
  }

  async function fetchApiStatus() {
    try {
      const response = await fetch('/api/status');
      const payload = await response.json();
      state.apiStatus = payload.status || 'Store API online';
    } catch (error) {
      state.apiStatus = 'API offline mode';
    }
  }

  function addToast(message, type = 'success') {
    const toast = { id: Date.now() + Math.random(), message, type };
    state.toasts = [...state.toasts, toast].slice(-4);
    renderApp();
    window.setTimeout(() => {
      state.toasts = state.toasts.filter((item) => item.id !== toast.id);
      renderApp();
    }, 3200);
  }

  function addToCart(productId) {
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      state.cart.push({ id: productId, quantity: 1 });
    }
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    addToast('Added to cart.', 'success');
  }

  function updateCartQuantity(productId, delta) {
    const target = state.cart.find((item) => item.id === productId);
    if (!target) return;
    target.quantity += delta;
    if (target.quantity <= 0) {
      state.cart = state.cart.filter((item) => item.id !== productId);
    }
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    renderApp();
  }

  function removeCartItem(productId) {
    state.cart = state.cart.filter((item) => item.id !== productId);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    addToast('Item removed from cart.', 'warning');
  }

  function toggleWishlist(productId) {
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((item) => item !== productId);
      addToast('Removed from wishlist.', 'warning');
    } else {
      state.wishlist = [...state.wishlist, productId];
      addToast('Saved to wishlist.', 'info');
    }
    saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
  }

  function closeOverlays() {
    state.ui.cartOpen = false;
    state.ui.authOpen = false;
    state.ui.adminOpen = false;
  }

  function rerenderWithFocus(element) {
    const focusId = element?.id;
    const cursor = typeof element?.selectionStart === 'number' ? element.selectionStart : null;
    renderApp();
    if (focusId) {
      const target = document.getElementById(focusId);
      if (target) {
        target.focus();
        if (cursor !== null && typeof target.setSelectionRange === 'function') {
          target.setSelectionRange(cursor, cursor);
        }
      }
    }
  }

  function handleCheckout() {
    if (!state.cart.length) {
      addToast('Your cart is empty.', 'warning');
      return;
    }

    if (!state.currentUser) {
      state.ui.authOpen = true;
      state.ui.authView = 'login';
      addToast('Please sign in to complete checkout.', 'info');
      return;
    }

    const order = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      customer: state.currentUser.name,
      email: state.currentUser.email,
      total: Number(getCartTotal().toFixed(2)),
      status: 'Paid',
      createdAt: new Date().toISOString().slice(0, 10),
    };

    state.orders.unshift(order);
    state.cart = [];
    saveToStorage(STORAGE_KEYS.orders, state.orders);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    state.ui.cartOpen = false;
    addToast('Checkout complete. Order saved!', 'success');
  }

  function handleLogin(form) {
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address.', 'danger');
      return;
    }

    const user = state.users.find((item) => item.email.toLowerCase() === email && item.password === password);
    if (!user) {
      addToast('Invalid email or password.', 'danger');
      return;
    }

    state.currentUser = user;
    saveToStorage(STORAGE_KEYS.currentUser, user);
    state.ui.authOpen = false;
    addToast(`Welcome back, ${user.name.split(' ')[0]}!`, 'success');
  }

  function handleRegister(form) {
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const confirmPassword = String(form.get('confirmPassword') || '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const strength = getPasswordStrength(password);

    if (!name) {
      addToast('Please enter your full name.', 'danger');
      return;
    }

    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address.', 'danger');
      return;
    }

    if (!strength.valid) {
      addToast('Password must be stronger.', 'danger');
      return;
    }

    if (password !== confirmPassword) {
      addToast('Password confirmation does not match.', 'danger');
      return;
    }

    if (state.users.some((item) => item.email.toLowerCase() === email)) {
      addToast('This email is already registered.', 'warning');
      return;
    }

    const user = {
      id: generateId(state.users),
      name,
      email,
      password,
      role: 'customer',
      joinedAt: new Date().toISOString().slice(0, 10),
    };

    state.users.push(user);
    state.currentUser = user;
    saveToStorage(STORAGE_KEYS.users, state.users);
    saveToStorage(STORAGE_KEYS.currentUser, user);
    state.ui.authOpen = false;
    addToast('Account created successfully.', 'success');
  }

  function handleForgotPassword(form) {
    const email = String(form.get('email') || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast('Please enter a valid email address.', 'danger');
      return;
    }
    addToast(`Password reset instructions sent to ${email}.`, 'info');
    state.ui.authView = 'login';
    renderApp();
  }

  function handleNewsletter(form) {
    const email = String(form.get('newsletterEmail') || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast('Enter a valid email for the newsletter.', 'danger');
      return;
    }
    addToast('Subscribed successfully to SPORTX updates.', 'success');
    form.reset();
  }

  function handleProductSubmit(form) {
    const formData = new FormData(form);
    const productId = Number(formData.get('productId'));
    const payload = {
      id: productId || generateId(state.products),
      name: String(formData.get('name') || '').trim(),
      category: String(formData.get('category') || '').trim(),
      brand: String(formData.get('brand') || '').trim(),
      price: Number(formData.get('price')),
      originalPrice: Number(formData.get('originalPrice')),
      rating: Number(formData.get('rating')),
      reviews: Number(formData.get('reviews')),
      badge: String(formData.get('badge') || '').trim(),
      image: String(formData.get('image') || '').trim(),
    };

    if (!payload.name || !payload.category || !payload.brand || !payload.image) {
      addToast('Please complete all required product fields.', 'danger');
      return;
    }

    const existingIndex = state.products.findIndex((item) => item.id === payload.id);
    if (existingIndex >= 0) {
      state.products[existingIndex] = payload;
      addToast('Product updated successfully.', 'success');
    } else {
      state.products.unshift(payload);
      addToast('Product added successfully.', 'success');
    }

    state.ui.editingProductId = null;
    saveToStorage(STORAGE_KEYS.products, state.products);
    renderApp();
  }

  function deleteProduct(productId) {
    if (!window.confirm('Delete this product from the catalog?')) return;
    state.products = state.products.filter((item) => item.id !== productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    state.wishlist = state.wishlist.filter((item) => item !== productId);
    saveToStorage(STORAGE_KEYS.products, state.products);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
    addToast('Product deleted.', 'warning');
  }

  function getEditingProduct() {
    return state.products.find((item) => item.id === state.ui.editingProductId) || null;
  }

  function renderTopBar() {
    return `
      <div class="top-status-bar">
        <div class="container d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div class="status-copy">Premium sports gear. Live storefront. Cart, auth, and admin workflows ready.</div>
          <div class="status-pill"><span class="status-dot"></span>${escapeHtml(state.apiStatus)}</div>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    const accountLabel = state.currentUser ? state.currentUser.name.split(' ')[0] : 'Account';
    return `
      <header class="sportx-navbar">
        <div class="container">
          <nav class="navbar navbar-expand-xl glass-panel sportx-nav-shell">
            <a class="navbar-brand brand-mark" href="#home">SPORTX</a>
            <button class="navbar-toggler btn-soft" type="button" data-bs-toggle="collapse" data-bs-target="#sportxNav">
              <i class="fa-solid fa-bars"></i>
            </button>

            <div class="collapse navbar-collapse mt-3 mt-xl-0" id="sportxNav">
              <ul class="navbar-nav mx-auto mb-3 mb-xl-0">
                <li class="nav-item"><a class="nav-link active" href="#home">Home</a></li>
                <li class="nav-item"><a class="nav-link" href="#products">Products</a></li>
                <li class="nav-item"><a class="nav-link" href="#categories">Categories</a></li>
                <li class="nav-item"><a class="nav-link" href="#new-arrivals">New Arrivals</a></li>
                <li class="nav-item"><a class="nav-link" href="#sale">Sale</a></li>
                <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
              </ul>

              <div class="d-flex flex-column flex-xl-row align-items-stretch align-items-xl-center gap-3">
                <div class="search-wrap">
                  <div class="input-group search-glass">
                    <span class="input-group-text"><i class="fa-solid fa-magnifying-glass"></i></span>
                    <input id="headerSearch" class="form-control" type="search" placeholder="Search premium gear" value="${escapeHtml(state.filters.search)}" />
                  </div>
                </div>
                <button class="icon-action" data-action="open-cart" aria-label="Open cart">
                  <i class="fa-solid fa-bag-shopping"></i>
                  <span class="icon-badge">${getCartCount()}</span>
                </button>
                <button class="account-chip" data-action="open-auth" data-view="login">
                  <i class="fa-regular fa-user"></i>
                  <span>${escapeHtml(accountLabel)}</span>
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>
    `;
  }

  function renderHero() {
    return `
      <section id="home" class="hero-section">
        <div class="container">
          <div class="hero-banner">
            <div class="hero-copy">
              <div class="eyebrow"><i class="fa-solid fa-bolt"></i> performance-led storefront</div>
              <h1 class="hero-title">Train Hard.<br />Play Hard.</h1>
              <p class="hero-description">
                Explore elite sportswear, premium footwear, and high-performance accessories tailored for football, basketball, running, gym, and outdoor lifestyles.
              </p>
              <div class="hero-actions">
                <button class="btn btn-accent" data-action="scroll-section" data-target="products">Shop Now</button>
                <button class="btn btn-outline-soft" data-action="open-auth" data-view="register">Join Membership</button>
              </div>
              <div class="hero-metrics">
                <div class="metric-card"><h3>${state.products.length}+</h3><p>Premium products</p></div>
                <div class="metric-card"><h3>${getUniqueBrands().length - 1}</h3><p>Curated brands</p></div>
                <div class="metric-card"><h3>${state.orders.length}+</h3><p>Orders managed</p></div>
              </div>
            </div>
            <div class="glass-panel floating-promo">
              <div class="promo-badge"><i class="fa-solid fa-fire"></i> New drop this week</div>
              <h4>Premium athlete packs with 20% off bundles.</h4>
              <p>Build your full training kit in one place with fast checkout, wishlist saving, and mobile-first browsing.</p>
              <div class="benefit-list">
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Curated bestsellers across 5 categories</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Persistent cart and wishlist with localStorage</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Demo-ready login, register, and admin workflows</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCategories() {
    return `
      <section id="categories" class="section-space">
        <div class="container">
          <div class="section-heading">
            <div class="eyebrow"><i class="fa-solid fa-layer-group"></i> Featured categories</div>
            <h2 class="section-title">Built for every arena.</h2>
            <p class="section-description">Move from match-day intensity to recovery mode with category experiences inspired by premium global sports brands.</p>
          </div>
          <div class="row g-4">
            ${categoryShowcase
              .map(
                (item) => `
                  <div class="col-12 col-md-6 col-xl">
                    <article class="category-card">
                      <img src="${item.image}" alt="${escapeHtml(item.name)}" />
                      <div class="category-card__content">
                        <div class="category-icon"><i class="fa-solid ${item.icon}"></i></div>
                        <h3>${escapeHtml(item.name)}</h3>
                        <p>${escapeHtml(item.description)}</p>
                        <button class="btn btn-link p-0 link-arrow" data-action="quick-category" data-category="${escapeHtml(item.name)}">Explore now <i class="fa-solid fa-arrow-right"></i></button>
                      </div>
                    </article>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderSpotlights() {
    return `
      <section class="section-space pt-0">
        <div class="container">
          <div class="row g-4">
            ${spotlightCards
              .map(
                (card) => `
                  <div class="col-12 col-lg-4">
                    <article class="spotlight-card">
                      <div class="spotlight-label">${escapeHtml(card.label)}</div>
                      <h3>${escapeHtml(card.title)}</h3>
                      <p>${escapeHtml(card.copy)}</p>
                      <ul class="spotlight-list">
                        ${card.points
                          .map((point) => `<li><i class="fa-solid fa-check text-success"></i><span>${escapeHtml(point)}</span></li>`)
                          .join('')}
                      </ul>
                    </article>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderProductCard(product) {
    const wishlisted = state.wishlist.includes(product.id);
    return `
      <div class="col-12 col-sm-6 col-lg-4 col-xxl-3">
        <article class="product-card">
          <div class="product-media">
            <img src="${product.image}" alt="${escapeHtml(product.name)}" />
            <span class="product-badge">${escapeHtml(product.badge)}</span>
            <button class="wishlist-pill ${wishlisted ? 'active' : ''}" data-action="toggle-wishlist" data-id="${product.id}" aria-label="Wishlist">
              <i class="${wishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
          </div>
          <div class="product-body">
            <div class="product-category"><span>${escapeHtml(product.category)}</span><span>•</span><span>${escapeHtml(product.brand)}</span></div>
            <h3>${escapeHtml(product.name)}</h3>
            <div class="rating-row">
              <div class="rating-stars">${getRatingStars(product.rating)}</div>
              <span>${product.rating.toFixed(1)} • ${product.reviews} reviews</span>
            </div>
            <div class="product-price">
              <span class="price-current">${formatCurrency(product.price)}</span>
              <span class="price-old">${formatCurrency(product.originalPrice)}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-accent flex-grow-1" data-action="add-to-cart" data-id="${product.id}">Add To Cart</button>
              <button class="mini-icon-btn" data-action="toggle-wishlist" data-id="${product.id}"><i class="fa-regular fa-bookmark"></i></button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderProductsSection() {
    const filteredProducts = getFilteredProducts();
    return `
      <section id="products" class="section-space pt-0">
        <div class="container">
          <div class="section-heading">
            <div class="eyebrow"><i class="fa-solid fa-star"></i> Featured products</div>
            <h2 class="section-title">Performance picks, styled to convert.</h2>
            <p class="section-description">Use modern commerce controls to search, filter, sort, wishlist, and build your cart — all persisted locally for a polished demo flow.</p>
          </div>

          <div class="glass-panel filters-shell">
            <div class="row g-3">
              <div class="col-12 col-md-6 col-lg-3">
                <label for="categoryFilter">Category</label>
                <select id="categoryFilter" class="sportx-select" data-filter="category">
                  ${getUniqueCategories()
                    .map((category) => `<option value="${escapeHtml(category)}" ${state.filters.category === category ? 'selected' : ''}>${escapeHtml(category)}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-3">
                <label for="brandFilter">Brand</label>
                <select id="brandFilter" class="sportx-select" data-filter="brand">
                  ${getUniqueBrands()
                    .map((brand) => `<option value="${escapeHtml(brand)}" ${state.filters.brand === brand ? 'selected' : ''}>${escapeHtml(brand)}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-2">
                <label for="priceFilter">Price Range</label>
                <select id="priceFilter" class="sportx-select" data-filter="price">
                  <option value="All" ${state.filters.price === 'All' ? 'selected' : ''}>All</option>
                  <option value="under-75" ${state.filters.price === 'under-75' ? 'selected' : ''}>Under $75</option>
                  <option value="75-150" ${state.filters.price === '75-150' ? 'selected' : ''}>$75 - $150</option>
                  <option value="150-220" ${state.filters.price === '150-220' ? 'selected' : ''}>$150 - $220</option>
                  <option value="220-plus" ${state.filters.price === '220-plus' ? 'selected' : ''}>$220+</option>
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-2">
                <label for="ratingFilter">Rating</label>
                <select id="ratingFilter" class="sportx-select" data-filter="rating">
                  <option value="All" ${state.filters.rating === 'All' ? 'selected' : ''}>All</option>
                  <option value="4" ${state.filters.rating === '4' ? 'selected' : ''}>4.0+</option>
                  <option value="4.5" ${state.filters.rating === '4.5' ? 'selected' : ''}>4.5+</option>
                  <option value="4.8" ${state.filters.rating === '4.8' ? 'selected' : ''}>4.8+</option>
                </select>
              </div>
              <div class="col-12 col-lg-2">
                <label for="sortFilter">Sort By</label>
                <select id="sortFilter" class="sportx-select" data-filter="sort">
                  <option value="featured" ${state.filters.sort === 'featured' ? 'selected' : ''}>Featured</option>
                  <option value="newest" ${state.filters.sort === 'newest' ? 'selected' : ''}>Newest</option>
                  <option value="price-low" ${state.filters.sort === 'price-low' ? 'selected' : ''}>Price: Low</option>
                  <option value="price-high" ${state.filters.sort === 'price-high' ? 'selected' : ''}>Price: High</option>
                  <option value="rating" ${state.filters.sort === 'rating' ? 'selected' : ''}>Rating</option>
                </select>
              </div>
            </div>
            <div class="filter-chip-row">
              ${categoryShowcase
                .map(
                  (item) => `
                    <button class="filter-chip ${state.filters.category === item.name ? 'active' : ''}" data-action="quick-category" data-category="${escapeHtml(item.name)}">${escapeHtml(item.name)}</button>
                  `
                )
                .join('')}
              <button class="filter-chip" data-action="clear-filters">Reset Filters</button>
            </div>
          </div>

          <div class="products-meta-bar">
            <div>
              <strong>${filteredProducts.length}</strong> products matched your filters.
            </div>
            <div class="product-meta">Wishlist saved: ${state.wishlist.length} items</div>
          </div>

          <div class="row g-4">
            ${filteredProducts.length
              ? filteredProducts.map((product) => renderProductCard(product)).join('')
              : `
                <div class="col-12">
                  <div class="empty-state">
                    <h3>No products found</h3>
                    <p>Try another category, brand, or price combination to discover more premium sports gear.</p>
                    <button class="btn btn-outline-soft mt-3" data-action="clear-filters">Reset Filters</button>
                  </div>
                </div>
              `}
          </div>
        </div>
      </section>
    `;
  }

  function renderNewArrivalsSection() {
    return `
      <section id="new-arrivals" class="section-space pt-0">
        <div class="container">
          <div id="sale" class="sale-banner mb-5">
            <div class="row align-items-center g-4">
              <div class="col-lg-8">
                <div class="eyebrow"><i class="fa-solid fa-bolt-lightning"></i> Seasonal sale</div>
                <h3>Premium kits. Lower prices. Zero compromise.</h3>
                <p>Build full match-day and training setups with exclusive markdowns across performance footwear, apparel, and accessories.</p>
              </div>
              <div class="col-lg-4 text-lg-end">
                <button class="btn btn-accent" data-action="scroll-section" data-target="products">Browse Deals</button>
              </div>
            </div>
          </div>

          <div class="section-heading">
            <div class="eyebrow"><i class="fa-solid fa-sparkles"></i> New arrivals</div>
            <h2 class="section-title">Fresh drops this week.</h2>
            <p class="section-description">Use this collection to spotlight the latest catalog additions and trend-driven hero products.</p>
          </div>

          <div class="row g-4">
            ${getNewArrivals().map((product) => renderProductCard(product)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderInfoSection() {
    return `
      <section class="section-space pt-0">
        <div class="container">
          <div class="row g-4">
            ${infoCards
              .map(
                (item) => `
                  <div class="col-12 col-md-4">
                    <article class="info-card">
                      <div class="icon-bubble"><i class="fa-solid ${item.icon}"></i></div>
                      <h3>${escapeHtml(item.title)}</h3>
                      <p>${escapeHtml(item.copy)}</p>
                    </article>
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    return `
      <footer id="contact" class="footer-zone">
        <div class="container">
          <div class="footer-card glass-panel">
            <div class="row g-4">
              <div class="col-12 col-lg-4">
                <div class="brand-mark mb-3">SPORTX</div>
                <p>Premium sports commerce experience with responsive UI, cart persistence, and demo-ready admin management.</p>
                <div class="social-row">
                  <a href="#"><i class="fa-brands fa-instagram"></i></a>
                  <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                  <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                  <a href="#"><i class="fa-brands fa-youtube"></i></a>
                </div>
              </div>
              <div class="col-12 col-md-6 col-lg-3">
                <h4>Quick Links</h4>
                <div class="quick-links mt-3">
                  <a href="#home">Home</a>
                  <a href="#products">Products</a>
                  <a href="#categories">Categories</a>
                  <a href="#new-arrivals">New Arrivals</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>
              <div class="col-12 col-md-6 col-lg-5">
                <h4>Newsletter</h4>
                <p class="mt-3">Join the SPORTX mailing list for weekly drops, limited sale alerts, and athlete gear guides.</p>
                <form id="newsletterForm" class="newsletter-row mt-3">
                  <input class="sportx-input flex-grow-1" type="email" name="newsletterEmail" placeholder="Enter your email" />
                  <button class="btn btn-accent" type="submit">Subscribe</button>
                </form>
              </div>
            </div>
            <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
              <span>© 2026 SPORTX. Crafted for premium sports commerce demos.</span>
              <span>HTML5 • CSS3 • JavaScript ES6 • Bootstrap 5 • Font Awesome</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function renderCartPanel() {
    return `
      <aside class="side-panel ${state.ui.cartOpen ? 'is-open' : ''}">
        <div class="panel-inner glass-panel">
          <div class="panel-header d-flex align-items-center justify-content-between">
            <div>
              <div class="eyebrow mb-2"><i class="fa-solid fa-bag-shopping"></i> Shopping cart</div>
              <h3 class="m-0">${getCartCount()} item(s)</h3>
            </div>
            <button class="close-panel-btn" data-action="close-cart"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="panel-body">
            ${getCartItemsDetailed().length
              ? getCartItemsDetailed()
                  .map(
                    (item) => `
                      <div class="cart-item">
                        <img src="${item.image}" alt="${escapeHtml(item.name)}" />
                        <div>
                          <h4>${escapeHtml(item.name)}</h4>
                          <div class="product-meta mb-2">${escapeHtml(item.category)} • ${escapeHtml(item.brand)}</div>
                          <div class="d-flex justify-content-between align-items-center gap-3 flex-wrap">
                            <div class="qty-stepper">
                              <button data-action="qty-minus" data-id="${item.id}">-</button>
                              <span>${item.quantity}</span>
                              <button data-action="qty-plus" data-id="${item.id}">+</button>
                            </div>
                            <strong>${formatCurrency(item.price * item.quantity)}</strong>
                          </div>
                          <button class="btn btn-link p-0 mt-2 text-danger" data-action="remove-cart-item" data-id="${item.id}">Remove</button>
                        </div>
                      </div>
                    `
                  )
                  .join('')
              : `
                <div class="empty-state">
                  <h3>Your cart is empty</h3>
                  <p>Add premium performance products to see your live cart summary here.</p>
                </div>
              `}
          </div>
          <div class="panel-footer">
            <div class="summary-row"><span>Subtotal</span><strong>${formatCurrency(getCartSubtotal())}</strong></div>
            <div class="summary-row"><span>Shipping</span><strong>${formatCurrency(getShippingFee())}</strong></div>
            <div class="summary-row total"><span>Total</span><strong>${formatCurrency(getCartTotal())}</strong></div>
            <button class="btn btn-accent w-100 mt-3" data-action="checkout">Checkout</button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderAuthModal() {
    const currentUser = state.currentUser;
    const passwordStrength = getPasswordStrength('');

    if (currentUser) {
      return `
        <div class="center-modal ${state.ui.authOpen ? 'is-visible' : ''}">
          <div class="auth-card glass-panel">
            <div class="auth-main">
              <div class="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <div class="eyebrow"><i class="fa-regular fa-user"></i> Account</div>
                  <h3>Hello, ${escapeHtml(currentUser.name)}</h3>
                  <p class="auth-side p-0 mb-0">Signed in as ${escapeHtml(currentUser.email)}</p>
                </div>
                <button class="close-panel-btn" data-action="close-auth"><i class="fa-solid fa-xmark"></i></button>
              </div>
              <div class="row g-3 mb-4">
                <div class="col-md-4"><div class="info-card"><h4>${currentUser.role}</h4><p>Role</p></div></div>
                <div class="col-md-4"><div class="info-card"><h4>${state.orders.length}</h4><p>Orders tracked</p></div></div>
                <div class="col-md-4"><div class="info-card"><h4>${state.wishlist.length}</h4><p>Wishlist items</p></div></div>
              </div>
              <div class="d-flex flex-wrap gap-3">
                ${currentUser.role === 'admin' ? '<button class="btn btn-accent" data-action="open-admin">Open Admin Dashboard</button>' : ''}
                <button class="btn btn-outline-soft" data-action="logout">Log Out</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="center-modal ${state.ui.authOpen ? 'is-visible' : ''}">
        <div class="auth-card glass-panel">
          <div class="auth-layout">
            <div class="auth-side">
              <div class="eyebrow"><i class="fa-solid fa-medal"></i> Member access</div>
              <h2 class="section-title mb-3">Join the premium athlete club.</h2>
              <p>Sign in to save your cart, build wishlists, and manage demo-ready store experiences with SPORTX.</p>
              <div class="benefit-list mt-4">
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Persistent shopping cart and wishlist</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Register and forgot-password validation UI</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Admin dashboard access for seeded users</div>
              </div>
              <div class="mt-4 pt-2">
                <small class="text-uppercase text-secondary">Demo accounts</small>
                <div class="mt-2">Admin: admin@sportx.com / Admin@123</div>
                <div>Member: member@sportx.com / Member@123</div>
              </div>
            </div>
            <div class="auth-main">
              <div class="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <div class="eyebrow"><i class="fa-solid fa-lock"></i> Authentication</div>
                  <h3 class="mb-1">Secure access UI</h3>
                  <p class="auth-side p-0 mb-0">Email validation, password strength, and forgot-password experience.</p>
                </div>
                <button class="close-panel-btn" data-action="close-auth"><i class="fa-solid fa-xmark"></i></button>
              </div>

              <div class="auth-tabs">
                <button class="tab-btn ${state.ui.authView === 'login' ? 'active' : ''}" data-action="switch-auth-view" data-view="login">Login</button>
                <button class="tab-btn ${state.ui.authView === 'register' ? 'active' : ''}" data-action="switch-auth-view" data-view="register">Register</button>
                <button class="tab-btn ${state.ui.authView === 'forgot' ? 'active' : ''}" data-action="switch-auth-view" data-view="forgot">Forgot Password</button>
              </div>

              ${state.ui.authView === 'login'
                ? `
                  <form id="loginForm">
                    <input class="sportx-input" type="email" name="email" placeholder="Email address" />
                    <input class="sportx-input" type="password" name="password" placeholder="Password" />
                    <button class="btn btn-accent w-100" type="submit">Sign In</button>
                  </form>
                `
                : ''}

              ${state.ui.authView === 'register'
                ? `
                  <form id="registerForm">
                    <input class="sportx-input" type="text" name="name" placeholder="Full name" />
                    <input class="sportx-input" type="email" name="email" placeholder="Email address" />
                    <input id="registerPassword" class="sportx-input" type="password" name="password" placeholder="Password" />
                    <div>
                      <div class="strength-meter"><span id="passwordStrengthFill" style="width:${passwordStrength.width};background:${passwordStrength.color}"></span></div>
                      <small id="passwordStrengthText" style="color:${passwordStrength.color}">${passwordStrength.label}</small>
                    </div>
                    <input class="sportx-input" type="password" name="confirmPassword" placeholder="Confirm password" />
                    <button class="btn btn-accent w-100" type="submit">Create Account</button>
                  </form>
                `
                : ''}

              ${state.ui.authView === 'forgot'
                ? `
                  <form id="forgotForm">
                    <input class="sportx-input" type="email" name="email" placeholder="Email address" />
                    <button class="btn btn-accent w-100" type="submit">Send Reset Link</button>
                  </form>
                `
                : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminModal() {
    if (!state.currentUser || state.currentUser.role !== 'admin') {
      return `
        <div class="center-modal ${state.ui.adminOpen ? 'is-visible' : ''}">
          <div class="admin-card glass-panel p-4 text-center">
            <h3>Admin access required</h3>
            <p class="empty-state p-0 border-0 bg-transparent">Sign in with the seeded admin account to manage products, orders, and users.</p>
            <div class="d-flex justify-content-center gap-3">
              <button class="btn btn-outline-soft" data-action="close-admin">Close</button>
              <button class="btn btn-accent" data-action="open-auth" data-view="login">Login as Admin</button>
            </div>
          </div>
        </div>
      `;
    }

    const editingProduct = getEditingProduct();
    const totalRevenue = state.orders.reduce((sum, item) => sum + Number(item.total || 0), 0);

    return `
      <div class="center-modal ${state.ui.adminOpen ? 'is-visible' : ''}">
        <div class="admin-card glass-panel">
          <div class="admin-layout">
            <aside class="admin-sidebar">
              <div class="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <div class="eyebrow"><i class="fa-solid fa-chart-line"></i> Admin</div>
                  <h3 class="mb-0">Dashboard</h3>
                </div>
                <button class="close-panel-btn" data-action="close-admin"><i class="fa-solid fa-xmark"></i></button>
              </div>
              <div class="admin-tabs flex-column">
                <button class="tab-btn ${state.ui.adminView === 'products' ? 'active' : ''}" data-action="switch-admin-view" data-view="products">Products</button>
                <button class="tab-btn ${state.ui.adminView === 'orders' ? 'active' : ''}" data-action="switch-admin-view" data-view="orders">Orders</button>
                <button class="tab-btn ${state.ui.adminView === 'users' ? 'active' : ''}" data-action="switch-admin-view" data-view="users">Users</button>
                <button class="tab-btn ${state.ui.adminView === 'analytics' ? 'active' : ''}" data-action="switch-admin-view" data-view="analytics">Analytics</button>
              </div>
              <div class="mt-4 admin-subtle">Revenue tracked: <strong class="text-white">${formatCurrency(totalRevenue)}</strong></div>
            </aside>
            <section class="admin-content">
              <div class="analytics-grid">
                <div class="analytics-card"><small>Products</small><h4>${state.products.length}</h4></div>
                <div class="analytics-card"><small>Orders</small><h4>${state.orders.length}</h4></div>
                <div class="analytics-card"><small>Users</small><h4>${state.users.length}</h4></div>
                <div class="analytics-card"><small>Revenue</small><h4>${formatCurrency(totalRevenue)}</h4></div>
              </div>

              ${state.ui.adminView === 'products'
                ? `
                  <div class="row g-4">
                    <div class="col-lg-5">
                      <div class="info-card">
                        <h3>${editingProduct ? 'Edit Product' : 'Add Product'}</h3>
                        <p class="admin-subtle">Create or update premium product cards for the storefront.</p>
                        <form id="productForm" class="admin-form mt-3">
                          <input type="hidden" name="productId" value="${editingProduct ? editingProduct.id : ''}" />
                          <input class="sportx-input" name="name" placeholder="Product name" value="${escapeHtml(editingProduct?.name || '')}" />
                          <input class="sportx-input" name="category" placeholder="Category" value="${escapeHtml(editingProduct?.category || '')}" />
                          <input class="sportx-input" name="brand" placeholder="Brand" value="${escapeHtml(editingProduct?.brand || '')}" />
                          <div class="row g-3">
                            <div class="col-6"><input class="sportx-input" name="price" type="number" step="0.01" placeholder="Price" value="${editingProduct?.price || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="originalPrice" type="number" step="0.01" placeholder="Original price" value="${editingProduct?.originalPrice || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="rating" type="number" step="0.1" min="0" max="5" placeholder="Rating" value="${editingProduct?.rating || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="reviews" type="number" placeholder="Reviews" value="${editingProduct?.reviews || ''}" /></div>
                          </div>
                          <input class="sportx-input" name="badge" placeholder="Badge" value="${escapeHtml(editingProduct?.badge || '')}" />
                          <input class="sportx-input" name="image" placeholder="Image URL" value="${escapeHtml(editingProduct?.image || '')}" />
                          <div class="d-flex gap-3 flex-wrap">
                            <button class="btn btn-accent" type="submit">${editingProduct ? 'Update Product' : 'Add Product'}</button>
                            <button class="btn btn-outline-soft" type="button" data-action="reset-product-form">Clear</button>
                          </div>
                        </form>
                      </div>
                    </div>
                    <div class="col-lg-7">
                      <div class="info-card">
                        <h3>Catalog Management</h3>
                        <div class="data-table-wrap mt-3">
                          <table class="sportx-table">
                            <thead>
                              <tr><th>Product</th><th>Brand</th><th>Price</th><th>Actions</th></tr>
                            </thead>
                            <tbody>
                              ${state.products
                                .map(
                                  (product) => `
                                    <tr>
                                      <td>
                                        <strong>${escapeHtml(product.name)}</strong><br />
                                        <small class="text-secondary">${escapeHtml(product.category)}</small>
                                      </td>
                                      <td>${escapeHtml(product.brand)}</td>
                                      <td>${formatCurrency(product.price)}</td>
                                      <td>
                                        <div class="table-actions">
                                          <button class="btn btn-soft btn-sm" data-action="edit-product" data-id="${product.id}">Edit</button>
                                          <button class="btn btn-outline-soft btn-sm" data-action="delete-product" data-id="${product.id}">Delete</button>
                                        </div>
                                      </td>
                                    </tr>
                                  `
                                )
                                .join('')}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                `
                : ''}

              ${state.ui.adminView === 'orders'
                ? `
                  <div class="info-card">
                    <h3>Order Management</h3>
                    <div class="data-table-wrap mt-3">
                      <table class="sportx-table">
                        <thead>
                          <tr><th>Order ID</th><th>Customer</th><th>Email</th><th>Status</th><th>Total</th><th>Date</th></tr>
                        </thead>
                        <tbody>
                          ${state.orders
                            .map(
                              (order) => `
                                <tr>
                                  <td>${escapeHtml(order.id)}</td>
                                  <td>${escapeHtml(order.customer)}</td>
                                  <td>${escapeHtml(order.email)}</td>
                                  <td><span class="mini-tag">${escapeHtml(order.status)}</span></td>
                                  <td>${formatCurrency(order.total)}</td>
                                  <td>${escapeHtml(order.createdAt)}</td>
                                </tr>
                              `
                            )
                            .join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
                : ''}

              ${state.ui.adminView === 'users'
                ? `
                  <div class="info-card">
                    <h3>User Management</h3>
                    <div class="data-table-wrap mt-3">
                      <table class="sportx-table">
                        <thead>
                          <tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr>
                        </thead>
                        <tbody>
                          ${state.users
                            .map(
                              (user) => `
                                <tr>
                                  <td>${escapeHtml(user.name)}</td>
                                  <td>${escapeHtml(user.email)}</td>
                                  <td><span class="mini-tag">${escapeHtml(user.role)}</span></td>
                                  <td>${escapeHtml(user.joinedAt || '-')}</td>
                                </tr>
                              `
                            )
                            .join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `
                : ''}

              ${state.ui.adminView === 'analytics'
                ? `
                  <div class="row g-4">
                    <div class="col-lg-6">
                      <div class="info-card">
                        <h3>Catalog Insights</h3>
                        <p class="admin-subtle">Category mix across your current storefront catalog.</p>
                        <div class="mt-4 d-grid gap-3">
                          ${getUniqueCategories()
                            .filter((category) => category !== 'All')
                            .map((category) => {
                              const count = state.products.filter((item) => item.category === category).length;
                              return `<div class="d-flex justify-content-between"><span>${escapeHtml(category)}</span><strong>${count}</strong></div>`;
                            })
                            .join('')}
                        </div>
                      </div>
                    </div>
                    <div class="col-lg-6">
                      <div class="info-card">
                        <h3>Engagement Snapshot</h3>
                        <p class="admin-subtle">Wishlist saves, average order value, and active user count.</p>
                        <div class="mt-4 d-grid gap-3">
                          <div class="d-flex justify-content-between"><span>Wishlist saves</span><strong>${state.wishlist.length}</strong></div>
                          <div class="d-flex justify-content-between"><span>Average order value</span><strong>${formatCurrency(state.orders.length ? totalRevenue / state.orders.length : 0)}</strong></div>
                          <div class="d-flex justify-content-between"><span>Registered users</span><strong>${state.users.length}</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>
                `
                : ''}
            </section>
          </div>
        </div>
      </div>
    `;
  }

  function renderOverlay() {
    const visible = state.ui.cartOpen || state.ui.authOpen || state.ui.adminOpen;
    return `<div class="overlay-backdrop ${visible ? 'is-visible' : ''}" data-action="close-overlays"></div>`;
  }

  function renderToasts() {
    return `
      <div class="toast-host">
        ${state.toasts
          .map(
            (toast) => `
              <div class="toast-card ${toast.type}">
                <i class="fa-solid ${toast.type === 'success' ? 'fa-circle-check' : toast.type === 'warning' ? 'fa-triangle-exclamation' : toast.type === 'danger' ? 'fa-circle-xmark' : 'fa-circle-info'} mt-1"></i>
                <div class="flex-grow-1">${escapeHtml(toast.message)}</div>
                <button class="btn btn-link p-0 text-secondary" data-action="dismiss-toast" data-id="${toast.id}"><i class="fa-solid fa-xmark"></i></button>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  function renderApp() {
    const host = document.getElementById('sportx-app');
    if (!host) return;

    document.body.style.overflow = state.ui.cartOpen || state.ui.authOpen || state.ui.adminOpen ? 'hidden' : '';

    if (state.loading) {
      host.innerHTML = `
        <div class="sportx-preloader" aria-live="polite">
          <div class="sportx-preloader__spinner"></div>
          <p>Loading SPORTX premium storefront...</p>
        </div>
      `;
      return;
    }

    host.innerHTML = `
      <div class="site-shell">
        ${renderTopBar()}
        ${renderHeader()}
        ${renderHero()}
        ${renderCategories()}
        ${renderSpotlights()}
        ${renderProductsSection()}
        ${renderNewArrivalsSection()}
        ${renderInfoSection()}
        ${renderFooter()}
        ${renderCartPanel()}
        ${renderAuthModal()}
        ${renderAdminModal()}
        ${renderOverlay()}
        ${renderToasts()}
      </div>
    `;
  }

  function handleActionClick(event) {
    const actionTarget = event.target.closest('[data-action]');
    if (!actionTarget) return;
    const { action, id, category, view, target } = actionTarget.dataset;

    switch (action) {
      case 'open-cart':
        state.ui.cartOpen = true;
        renderApp();
        break;
      case 'close-cart':
        state.ui.cartOpen = false;
        renderApp();
        break;
      case 'open-auth':
        state.ui.authOpen = true;
        state.ui.authView = view || 'login';
        renderApp();
        break;
      case 'close-auth':
        state.ui.authOpen = false;
        renderApp();
        break;
      case 'switch-auth-view':
        state.ui.authView = view || 'login';
        renderApp();
        break;
      case 'open-admin':
        state.ui.adminOpen = true;
        renderApp();
        break;
      case 'close-admin':
        state.ui.adminOpen = false;
        renderApp();
        break;
      case 'switch-admin-view':
        state.ui.adminView = view || 'products';
        renderApp();
        break;
      case 'close-overlays':
        closeOverlays();
        renderApp();
        break;
      case 'quick-category':
        state.filters.category = category || 'All';
        renderApp();
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'clear-filters':
        state.filters = { category: 'All', brand: 'All', price: 'All', rating: 'All', sort: 'featured', search: '' };
        renderApp();
        break;
      case 'scroll-section':
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'add-to-cart':
        addToCart(Number(id));
        break;
      case 'toggle-wishlist':
        toggleWishlist(Number(id));
        break;
      case 'qty-minus':
        updateCartQuantity(Number(id), -1);
        break;
      case 'qty-plus':
        updateCartQuantity(Number(id), 1);
        break;
      case 'remove-cart-item':
        removeCartItem(Number(id));
        break;
      case 'checkout':
        handleCheckout();
        break;
      case 'logout':
        state.currentUser = null;
        saveToStorage(STORAGE_KEYS.currentUser, state.currentUser);
        closeOverlays();
        renderApp();
        addToast('Logged out successfully.', 'info');
        break;
      case 'edit-product':
        state.ui.adminView = 'products';
        state.ui.adminOpen = true;
        state.ui.editingProductId = Number(id);
        renderApp();
        break;
      case 'delete-product':
        deleteProduct(Number(id));
        break;
      case 'reset-product-form':
        state.ui.editingProductId = null;
        renderApp();
        break;
      case 'dismiss-toast':
        state.toasts = state.toasts.filter((toast) => String(toast.id) !== String(id));
        renderApp();
        break;
      default:
        break;
    }
  }

  function handleInputChange(event) {
    const target = event.target;

    if (target.id === 'headerSearch') {
      state.filters.search = target.value;
      rerenderWithFocus(target);
      return;
    }

    if (target.id === 'registerPassword') {
      const strength = getPasswordStrength(target.value);
      const fill = document.getElementById('passwordStrengthFill');
      const label = document.getElementById('passwordStrengthText');
      if (fill) {
        fill.style.width = strength.width;
        fill.style.background = strength.color;
      }
      if (label) {
        label.textContent = strength.label;
        label.style.color = strength.color;
      }
    }
  }

  function handleFilterChange(event) {
    const filterKey = event.target.dataset.filter;
    if (!filterKey) return;
    state.filters[filterKey] = event.target.value;
    renderApp();
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);

    if (form.id === 'loginForm') {
      handleLogin(formData);
    }

    if (form.id === 'registerForm') {
      handleRegister(formData);
    }

    if (form.id === 'forgotForm') {
      handleForgotPassword(formData);
    }

    if (form.id === 'newsletterForm') {
      handleNewsletter(formData);
    }

    if (form.id === 'productForm') {
      handleProductSubmit(formData);
    }
  }

  function bindEvents() {
    const host = document.getElementById('sportx-app');
    if (!host || host.dataset.bound === 'true') return;

    host.addEventListener('click', handleActionClick);
    host.addEventListener('input', handleInputChange);
    host.addEventListener('change', handleFilterChange);
    host.addEventListener('submit', handleSubmit);
    host.dataset.bound = 'true';
  }

  async function initializeSportx() {
    const host = document.getElementById('sportx-app');
    if (!host) return;

    bindEvents();

    if (state.initialized) {
      renderApp();
      return;
    }

    state.initialized = true;
    renderApp();

    try {
      await Promise.all([loadProducts(), fetchApiStatus()]);
      ensureSampleOrders();
    } catch (error) {
      state.apiStatus = 'Store loaded with local fallback';
    } finally {
      state.loading = false;
      renderApp();
    }
  }

  window.initializeSportx = initializeSportx;
  window.addEventListener('sportx:mount', initializeSportx);
})();
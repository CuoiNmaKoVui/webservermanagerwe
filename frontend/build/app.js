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
      description: 'Làm chủ sân cỏ với giày bóng đá chính xác, bóng thi đấu cao cấp và phụ kiện tập luyện thiết yếu.',
    },
    {
      name: 'Basketball',
      icon: 'fa-basketball',
      image:
        'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80',
      description: 'Giày lên sân, trang phục nổi bật và phụ kiện thi đấu chuẩn chuyên nghiệp.',
    },
    {
      name: 'Running',
      icon: 'fa-person-running',
      image:
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      description: 'Thiết kế nhẹ, linh hoạt và tối ưu cho mọi tốc độ lẫn mọi cự ly chạy.',
    },
    {
      name: 'Gym',
      icon: 'fa-dumbbell',
      image:
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
      description: 'Trang bị tập luyện dành cho sức mạnh, độ linh hoạt và các buổi tập cường độ cao.',
    },
    {
      name: 'Outdoor',
      icon: 'fa-mountain-sun',
      image:
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      description: 'Áo khoác chống thời tiết, giày địa hình và trang bị sẵn sàng cho mọi chuyến đi ngoài trời.',
    },
  ];

  const spotlightCards = [
    {
      label: 'Hiệu năng tuyển chọn',
      title: 'Thiết kế cho vận động viên, phù hợp cho cả đời sống hằng ngày.',
      copy:
        'Khám phá bộ sưu tập cao cấp lấy cảm hứng từ ngôn ngữ thiết kế của Nike, Adidas, Puma và Decathlon.',
      points: ['Giao hàng nhanh toàn cầu', 'Đổi trả dễ dàng trong 30 ngày', 'Bộ sưu tập mới mỗi thứ Sáu'],
    },
    {
      label: 'Quyền lợi thành viên',
      title: 'Mở khóa ưu đãi trong mỗi đơn hàng.',
      copy:
        'Tích điểm thưởng, nhận quyền truy cập sớm và gói mua sắm cá nhân hóa theo hồ sơ thể thao của bạn.',
      points: ['Ưu đãi thành viên theo hạng', 'Mã giảm giá sinh nhật', 'Bộ sưu tập theo mùa dành riêng'],
    },
    {
      label: 'Vận hành cửa hàng',
      title: 'Luồng quản trị tích hợp, sẵn sàng cho demo.',
      copy:
        'Quản lý sản phẩm, người dùng và phân tích đơn hàng từ giao diện quản trị chỉn chu dành cho thuyết trình.',
      points: ['Luồng CRUD sản phẩm', 'UI quản lý đơn hàng', 'Thẻ thống kê doanh thu và người dùng'],
    },
  ];

  const infoCards = [
    {
      icon: 'fa-truck-fast',
      title: 'Giao hàng nhanh',
      copy: 'Giao trong ngày tại một số khu vực và theo dõi vận chuyển toàn cầu cho mọi đơn hàng.',
    },
    {
      icon: 'fa-shield-heart',
      title: 'Cam kết chất lượng',
      copy: 'Đồ thể thao chính hãng từ các thương hiệu uy tín cùng cam kết chất lượng cao cấp.',
    },
    {
      icon: 'fa-headset',
      title: 'Hỗ trợ tận tâm',
      copy: 'Nhận tư vấn về kích cỡ, combo và thiết bị từ đội ngũ hỗ trợ 7 ngày mỗi tuần.',
    },
  ];

  const CATEGORY_LABELS = {
    All: 'Tất cả',
    Football: 'Bóng đá',
    Basketball: 'Bóng rổ',
    Running: 'Chạy bộ',
    Gym: 'Gym',
    Outdoor: 'Ngoài trời',
  };

  const ROLE_LABELS = {
    admin: 'Quản trị viên',
    customer: 'Khách hàng',
  };

  const STATUS_LABELS = {
    Paid: 'Đã thanh toán',
    Fulfilled: 'Đã hoàn tất',
  };

  const BADGE_LABELS = {
    SALE: 'GIẢM GIÁ',
    NEW: 'MỚI',
    Pro: 'PRO',
    Hot: 'Nổi bật',
    COURT: 'SÂN ĐẤU',
    BEST: 'TỐT NHẤT',
    "Runner's Pick": 'Gợi ý cho runner',
    Elite: 'Cao cấp',
    Speed: 'Tốc độ',
    Power: 'Sức mạnh',
    Bestseller: 'Bán chạy',
    Carry: 'Tiện dụng',
    Lift: 'Nâng tạ',
    Trail: 'Đường mòn',
    Adventure: 'Phiêu lưu',
    Premium: 'Cao cấp',
  };

  const API_STATUS_LABELS = {
    'Checking service health...': 'Đang kiểm tra trạng thái dịch vụ...',
    'Store API online': 'API cửa hàng đang hoạt động',
    'API offline mode': 'API đang ở chế độ ngoại tuyến',
    'Store loaded with local fallback': 'Đã tải cửa hàng với dữ liệu dự phòng cục bộ',
  };

  const state = {
    initialized: false,
    loading: true,
    apiStatus: 'Đang kiểm tra trạng thái dịch vụ...',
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
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value || 0);
  }

  function translateCategory(value) {
    return CATEGORY_LABELS[value] || value;
  }

  function translateRole(value) {
    return ROLE_LABELS[value] || value;
  }

  function translateStatus(value) {
    return STATUS_LABELS[value] || value;
  }

  function translateBadge(value) {
    return BADGE_LABELS[value] || value;
  }

  function translateApiStatus(value) {
    return API_STATUS_LABELS[value] || value;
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
      return { valid: false, width: '35%', label: 'Mật khẩu yếu', color: '#fb7185' };
    }
    if (score === 3 || score === 4) {
      return { valid: true, width: '70%', label: 'Đủ mạnh', color: '#f59e0b' };
    }
    return { valid: true, width: '100%', label: 'Mật khẩu rất mạnh', color: '#00ef8a' };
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
    addToast('Đã thêm vào giỏ hàng.', 'success');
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
    addToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'warning');
  }

  function toggleWishlist(productId) {
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((item) => item !== productId);
      addToast('Đã xóa khỏi danh sách yêu thích.', 'warning');
    } else {
      state.wishlist = [...state.wishlist, productId];
      addToast('Đã lưu vào danh sách yêu thích.', 'info');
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
      addToast('Giỏ hàng của bạn đang trống.', 'warning');
      return;
    }

    if (!state.currentUser) {
      state.ui.authOpen = true;
      state.ui.authView = 'login';
      addToast('Vui lòng đăng nhập để hoàn tất thanh toán.', 'info');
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
    addToast('Thanh toán thành công. Đơn hàng đã được lưu!', 'success');
  }

  function handleLogin(form) {
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      addToast('Vui lòng nhập địa chỉ email hợp lệ.', 'danger');
      return;
    }

    const user = state.users.find((item) => item.email.toLowerCase() === email && item.password === password);
    if (!user) {
      addToast('Email hoặc mật khẩu không đúng.', 'danger');
      return;
    }

    state.currentUser = user;
    saveToStorage(STORAGE_KEYS.currentUser, user);
    state.ui.authOpen = false;
    addToast(`Chào mừng quay lại, ${user.name.split(' ')[0]}!`, 'success');
  }

  function handleRegister(form) {
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim().toLowerCase();
    const password = String(form.get('password') || '');
    const confirmPassword = String(form.get('confirmPassword') || '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const strength = getPasswordStrength(password);

    if (!name) {
      addToast('Vui lòng nhập họ và tên.', 'danger');
      return;
    }

    if (!emailRegex.test(email)) {
      addToast('Vui lòng nhập địa chỉ email hợp lệ.', 'danger');
      return;
    }

    if (!strength.valid) {
      addToast('Mật khẩu cần mạnh hơn.', 'danger');
      return;
    }

    if (password !== confirmPassword) {
      addToast('Mật khẩu xác nhận không khớp.', 'danger');
      return;
    }

    if (state.users.some((item) => item.email.toLowerCase() === email)) {
      addToast('Email này đã được đăng ký.', 'warning');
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
    addToast('Tạo tài khoản thành công.', 'success');
  }

  function handleForgotPassword(form) {
    const email = String(form.get('email') || '').trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast('Vui lòng nhập địa chỉ email hợp lệ.', 'danger');
      return;
    }
    addToast(`Hướng dẫn đặt lại mật khẩu đã được gửi tới ${email}.`, 'info');
    state.ui.authView = 'login';
    renderApp();
  }

  function handleNewsletter(form) {
    const email = String(form.get('newsletterEmail') || '').trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      addToast('Vui lòng nhập email hợp lệ để đăng ký bản tin.', 'danger');
      return;
    }
    addToast('Đăng ký nhận tin SPORTX thành công.', 'success');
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
      addToast('Vui lòng điền đầy đủ các trường sản phẩm bắt buộc.', 'danger');
      return;
    }

    const existingIndex = state.products.findIndex((item) => item.id === payload.id);
    if (existingIndex >= 0) {
      state.products[existingIndex] = payload;
      addToast('Cập nhật sản phẩm thành công.', 'success');
    } else {
      state.products.unshift(payload);
      addToast('Thêm sản phẩm thành công.', 'success');
    }

    state.ui.editingProductId = null;
    saveToStorage(STORAGE_KEYS.products, state.products);
    renderApp();
  }

  function deleteProduct(productId) {
    if (!window.confirm('Bạn có chắc muốn xóa sản phẩm này khỏi danh mục?')) return;
    state.products = state.products.filter((item) => item.id !== productId);
    state.cart = state.cart.filter((item) => item.id !== productId);
    state.wishlist = state.wishlist.filter((item) => item !== productId);
    saveToStorage(STORAGE_KEYS.products, state.products);
    saveToStorage(STORAGE_KEYS.cart, state.cart);
    saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
    addToast('Đã xóa sản phẩm.', 'warning');
  }

  function getEditingProduct() {
    return state.products.find((item) => item.id === state.ui.editingProductId) || null;
  }

  function renderTopBar() {
    return `
      <div class="top-status-bar">
        <div class="container d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div class="status-copy">Thiết bị thể thao cao cấp. Cửa hàng trực tuyến, giỏ hàng, xác thực và quản trị đã sẵn sàng.</div>
          <div class="status-pill"><span class="status-dot"></span>${escapeHtml(translateApiStatus(state.apiStatus))}</div>
        </div>
      </div>
    `;
  }

  function renderHeader() {
    const accountLabel = state.currentUser ? state.currentUser.name.split(' ')[0] : 'Tài khoản';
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
                <li class="nav-item"><a class="nav-link active" href="#home">Trang chủ</a></li>
                <li class="nav-item"><a class="nav-link" href="#products">Sản phẩm</a></li>
                <li class="nav-item"><a class="nav-link" href="#categories">Danh mục</a></li>
                <li class="nav-item"><a class="nav-link" href="#new-arrivals">Hàng mới về</a></li>
                <li class="nav-item"><a class="nav-link" href="#sale">Khuyến mãi</a></li>
                <li class="nav-item"><a class="nav-link" href="#contact">Liên hệ</a></li>
              </ul>

              <div class="d-flex flex-column flex-xl-row align-items-stretch align-items-xl-center gap-3">
                <div class="search-wrap">
                  <div class="input-group search-glass">
                    <span class="input-group-text"><i class="fa-solid fa-magnifying-glass"></i></span>
                    <input id="headerSearch" class="form-control" type="search" placeholder="Tìm kiếm sản phẩm thể thao" value="${escapeHtml(state.filters.search)}" />
                  </div>
                </div>
                <button class="icon-action" data-action="open-cart" aria-label="Mở giỏ hàng">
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
              <div class="eyebrow"><i class="fa-solid fa-bolt"></i> cửa hàng thể thao hiệu năng</div>
              <h1 class="hero-title">Tập Hết Mình.<br />Bứt Phá Hết Sức.</h1>
              <p class="hero-description">
                Khám phá trang phục thể thao cao cấp, giày chuyên dụng và phụ kiện hiệu năng dành cho bóng đá, bóng rổ, chạy bộ, gym và hoạt động ngoài trời.
              </p>
              <div class="hero-actions">
                <button class="btn btn-accent" data-action="scroll-section" data-target="products">Mua ngay</button>
                <button class="btn btn-outline-soft" data-action="open-auth" data-view="register">Tham gia thành viên</button>
              </div>
              <div class="hero-metrics">
                <div class="metric-card"><h3>${state.products.length}+</h3><p>Sản phẩm cao cấp</p></div>
                <div class="metric-card"><h3>${getUniqueBrands().length - 1}</h3><p>Thương hiệu chọn lọc</p></div>
                <div class="metric-card"><h3>${state.orders.length}+</h3><p>Đơn hàng đã quản lý</p></div>
              </div>
            </div>
            <div class="glass-panel floating-promo">
              <div class="promo-badge"><i class="fa-solid fa-fire"></i> Bộ sưu tập mới tuần này</div>
              <h4>Combo vận động viên cao cấp giảm đến 20%.</h4>
              <p>Hoàn thiện bộ trang bị tập luyện tại một nơi với thanh toán nhanh, lưu yêu thích và trải nghiệm tối ưu trên di động.</p>
              <div class="benefit-list">
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Sản phẩm bán chạy tuyển chọn từ 5 danh mục</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Giỏ hàng và yêu thích được lưu bằng localStorage</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Luồng đăng nhập, đăng ký và quản trị sẵn sàng cho demo</div>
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
            <div class="eyebrow"><i class="fa-solid fa-layer-group"></i> Danh mục nổi bật</div>
            <h2 class="section-title">Sẵn sàng cho mọi sân chơi.</h2>
            <p class="section-description">Từ cường độ ngày thi đấu đến giai đoạn hồi phục, hãy chọn đúng danh mục lấy cảm hứng từ các thương hiệu thể thao toàn cầu.</p>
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
                        <h3>${escapeHtml(translateCategory(item.name))}</h3>
                        <p>${escapeHtml(item.description)}</p>
                        <button class="btn btn-link p-0 link-arrow" data-action="quick-category" data-category="${escapeHtml(item.name)}">Khám phá ngay <i class="fa-solid fa-arrow-right"></i></button>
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
            <span class="product-badge">${escapeHtml(translateBadge(product.badge))}</span>
            <button class="wishlist-pill ${wishlisted ? 'active' : ''}" data-action="toggle-wishlist" data-id="${product.id}" aria-label="Yêu thích">
              <i class="${wishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
          </div>
          <div class="product-body">
            <div class="product-category"><span>${escapeHtml(translateCategory(product.category))}</span><span>•</span><span>${escapeHtml(product.brand)}</span></div>
            <h3>${escapeHtml(product.name)}</h3>
            <div class="rating-row">
              <div class="rating-stars">${getRatingStars(product.rating)}</div>
              <span>${product.rating.toFixed(1)} • ${product.reviews} đánh giá</span>
            </div>
            <div class="product-price">
              <span class="price-current">${formatCurrency(product.price)}</span>
              <span class="price-old">${formatCurrency(product.originalPrice)}</span>
            </div>
            <div class="product-actions">
              <button class="btn btn-accent flex-grow-1" data-action="add-to-cart" data-id="${product.id}">Thêm vào giỏ</button>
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
            <div class="eyebrow"><i class="fa-solid fa-star"></i> Sản phẩm nổi bật</div>
            <h2 class="section-title">Lựa chọn hiệu năng, tối ưu trải nghiệm mua sắm.</h2>
            <p class="section-description">Tìm kiếm, lọc, sắp xếp, lưu yêu thích và xây dựng giỏ hàng với trải nghiệm thương mại hiện đại, dữ liệu được lưu cục bộ cho bản demo mượt mà.</p>
          </div>

          <div class="glass-panel filters-shell">
            <div class="row g-3">
              <div class="col-12 col-md-6 col-lg-3">
                <label for="categoryFilter">Danh mục</label>
                <select id="categoryFilter" class="sportx-select" data-filter="category">
                  ${getUniqueCategories()
                    .map((category) => `<option value="${escapeHtml(category)}" ${state.filters.category === category ? 'selected' : ''}>${escapeHtml(translateCategory(category))}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-3">
                <label for="brandFilter">Thương hiệu</label>
                <select id="brandFilter" class="sportx-select" data-filter="brand">
                  ${getUniqueBrands()
                    .map((brand) => `<option value="${escapeHtml(brand)}" ${state.filters.brand === brand ? 'selected' : ''}>${state.filters.brand === brand ? escapeHtml(brand) : escapeHtml(brand)}</option>`)
                    .join('')}
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-2">
                <label for="priceFilter">Khoảng giá</label>
                <select id="priceFilter" class="sportx-select" data-filter="price">
                  <option value="All" ${state.filters.price === 'All' ? 'selected' : ''}>Tất cả</option>
                  <option value="under-75" ${state.filters.price === 'under-75' ? 'selected' : ''}>Dưới 75 USD</option>
                  <option value="75-150" ${state.filters.price === '75-150' ? 'selected' : ''}>75 - 150 USD</option>
                  <option value="150-220" ${state.filters.price === '150-220' ? 'selected' : ''}>150 - 220 USD</option>
                  <option value="220-plus" ${state.filters.price === '220-plus' ? 'selected' : ''}>Trên 220 USD</option>
                </select>
              </div>
              <div class="col-12 col-md-6 col-lg-2">
                <label for="ratingFilter">Đánh giá</label>
                <select id="ratingFilter" class="sportx-select" data-filter="rating">
                  <option value="All" ${state.filters.rating === 'All' ? 'selected' : ''}>Tất cả</option>
                  <option value="4" ${state.filters.rating === '4' ? 'selected' : ''}>4.0+</option>
                  <option value="4.5" ${state.filters.rating === '4.5' ? 'selected' : ''}>4.5+</option>
                  <option value="4.8" ${state.filters.rating === '4.8' ? 'selected' : ''}>4.8+</option>
                </select>
              </div>
              <div class="col-12 col-lg-2">
                <label for="sortFilter">Sắp xếp theo</label>
                <select id="sortFilter" class="sportx-select" data-filter="sort">
                  <option value="featured" ${state.filters.sort === 'featured' ? 'selected' : ''}>Nổi bật</option>
                  <option value="newest" ${state.filters.sort === 'newest' ? 'selected' : ''}>Mới nhất</option>
                  <option value="price-low" ${state.filters.sort === 'price-low' ? 'selected' : ''}>Giá: thấp đến cao</option>
                  <option value="price-high" ${state.filters.sort === 'price-high' ? 'selected' : ''}>Giá: cao đến thấp</option>
                  <option value="rating" ${state.filters.sort === 'rating' ? 'selected' : ''}>Đánh giá</option>
                </select>
              </div>
            </div>
            <div class="filter-chip-row">
              ${categoryShowcase
                .map(
                  (item) => `
                    <button class="filter-chip ${state.filters.category === item.name ? 'active' : ''}" data-action="quick-category" data-category="${escapeHtml(item.name)}">${escapeHtml(translateCategory(item.name))}</button>
                  `
                )
                .join('')}
              <button class="filter-chip" data-action="clear-filters">Đặt lại bộ lọc</button>
            </div>
          </div>

          <div class="products-meta-bar">
            <div>
              <strong>${filteredProducts.length}</strong> sản phẩm phù hợp với bộ lọc của bạn.
            </div>
            <div class="product-meta">Yêu thích đã lưu: ${state.wishlist.length} sản phẩm</div>
          </div>

          <div class="row g-4">
            ${filteredProducts.length
              ? filteredProducts.map((product) => renderProductCard(product)).join('')
              : `
                <div class="col-12">
                  <div class="empty-state">
                    <h3>Không tìm thấy sản phẩm</h3>
                    <p>Hãy thử danh mục, thương hiệu hoặc mức giá khác để khám phá thêm nhiều sản phẩm thể thao cao cấp.</p>
                    <button class="btn btn-outline-soft mt-3" data-action="clear-filters">Đặt lại bộ lọc</button>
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
                <div class="eyebrow"><i class="fa-solid fa-bolt-lightning"></i> Khuyến mãi theo mùa</div>
                <h3>Trọn bộ cao cấp. Giá tốt hơn. Không thỏa hiệp.</h3>
                <p>Hoàn thiện bộ thi đấu và tập luyện với ưu đãi độc quyền cho giày, trang phục và phụ kiện hiệu năng.</p>
              </div>
              <div class="col-lg-4 text-lg-end">
                <button class="btn btn-accent" data-action="scroll-section" data-target="products">Xem ưu đãi</button>
              </div>
            </div>
          </div>

          <div class="section-heading">
            <div class="eyebrow"><i class="fa-solid fa-sparkles"></i> Hàng mới về</div>
            <h2 class="section-title">Sản phẩm mới tuần này.</h2>
            <p class="section-description">Khu vực này làm nổi bật các bổ sung mới nhất trong danh mục và những sản phẩm theo xu hướng.</p>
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
                <p>Trải nghiệm mua sắm thể thao cao cấp với giao diện đáp ứng, giỏ hàng được lưu và quản trị sẵn sàng cho demo.</p>
                <div class="social-row">
                  <a href="#"><i class="fa-brands fa-instagram"></i></a>
                  <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                  <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                  <a href="#"><i class="fa-brands fa-youtube"></i></a>
                </div>
              </div>
              <div class="col-12 col-md-6 col-lg-3">
                <h4>Liên kết nhanh</h4>
                <div class="quick-links mt-3">
                  <a href="#home">Trang chủ</a>
                  <a href="#products">Sản phẩm</a>
                  <a href="#categories">Danh mục</a>
                  <a href="#new-arrivals">Hàng mới về</a>
                  <a href="#contact">Liên hệ</a>
                </div>
              </div>
              <div class="col-12 col-md-6 col-lg-5">
                <h4>Bản tin</h4>
                <p class="mt-3">Đăng ký nhận email từ SPORTX để cập nhật sản phẩm mới hằng tuần, thông báo giảm giá giới hạn và cẩm nang trang bị thể thao.</p>
                <form id="newsletterForm" class="newsletter-row mt-3">
                  <input class="sportx-input flex-grow-1" type="email" name="newsletterEmail" placeholder="Nhập email của bạn" />
                  <button class="btn btn-accent" type="submit">Đăng ký</button>
                </form>
              </div>
            </div>
            <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
              <span>© 2026 SPORTX. Thiết kế cho các bản demo thương mại thể thao cao cấp.</span>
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
              <div class="eyebrow mb-2"><i class="fa-solid fa-bag-shopping"></i> Giỏ hàng</div>
              <h3 class="m-0">${getCartCount()} sản phẩm</h3>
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
                          <div class="product-meta mb-2">${escapeHtml(translateCategory(item.category))} • ${escapeHtml(item.brand)}</div>
                          <div class="d-flex justify-content-between align-items-center gap-3 flex-wrap">
                            <div class="qty-stepper">
                              <button data-action="qty-minus" data-id="${item.id}">-</button>
                              <span>${item.quantity}</span>
                              <button data-action="qty-plus" data-id="${item.id}">+</button>
                            </div>
                            <strong>${formatCurrency(item.price * item.quantity)}</strong>
                          </div>
                          <button class="btn btn-link p-0 mt-2 text-danger" data-action="remove-cart-item" data-id="${item.id}">Xóa</button>
                        </div>
                      </div>
                    `
                  )
                  .join('')
              : `
                <div class="empty-state">
                  <h3>Giỏ hàng của bạn đang trống</h3>
                  <p>Hãy thêm sản phẩm hiệu năng để xem tóm tắt giỏ hàng tại đây.</p>
                </div>
              `}
          </div>
          <div class="panel-footer">
            <div class="summary-row"><span>Tạm tính</span><strong>${formatCurrency(getCartSubtotal())}</strong></div>
            <div class="summary-row"><span>Vận chuyển</span><strong>${formatCurrency(getShippingFee())}</strong></div>
            <div class="summary-row total"><span>Tổng cộng</span><strong>${formatCurrency(getCartTotal())}</strong></div>
            <button class="btn btn-accent w-100 mt-3" data-action="checkout">Thanh toán</button>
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
                  <div class="eyebrow"><i class="fa-regular fa-user"></i> Tài khoản</div>
                  <h3>Xin chào, ${escapeHtml(currentUser.name)}</h3>
                  <p class="auth-side p-0 mb-0">Đăng nhập với ${escapeHtml(currentUser.email)}</p>
                </div>
                <button class="close-panel-btn" data-action="close-auth"><i class="fa-solid fa-xmark"></i></button>
              </div>
              <div class="row g-3 mb-4">
                <div class="col-md-4"><div class="info-card"><h4>${translateRole(currentUser.role)}</h4><p>Vai trò</p></div></div>
                <div class="col-md-4"><div class="info-card"><h4>${state.orders.length}</h4><p>Đơn đã theo dõi</p></div></div>
                <div class="col-md-4"><div class="info-card"><h4>${state.wishlist.length}</h4><p>Sản phẩm yêu thích</p></div></div>
              </div>
              <div class="d-flex flex-wrap gap-3">
                ${currentUser.role === 'admin' ? '<button class="btn btn-accent" data-action="open-admin">Mở trang quản trị</button>' : ''}
                <button class="btn btn-outline-soft" data-action="logout">Đăng xuất</button>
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
              <div class="eyebrow"><i class="fa-solid fa-medal"></i> Quyền lợi thành viên</div>
              <h2 class="section-title mb-3">Tham gia câu lạc bộ vận động viên cao cấp.</h2>
              <p>Đăng nhập để lưu giỏ hàng, tạo danh sách yêu thích và quản lý trải nghiệm cửa hàng SPORTX sẵn sàng cho demo.</p>
              <div class="benefit-list mt-4">
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Giỏ hàng và danh sách yêu thích được lưu lại</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Giao diện xác thực đăng ký và quên mật khẩu</div>
                <div class="benefit-item"><i class="fa-solid fa-check"></i> Quyền truy cập quản trị cho tài khoản mẫu</div>
              </div>
              <div class="mt-4 pt-2">
                <small class="text-uppercase text-secondary">Tài khoản demo</small>
                <div class="mt-2">Quản trị: admin@sportx.com / Admin@123</div>
                <div>Thành viên: member@sportx.com / Member@123</div>
              </div>
            </div>
            <div class="auth-main">
              <div class="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <div class="eyebrow"><i class="fa-solid fa-lock"></i> Xác thực</div>
                  <h3 class="mb-1">Giao diện truy cập an toàn</h3>
                  <p class="auth-side p-0 mb-0">Kiểm tra email, độ mạnh mật khẩu và trải nghiệm quên mật khẩu.</p>
                </div>
                <button class="close-panel-btn" data-action="close-auth"><i class="fa-solid fa-xmark"></i></button>
              </div>

              <div class="auth-tabs">
                <button class="tab-btn ${state.ui.authView === 'login' ? 'active' : ''}" data-action="switch-auth-view" data-view="login">Đăng nhập</button>
                <button class="tab-btn ${state.ui.authView === 'register' ? 'active' : ''}" data-action="switch-auth-view" data-view="register">Đăng ký</button>
                <button class="tab-btn ${state.ui.authView === 'forgot' ? 'active' : ''}" data-action="switch-auth-view" data-view="forgot">Quên mật khẩu</button>
              </div>

              ${state.ui.authView === 'login'
                ? `
                  <form id="loginForm">
                    <input class="sportx-input" type="email" name="email" placeholder="Địa chỉ email" />
                    <input class="sportx-input" type="password" name="password" placeholder="Mật khẩu" />
                    <button class="btn btn-accent w-100" type="submit">Đăng nhập</button>
                  </form>
                `
                : ''}

              ${state.ui.authView === 'register'
                ? `
                  <form id="registerForm">
                    <input class="sportx-input" type="text" name="name" placeholder="Họ và tên" />
                    <input class="sportx-input" type="email" name="email" placeholder="Địa chỉ email" />
                    <input id="registerPassword" class="sportx-input" type="password" name="password" placeholder="Mật khẩu" />
                    <div>
                      <div class="strength-meter"><span id="passwordStrengthFill" style="width:${passwordStrength.width};background:${passwordStrength.color}"></span></div>
                      <small id="passwordStrengthText" style="color:${passwordStrength.color}">${passwordStrength.label}</small>
                    </div>
                    <input class="sportx-input" type="password" name="confirmPassword" placeholder="Xác nhận mật khẩu" />
                    <button class="btn btn-accent w-100" type="submit">Tạo tài khoản</button>
                  </form>
                `
                : ''}

              ${state.ui.authView === 'forgot'
                ? `
                  <form id="forgotForm">
                    <input class="sportx-input" type="email" name="email" placeholder="Địa chỉ email" />
                    <button class="btn btn-accent w-100" type="submit">Gửi liên kết đặt lại</button>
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
            <h3>Cần quyền quản trị</h3>
            <p class="empty-state p-0 border-0 bg-transparent">Hãy đăng nhập bằng tài khoản quản trị mẫu để quản lý sản phẩm, đơn hàng và người dùng.</p>
            <div class="d-flex justify-content-center gap-3">
              <button class="btn btn-outline-soft" data-action="close-admin">Đóng</button>
              <button class="btn btn-accent" data-action="open-auth" data-view="login">Đăng nhập quản trị</button>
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
                  <div class="eyebrow"><i class="fa-solid fa-chart-line"></i> Quản trị</div>
                  <h3 class="mb-0">Bảng điều khiển</h3>
                </div>
                <button class="close-panel-btn" data-action="close-admin"><i class="fa-solid fa-xmark"></i></button>
              </div>
              <div class="admin-tabs flex-column">
                <button class="tab-btn ${state.ui.adminView === 'products' ? 'active' : ''}" data-action="switch-admin-view" data-view="products">Sản phẩm</button>
                <button class="tab-btn ${state.ui.adminView === 'orders' ? 'active' : ''}" data-action="switch-admin-view" data-view="orders">Đơn hàng</button>
                <button class="tab-btn ${state.ui.adminView === 'users' ? 'active' : ''}" data-action="switch-admin-view" data-view="users">Người dùng</button>
                <button class="tab-btn ${state.ui.adminView === 'analytics' ? 'active' : ''}" data-action="switch-admin-view" data-view="analytics">Phân tích</button>
              </div>
              <div class="mt-4 admin-subtle">Doanh thu ghi nhận: <strong class="text-white">${formatCurrency(totalRevenue)}</strong></div>
            </aside>
            <section class="admin-content">
              <div class="analytics-grid">
                <div class="analytics-card"><small>Sản phẩm</small><h4>${state.products.length}</h4></div>
                <div class="analytics-card"><small>Đơn hàng</small><h4>${state.orders.length}</h4></div>
                <div class="analytics-card"><small>Người dùng</small><h4>${state.users.length}</h4></div>
                <div class="analytics-card"><small>Doanh thu</small><h4>${formatCurrency(totalRevenue)}</h4></div>
              </div>

              ${state.ui.adminView === 'products'
                ? `
                  <div class="row g-4">
                    <div class="col-lg-5">
                      <div class="info-card">
                        <h3>${editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm'}</h3>
                        <p class="admin-subtle">Tạo mới hoặc cập nhật thẻ sản phẩm cho cửa hàng.</p>
                        <form id="productForm" class="admin-form mt-3">
                          <input type="hidden" name="productId" value="${editingProduct ? editingProduct.id : ''}" />
                          <input class="sportx-input" name="name" placeholder="Tên sản phẩm" value="${escapeHtml(editingProduct?.name || '')}" />
                          <input class="sportx-input" name="category" placeholder="Danh mục" value="${escapeHtml(editingProduct?.category || '')}" />
                          <input class="sportx-input" name="brand" placeholder="Thương hiệu" value="${escapeHtml(editingProduct?.brand || '')}" />
                          <div class="row g-3">
                            <div class="col-6"><input class="sportx-input" name="price" type="number" step="0.01" placeholder="Giá bán" value="${editingProduct?.price || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="originalPrice" type="number" step="0.01" placeholder="Giá gốc" value="${editingProduct?.originalPrice || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="rating" type="number" step="0.1" min="0" max="5" placeholder="Đánh giá" value="${editingProduct?.rating || ''}" /></div>
                            <div class="col-6"><input class="sportx-input" name="reviews" type="number" placeholder="Số đánh giá" value="${editingProduct?.reviews || ''}" /></div>
                          </div>
                          <input class="sportx-input" name="badge" placeholder="Nhãn" value="${escapeHtml(editingProduct?.badge || '')}" />
                          <input class="sportx-input" name="image" placeholder="URL hình ảnh" value="${escapeHtml(editingProduct?.image || '')}" />
                          <div class="d-flex gap-3 flex-wrap">
                            <button class="btn btn-accent" type="submit">${editingProduct ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm'}</button>
                            <button class="btn btn-outline-soft" type="button" data-action="reset-product-form">Xóa trắng</button>
                          </div>
                        </form>
                      </div>
                    </div>
                    <div class="col-lg-7">
                      <div class="info-card">
                        <h3>Quản lý danh mục</h3>
                        <div class="data-table-wrap mt-3">
                          <table class="sportx-table">
                            <thead>
                              <tr><th>Sản phẩm</th><th>Thương hiệu</th><th>Giá</th><th>Hành động</th></tr>
                            </thead>
                            <tbody>
                              ${state.products
                                .map(
                                  (product) => `
                                    <tr>
                                      <td>
                                        <strong>${escapeHtml(product.name)}</strong><br />
                                        <small class="text-secondary">${escapeHtml(translateCategory(product.category))}</small>
                                      </td>
                                      <td>${escapeHtml(product.brand)}</td>
                                      <td>${formatCurrency(product.price)}</td>
                                      <td>
                                        <div class="table-actions">
                                          <button class="btn btn-soft btn-sm" data-action="edit-product" data-id="${product.id}">Sửa</button>
                                          <button class="btn btn-outline-soft btn-sm" data-action="delete-product" data-id="${product.id}">Xóa</button>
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
                    <h3>Quản lý đơn hàng</h3>
                    <div class="data-table-wrap mt-3">
                      <table class="sportx-table">
                        <thead>
                          <tr><th>Mã đơn hàng</th><th>Khách hàng</th><th>Email</th><th>Trạng thái</th><th>Tổng tiền</th><th>Ngày</th></tr>
                        </thead>
                        <tbody>
                          ${state.orders
                            .map(
                              (order) => `
                                <tr>
                                  <td>${escapeHtml(order.id)}</td>
                                  <td>${escapeHtml(order.customer)}</td>
                                  <td>${escapeHtml(order.email)}</td>
                                  <td><span class="mini-tag">${escapeHtml(translateStatus(order.status))}</span></td>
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
                    <h3>Quản lý người dùng</h3>
                    <div class="data-table-wrap mt-3">
                      <table class="sportx-table">
                        <thead>
                          <tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Ngày tham gia</th></tr>
                        </thead>
                        <tbody>
                          ${state.users
                            .map(
                              (user) => `
                                <tr>
                                  <td>${escapeHtml(user.name)}</td>
                                  <td>${escapeHtml(user.email)}</td>
                                  <td><span class="mini-tag">${escapeHtml(translateRole(user.role))}</span></td>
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
                        <h3>Thống kê danh mục</h3>
                        <p class="admin-subtle">Cơ cấu danh mục trong cửa hàng hiện tại của bạn.</p>
                        <div class="mt-4 d-grid gap-3">
                          ${getUniqueCategories()
                            .filter((category) => category !== 'All')
                            .map((category) => {
                              const count = state.products.filter((item) => item.category === category).length;
                              return `<div class="d-flex justify-content-between"><span>${escapeHtml(translateCategory(category))}</span><strong>${count}</strong></div>`;
                            })
                            .join('')}
                        </div>
                      </div>
                    </div>
                    <div class="col-lg-6">
                      <div class="info-card">
                        <h3>Tổng quan tương tác</h3>
                        <p class="admin-subtle">Lượt lưu yêu thích, giá trị đơn hàng trung bình và số lượng người dùng hoạt động.</p>
                        <div class="mt-4 d-grid gap-3">
                          <div class="d-flex justify-content-between"><span>Lượt lưu yêu thích</span><strong>${state.wishlist.length}</strong></div>
                          <div class="d-flex justify-content-between"><span>Giá trị đơn hàng trung bình</span><strong>${formatCurrency(state.orders.length ? totalRevenue / state.orders.length : 0)}</strong></div>
                          <div class="d-flex justify-content-between"><span>Người dùng đã đăng ký</span><strong>${state.users.length}</strong></div>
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
          <p>Đang tải cửa hàng thể thao SPORTX...</p>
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
        addToast('Đăng xuất thành công.', 'info');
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
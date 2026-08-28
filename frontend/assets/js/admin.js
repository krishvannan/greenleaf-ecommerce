// GreenLeaf Botanical Admin Dashboard Controller

const ADMIN_KEY = {
  products: "greenleaf_admin_products",
  orders: "greenleaf_orders",
};

function getAdminProducts() {
  let p = get(ADMIN_KEY.products, null);
  if (!p || !p.length) {
    p = typeof PRODUCTS !== "undefined" ? JSON.parse(JSON.stringify(PRODUCTS)) : [];
    p = p.map((item, idx) => ({
      ...item,
      stock: item.stock || [15, 8, 22, 5, 18, 12, 3, 25][idx % 8],
      status: item.status || "active",
    }));
    set(ADMIN_KEY.products, p);
  }
  return p;
}

function getAdminOrders() {
  let orders = get(ADMIN_KEY.orders, []);
  if (!orders || !orders.length) {
    orders = [
      {
        id: "ORD-8041",
        customer: "Ananya Sharma",
        email: "ananya.s@example.com",
        date: "28 Aug 2026, 04:30 PM",
        items: [{ id: "p1", qty: 1 }, { id: "p4", qty: 2 }],
        total: 1097,
        status: "Processing",
      },
      {
        id: "ORD-8040",
        customer: "Rahul Verma",
        email: "rahul.v@example.com",
        date: "28 Aug 2026, 02:15 PM",
        items: [{ id: "p3", qty: 1 }],
        total: 799,
        status: "Shipped",
      },
      {
        id: "ORD-8039",
        customer: "Pooja Patel",
        email: "pooja.p@example.com",
        date: "27 Aug 2026, 11:20 AM",
        items: [{ id: "p2", qty: 2 }, { id: "p7", qty: 1 }],
        total: 1047,
        status: "Delivered",
      },
      {
        id: "ORD-8038",
        customer: "Kiran Rao",
        email: "kiran.r@example.com",
        date: "26 Aug 2026, 06:45 PM",
        items: [{ id: "p5", qty: 1 }],
        total: 349,
        status: "Delivered",
      },
    ];
    set(ADMIN_KEY.orders, orders);
  }
  return orders;
}

function checkAdminAuth() {
  const u = get(KEY.current, null);
  if (!u || (u.role !== "admin" && u.email !== "admin@greenleaf.com")) {
    const root = document.getElementById("adminRoot");
    if (root) {
      root.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;background:var(--bg-ivory);padding:20px">
          <div class="panel" style="max-width:480px;text-align:center;padding:40px 32px">
            <div style="width:60px;height:60px;border-radius:50%;background:var(--surface-mint);color:var(--green-primary);display:flex;align-items:center;justify-content:center;margin:0 auto 18px;border:1px solid var(--surface-mint-border)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:30px;height:30px"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
            </div>
            <span class="eyebrow">ADMIN ACCESS REQUIRED</span>
            <h2 style="margin:8px 0 10px;font-size:1.6rem">Administrator Sign In</h2>
            <p class="muted" style="margin-bottom:24px;font-size:0.9rem">You must be signed in with administrator privileges to access the GreenLeaf Admin Dashboard.</p>
            <a href="login.html" class="btn btn-primary btn-block" style="margin-bottom:12px">Go to Sign In Page</a>
            <button class="btn btn-block" style="background:var(--surface-mint);color:var(--green-primary);border:1px solid var(--surface-mint-border)" onclick="loginAsDemoAdmin()">1-Click Sign In as Admin</button>
          </div>
        </div>`;
    }
    return false;
  }
  return true;
}

function loginAsDemoAdmin() {
  set(KEY.current, {
    name: "Botanical Admin",
    email: "admin@greenleaf.com",
    phone: "+91 98765 43210",
    role: "admin",
  });
  location.reload();
}

function initAdmin() {
  if (!checkAdminAuth()) return;
  renderAdminLayout();
  switchAdminTab("overview");
}

function renderAdminLayout() {
  const u = get(KEY.current, { name: "Botanical Admin", email: "admin@greenleaf.com" });
  const root = document.getElementById("adminRoot");
  if (!root) return;

  root.innerHTML = `
    <div class="admin-layout">
      <!-- Sidebar -->
      <aside class="admin-sidebar">
        <a class="admin-brand" href="admin.html">
          <div class="admin-brand-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
            </svg>
          </div>
          <div class="admin-brand-text">
            <h2>GreenLeaf</h2>
            <span>Admin Console</span>
          </div>
        </a>

        <nav class="admin-nav">
          <a class="admin-nav-item active" data-tab="overview" onclick="switchAdminTab('overview')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Dashboard Overview
          </a>
          <a class="admin-nav-item" data-tab="plants" onclick="switchAdminTab('plants')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path><path d="M12 22V8"></path><path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path></svg>
            Plant Inventory
          </a>
          <a class="admin-nav-item" data-tab="orders" onclick="switchAdminTab('orders')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            Orders & Sales
          </a>
          <a class="admin-nav-item" data-tab="customers" onclick="switchAdminTab('customers')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Customers
          </a>
          <a class="admin-nav-item" data-tab="categories" onclick="switchAdminTab('categories')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            Categories
          </a>
        </nav>

        <div class="admin-sidebar-footer">
          <a href="plants.html" class="btn btn-block" style="background:var(--surface-mint);color:var(--green-primary);border:1px solid var(--surface-mint-border);font-size:0.82rem;text-align:center;text-decoration:none;padding:8px">
            ← View Live Store
          </a>
          <div class="admin-user-pill">
            <div class="admin-user-avatar">A</div>
            <div class="admin-user-info">
              <div class="admin-user-name">${u.name}</div>
              <div class="admin-user-role">Store Administrator</div>
            </div>
            <button onclick="adminLogout()" title="Logout" style="background:none;border:none;color:var(--text-muted);cursor:pointer;padding:4px">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main View Container -->
      <main class="admin-main" id="adminTabContent">
        <!-- Injected dynamically -->
      </main>
    </div>

    <!-- Plant Add/Edit Modal -->
    <div class="admin-modal-backdrop" id="plantModalBackdrop">
      <div class="admin-modal">
        <div class="admin-modal-head">
          <h3 id="modalTitle">Add Botanical Plant</h3>
          <button class="admin-modal-close" onclick="closePlantModal()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <form id="plantForm" onsubmit="savePlant(event)">
          <input type="hidden" id="plantFormId" />
          <div class="form-group">
            <label>Plant Name</label>
            <input class="field" id="plantFormName" required placeholder="e.g. Fiddle Leaf Fig" />
          </div>
          <div class="form-group">
            <label>Category</label>
            <select class="field" id="plantFormCategory" required>
              <option value="Indoor Plants">Indoor Plants</option>
              <option value="Outdoor Plants">Outdoor Plants</option>
              <option value="Flowering Plants">Flowering Plants</option>
              <option value="Succulents">Succulents</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <div class="form-group">
              <label>Price (₹)</label>
              <input class="field" type="number" id="plantFormPrice" required min="1" placeholder="399" />
            </div>
            <div class="form-group">
              <label>Original Price (₹)</label>
              <input class="field" type="number" id="plantFormOrigPrice" required min="1" placeholder="599" />
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
            <div class="form-group">
              <label>Stock Quantity</label>
              <input class="field" type="number" id="plantFormStock" required min="0" placeholder="15" />
            </div>
            <div class="form-group">
              <label>Rating Score</label>
              <input class="field" type="number" step="0.1" id="plantFormRating" min="1" max="5" placeholder="4.8" />
            </div>
          </div>
          <div class="form-group">
            <label>Description</label>
            <textarea class="field" id="plantFormDesc" rows="3" placeholder="Plant description and care tips..."></textarea>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:20px">
            <button type="button" class="btn" style="background:#e2e8f0;color:#1e293b" onclick="closePlantModal()">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Plant</button>
          </div>
        </form>
      </div>
    </div>`;
}

function switchAdminTab(tabName) {
  document.querySelectorAll(".admin-nav-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === tabName);
  });

  const container = document.getElementById("adminTabContent");
  if (!container) return;

  switch (tabName) {
    case "overview":
      renderOverviewTab(container);
      break;
    case "plants":
      renderPlantsTab(container);
      break;
    case "orders":
      renderOrdersTab(container);
      break;
    case "customers":
      renderCustomersTab(container);
      break;
    case "categories":
      renderCategoriesTab(container);
      break;
  }
}

function renderOverviewTab(container) {
  const products = getAdminProducts();
  const orders = getAdminOrders();
  const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const lowStockCount = products.filter((p) => p.stock <= 5).length;

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-page-title">
        <h1>Dashboard Overview</h1>
        <p>Live metrics and performance snapshot for GreenLeaf Botanical Boutique.</p>
      </div>
      <div class="admin-topbar-actions">
        <button class="btn btn-primary" onclick="openAddPlantModal()">+ Add Plant</button>
      </div>
    </div>

    <!-- Stat Cards -->
    <div class="admin-stats-grid">
      <div class="stat-card">
        <div>
          <div class="stat-label">Total Sales</div>
          <div class="stat-value">${money(totalSales)}</div>
          <div class="stat-change">↑ 18.4% this month</div>
        </div>
        <div class="stat-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
      </div>

      <div class="stat-card">
        <div>
          <div class="stat-label">Total Orders</div>
          <div class="stat-value">${orders.length}</div>
          <div class="stat-change">↑ 12 new orders</div>
        </div>
        <div class="stat-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
        </div>
      </div>

      <div class="stat-card">
        <div>
          <div class="stat-label">Botanical Plants</div>
          <div class="stat-value">${products.length}</div>
          <div class="stat-change" style="color:var(--green-sage)">Across 4 categories</div>
        </div>
        <div class="stat-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12A10 10 0 0 1 12 2Z"></path><path d="M12 22V8"></path><path d="M12 8c0-3 3-5 5-5 0 2-2 5-5 5Z"></path></svg>
        </div>
      </div>

      <div class="stat-card">
        <div>
          <div class="stat-label">Low Stock Alerts</div>
          <div class="stat-value" style="color:${lowStockCount > 0 ? "#B45309" : "var(--green-primary)"}">${lowStockCount}</div>
          <div class="stat-change" style="color:${lowStockCount > 0 ? "#B45309" : "var(--green-accent)"}">${lowStockCount > 0 ? "Attention required" : "Inventory healthy"}</div>
        </div>
        <div class="stat-icon-wrap" style="background:${lowStockCount > 0 ? "#FEF3C7" : "var(--surface-mint)"};color:${lowStockCount > 0 ? "#B45309" : "var(--green-primary)"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        </div>
      </div>
    </div>

    <!-- Recent Orders Table -->
    <div class="admin-card">
      <div class="admin-card-head">
        <h2>Recent Customer Orders</h2>
        <button class="table-btn" onclick="switchAdminTab('orders')">View All Orders →</button>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${orders.slice(0, 4).map((o) => `
              <tr>
                <td><b>#${o.id}</b></td>
                <td>
                  <div style="font-weight:700">${o.customer}</div>
                  <div style="font-size:0.75rem;color:var(--text-muted)">${o.email}</div>
                </td>
                <td>${o.date}</td>
                <td>${o.items.length} items</td>
                <td><b>${money(o.total)}</b></td>
                <td>
                  <span class="badge-status badge-${o.status.toLowerCase()}">${o.status}</span>
                </td>
                <td>
                  <button class="table-btn" onclick="switchAdminTab('orders')">Manage</button>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderPlantsTab(container) {
  const products = getAdminProducts();

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-page-title">
        <h1>Botanical Plant Inventory</h1>
        <p>Manage plant stock, prices, descriptions, and categories.</p>
      </div>
      <div class="admin-topbar-actions">
        <button class="btn btn-primary" onclick="openAddPlantModal()">+ Add New Plant</button>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-head">
        <h2>All Plants (${products.length})</h2>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Plant Specimen</th>
              <th>Category</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Rating</th>
              <th>Stock Level</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${products.map((p) => {
              const imgSrc = p.images?.main || p.image;
              const isLow = p.stock <= 5;
              return `
                <tr>
                  <td>
                    <div class="plant-cell">
                      <img class="plant-thumb" src="${imgSrc}" alt="${p.name}">
                      <div>
                        <div class="plant-name-text">${p.name}</div>
                        <div class="plant-id-text">ID: ${p.id}</div>
                      </div>
                    </div>
                  </td>
                  <td><span style="font-weight:700;color:var(--green-sage);font-size:0.8rem;text-transform:uppercase">${p.category}</span></td>
                  <td><b>${money(p.price)}</b></td>
                  <td><span class="badge-status" style="background:var(--surface-mint);color:var(--green-accent)">${discount(p)}% OFF</span></td>
                  <td>⭐ ${p.rating}</td>
                  <td>
                    <span class="badge-status ${isLow ? "badge-lowstock" : "badge-instock"}">
                      ${p.stock} units ${isLow ? "(Low)" : ""}
                    </span>
                  </td>
                  <td>
                    <div style="display:flex;gap:6px">
                      <button class="table-btn" onclick="openEditPlantModal('${p.id}')">Edit</button>
                      <button class="table-btn table-btn-danger" onclick="deletePlant('${p.id}')">Delete</button>
                    </div>
                  </td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderOrdersTab(container) {
  const orders = getAdminOrders();

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-page-title">
        <h1>Customer Orders & Fulfillment</h1>
        <p>View order details and update fulfillment status in real time.</p>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-head">
        <h2>Orders Management (${orders.length})</h2>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer Details</th>
              <th>Date Placed</th>
              <th>Items Ordered</th>
              <th>Total</th>
              <th>Current Status</th>
              <th>Update Status</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map((o) => `
              <tr>
                <td><b>#${o.id}</b></td>
                <td>
                  <div style="font-weight:700">${o.customer}</div>
                  <div style="font-size:0.75rem;color:var(--text-muted)">${o.email}</div>
                </td>
                <td>${o.date}</td>
                <td>
                  ${o.items.map((i) => {
                    const p = typeof product === "function" ? product(i.id) : null;
                    return `<div style="font-size:0.82rem">${p ? p.name : i.id} × ${i.qty}</div>`;
                  }).join("")}
                </td>
                <td><b>${money(o.total)}</b></td>
                <td>
                  <span class="badge-status badge-${o.status.toLowerCase()}">${o.status}</span>
                </td>
                <td>
                  <select class="table-btn" onchange="updateOrderStatus('${o.id}', this.value)">
                    <option value="Processing" ${o.status === "Processing" ? "selected" : ""}>Processing</option>
                    <option value="Shipped" ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
                    <option value="Delivered" ${o.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Cancelled" ${o.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                  </select>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderCustomersTab(container) {
  const users = get(KEY.users, []);
  const allUsers = [
    { name: "Botanical Admin", email: "admin@greenleaf.com", role: "admin", phone: "+91 98765 43210" },
    { name: "Ananya Sharma", email: "ananya.s@example.com", role: "customer", phone: "+91 98111 22334" },
    { name: "Rahul Verma", email: "rahul.v@example.com", role: "customer", phone: "+91 98222 33445" },
    { name: "Pooja Patel", email: "pooja.p@example.com", role: "customer", phone: "+91 98333 44556" },
    ...users.filter(u => u.email !== "admin@greenleaf.com"),
  ];

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-page-title">
        <h1>Registered Customers</h1>
        <p>View user accounts, contact details, and platform access roles.</p>
      </div>
    </div>

    <div class="admin-card">
      <div class="admin-card-head">
        <h2>Customer Accounts (${allUsers.length})</h2>
      </div>
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead>
            <tr>
              <th>User Name</th>
              <th>Email Address</th>
              <th>Phone</th>
              <th>Account Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${allUsers.map((u) => `
              <tr>
                <td><b>${u.name}</b></td>
                <td>${u.email}</td>
                <td>${u.phone || "—"}</td>
                <td>
                  <span class="badge-status" style="background:${u.role === "admin" ? "var(--surface-mint)" : "#f1f5f9"};color:${u.role === "admin" ? "var(--green-primary)" : "#475569"}">
                    ${u.role === "admin" ? "👑 Administrator" : "Customer"}
                  </span>
                </td>
                <td><span class="badge-status badge-instock">Active</span></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>`;
}

function renderCategoriesTab(container) {
  const cats = [
    { name: "Indoor Plants", count: 2, image: "assets/images/categories/indoor.jpg", desc: "Air-purifying foliage suited for low-to-medium ambient light." },
    { name: "Outdoor Plants", count: 2, image: "assets/images/categories/outdoor.jpg", desc: "Sun-loving hardy outdoor shrubs and landscape specimens." },
    { name: "Flowering Plants", count: 2, image: "assets/images/categories/flowering.jpg", desc: "Vibrant blooming botanical varieties for year-round color." },
    { name: "Succulents", count: 2, image: "assets/images/categories/succulents.jpg", desc: "Drought-resistant architectural desert plants with low water needs." },
  ];

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-page-title">
        <h1>Botanical Categories</h1>
        <p>Manage and organize plant collections across the boutique.</p>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(2, 1fr);gap:20px">
      ${cats.map((c) => `
        <div class="admin-card" style="margin-bottom:0;display:flex;gap:18px;align-items:center">
          <img src="${c.image}" alt="${c.name}" style="width:80px;height:80px;border-radius:var(--radius-md);object-fit:cover;border:1px solid var(--border-subtle)">
          <div style="flex:1">
            <h3 style="margin:0 0 4px;font-size:1.1rem;color:var(--text-ink)">${c.name}</h3>
            <p style="margin:0 0 8px;font-size:0.84rem;color:var(--text-muted)">${c.desc}</p>
            <span class="badge-status badge-instock">${c.count} Active Specimen Products</span>
          </div>
        </div>`).join("")}
    </div>`;
}

// Modal Operations
function openAddPlantModal() {
  document.getElementById("modalTitle").textContent = "Add New Botanical Plant";
  document.getElementById("plantFormId").value = "";
  document.getElementById("plantFormName").value = "";
  document.getElementById("plantFormCategory").value = "Indoor Plants";
  document.getElementById("plantFormPrice").value = "";
  document.getElementById("plantFormOrigPrice").value = "";
  document.getElementById("plantFormStock").value = "15";
  document.getElementById("plantFormRating").value = "4.8";
  document.getElementById("plantFormDesc").value = "";
  document.getElementById("plantModalBackdrop").classList.add("open");
}

function openEditPlantModal(id) {
  const products = getAdminProducts();
  const p = products.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("modalTitle").textContent = "Edit " + p.name;
  document.getElementById("plantFormId").value = p.id;
  document.getElementById("plantFormName").value = p.name;
  document.getElementById("plantFormCategory").value = p.category;
  document.getElementById("plantFormPrice").value = p.price;
  document.getElementById("plantFormOrigPrice").value = p.originalPrice;
  document.getElementById("plantFormStock").value = p.stock || 15;
  document.getElementById("plantFormRating").value = p.rating || 4.8;
  document.getElementById("plantFormDesc").value = p.description || "";
  document.getElementById("plantModalBackdrop").classList.add("open");
}

function closePlantModal() {
  document.getElementById("plantModalBackdrop").classList.remove("open");
}

function savePlant(e) {
  e.preventDefault();
  const id = document.getElementById("plantFormId").value;
  const name = document.getElementById("plantFormName").value.trim();
  const category = document.getElementById("plantFormCategory").value;
  const price = Number(document.getElementById("plantFormPrice").value);
  const originalPrice = Number(document.getElementById("plantFormOrigPrice").value);
  const stock = Number(document.getElementById("plantFormStock").value);
  const rating = Number(document.getElementById("plantFormRating").value);
  const description = document.getElementById("plantFormDesc").value;

  let products = getAdminProducts();

  if (id) {
    const idx = products.findIndex((x) => x.id === id);
    if (idx !== -1) {
      products[idx] = {
        ...products[idx],
        name,
        category,
        price,
        originalPrice,
        stock,
        rating,
        description,
      };
      toast("Plant updated successfully!");
    }
  } else {
    const newId = "p" + (products.length + 1);
    const newPlant = {
      id: newId,
      name,
      category,
      price,
      originalPrice,
      stock,
      rating,
      reviews: 0,
      description,
      images: {
        main: "assets/images/plants/indoor/monstera-deliciosa/main.jpg",
        gallery: ["assets/images/plants/indoor/monstera-deliciosa/gallery.jpg"],
      },
    };
    products.push(newPlant);
    toast("New plant added to inventory!");
  }

  set(ADMIN_KEY.products, products);
  closePlantModal();
  switchAdminTab("plants");
}

function deletePlant(id) {
  if (!confirm("Are you sure you want to remove this botanical plant?")) return;
  let products = getAdminProducts().filter((p) => p.id !== id);
  set(ADMIN_KEY.products, products);
  toast("Plant deleted");
  switchAdminTab("plants");
}

function updateOrderStatus(orderId, newStatus) {
  let orders = getAdminOrders();
  const idx = orders.findIndex((o) => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    set(ADMIN_KEY.orders, orders);
    toast(`Order #${orderId} marked as ${newStatus}`);
  }
}

function adminLogout() {
  localStorage.removeItem(KEY.current);
  location.href = "login.html";
}

document.addEventListener("DOMContentLoaded", initAdmin);

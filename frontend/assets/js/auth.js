function ensureDefaultUsers() {
  let users = get(KEY.users, []);
  if (!users.some((u) => u.email === "admin@greenleaf.com")) {
    users.unshift({
      name: "Botanical Admin",
      email: "admin@greenleaf.com",
      phone: "+91 98765 43210",
      password: "admin123",
      role: "admin",
    });
    set(KEY.users, users);
  }
}

function initAuth() {
  ensureDefaultUsers();
  const form = $("#authForm");
  if (!form) return;
  const isRegister = location.pathname.includes("register");

  form.onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const email = fd.get("email").trim().toLowerCase();
    const pass = fd.get("password");

    if (isRegister) {
      if (pass !== fd.get("confirm")) {
        return toast("Passwords do not match", true);
      }
      let users = get(KEY.users, []);
      if (users.some((u) => u.email === email)) {
        return toast("Email already registered", true);
      }
      const u = {
        name: fd.get("name"),
        email,
        phone: fd.get("phone"),
        password: pass,
        role: "customer",
      };
      users.push(u);
      set(KEY.users, users);
      set(KEY.current, { name: u.name, email: u.email, phone: u.phone, role: "customer" });
      toast("Account created successfully!");
      setTimeout(() => (location.href = "account.html"), 400);
    } else {
      const u = get(KEY.users, []).find(
        (x) => x.email.toLowerCase() === email && x.password === pass
      );
      if (!u) return toast("Incorrect email or password", true);
      const role = u.role || (u.email === "admin@greenleaf.com" ? "admin" : "customer");
      set(KEY.current, { name: u.name, email: u.email, phone: u.phone, role });
      
      if (role === "admin") {
        toast("Welcome, Administrator!");
        setTimeout(() => (location.href = "admin.html"), 400);
      } else {
        toast("Welcome back!");
        setTimeout(() => (location.href = "account.html"), 400);
      }
    }
  };
}

function initAccount() {
  const u = get(KEY.current, null);
  const el = $("#accountRoot");
  if (!el) return;
  if (!u) {
    el.innerHTML = `
      <div class="empty" style="max-width:540px;margin:50px auto">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <h2>Sign In to Your Account</h2>
        <p>Access your previous botanical orders, saved wishlist, and addresses.</p>
        <a class="btn btn-primary" href="login.html">Sign In</a>
      </div>`;
    return;
  }
  const isAdmin = u.role === "admin" || u.email === "admin@greenleaf.com";
  el.innerHTML = `
    <div class="profile-grid">
      <aside class="panel profile-nav">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
          <h2 style="margin:0;font-size:1.35rem">${u.name}</h2>
          ${isAdmin ? '<span style="background:var(--green-primary);color:#fff;font-size:0.68rem;font-weight:800;padding:2px 8px;border-radius:99px;letter-spacing:0.04em">ADMIN</span>' : ''}
        </div>
        <p class="muted" style="margin:0 0 20px;font-size:0.9rem">${u.email}</p>
        
        ${isAdmin ? `
          <a href="admin.html" style="background:var(--surface-mint);color:var(--green-primary);font-weight:800;border:1px solid var(--surface-mint-border);margin-bottom:10px">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            Admin Dashboard →
          </a>
        ` : ''}

        <a href="orders.html" class="active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
          My Orders
        </a>
        <a href="wishlist.html">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
          Saved Wishlist
        </a>
        <button class="btn btn-danger btn-block" style="margin-top:20px" id="logout">Logout</button>
      </aside>
      <main class="panel">
        <h2 style="margin:0 0 18px;font-size:1.35rem">Account Profile</h2>
        <div style="margin-bottom:14px">
          <div class="muted" style="font-size:0.8rem;font-weight:700;text-transform:uppercase">Full Name</div>
          <div style="font-weight:700;font-size:1.05rem">${u.name}</div>
        </div>
        <div style="margin-bottom:14px">
          <div class="muted" style="font-size:0.8rem;font-weight:700;text-transform:uppercase">Email Address</div>
          <div style="font-weight:700;font-size:1.05rem">${u.email}</div>
        </div>
        <div style="margin-bottom:14px">
          <div class="muted" style="font-size:0.8rem;font-weight:700;text-transform:uppercase">Phone Number</div>
          <div style="font-weight:700;font-size:1.05rem">${u.phone || "Not provided"}</div>
        </div>
        <div style="margin-bottom:14px">
          <div class="muted" style="font-size:0.8rem;font-weight:700;text-transform:uppercase">Role</div>
          <div style="font-weight:700;font-size:1.05rem;color:var(--green-primary);text-transform:capitalize">${isAdmin ? 'Store Administrator 👑' : 'Customer'}</div>
        </div>
        <div class="notice" style="margin-top:24px">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          <span>Account data securely saved in your browser session.</span>
        </div>
      </main>
    </div>`;

  $("#logout").onclick = () => {
    localStorage.removeItem(KEY.current);
    location.href = "login.html";
  };
}

function initOrders() {
  const orders = get(KEY.orders, []);
  const el = $("#ordersRoot");
  if (!el) return;
  if (!orders.length) {
    el.innerHTML = `
      <div class="empty">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          </svg>
        </div>
        <h2>No botanical orders placed yet</h2>
        <p>You haven't placed any plant orders yet. Start your green living journey today.</p>
        <a class="btn btn-primary" href="plants.html">Start Shopping</a>
      </div>`;
    return;
  }
  el.innerHTML = orders
    .map(
      (o) => `
      <div class="order-card">
        <div class="order-head">
          <div>
            <b style="font-size:1.08rem;color:var(--text-ink)">Order #${o.id}</b>
            <div class="muted" style="font-size:0.86rem">${o.date}</div>
          </div>
          <span class="order-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:12px;height:12px">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${o.status}
          </span>
        </div>
        <hr style="border:0;border-top:1px solid var(--line-subtle);margin:14px 0">
        ${o.items
          .map((i) => {
            const p = product(i.id);
            if (!p) return "";
            return `<div class="summary-row"><span>${p.name} × ${i.qty}</span><b>${money(p.price * i.qty)}</b></div>`;
          })
          .join("")}
        <div class="summary-row summary-total"><span>Total</span><b>${money(o.total)}</b></div>
      </div>`
    )
    .join("");
}

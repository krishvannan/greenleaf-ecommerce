// In-memory users store (ready for MongoDB / PostgreSQL)
const users = [
  {
    id: "usr_admin",
    name: "Botanical Admin",
    email: "admin@greenleaf.com",
    phone: "+91 98765 43210",
    password: "admin123",
    role: "admin",
    createdAt: new Date().toISOString(),
  },
];

const register = (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: "Please provide all required fields" });
  }

  const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: "Email already registered" });
  }

  const newUser = {
    id: "usr_" + Date.now(),
    name,
    email: email.toLowerCase(),
    phone: phone || "",
    password, // In real backend, bcrypt.hashSync(password, 10)
    role: "customer",
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    user: { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone, role: newUser.role },
    token: "demo_jwt_token_" + newUser.id,
  });
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: "Please provide email and password" });
  }

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }

  res.json({
    success: true,
    message: "Login successful",
    user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role || "customer" },
    token: "demo_jwt_token_" + user.id,
  });
};

const getProfile = (req, res) => {
  const userId = req.headers["x-user-id"];
  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role || "customer" },
  });
};

module.exports = {
  register,
  login,
  getProfile,
};

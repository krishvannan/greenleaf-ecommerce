const productService = require("../services/productService");

// In-memory cart store (ready to transition to database)
const carts = new Map();

const getCart = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const cartItems = carts.get(userId) || [];
  
  let subtotal = 0;
  const detailedItems = cartItems.map((item) => {
    const p = productService.getProductById(item.productId);
    const itemTotal = p ? p.price * item.quantity : 0;
    subtotal += itemTotal;
    return {
      productId: item.productId,
      product: p,
      quantity: item.quantity,
      itemTotal,
    };
  });

  const delivery = subtotal >= 999 ? 0 : 79;
  const discount = subtotal >= 1500 ? 150 : 0;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal + delivery - discount + tax;

  res.json({
    success: true,
    data: {
      items: detailedItems,
      subtotal,
      delivery,
      discount,
      tax,
      total,
    },
  });
};

const addToCart = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const { productId, quantity = 1 } = req.body;

  const product = productService.getProductById(productId);
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  let userCart = carts.get(userId) || [];
  const existing = userCart.find((i) => i.productId === String(productId));

  if (existing) {
    existing.quantity = Math.min(existing.quantity + quantity, product.stock);
  } else {
    userCart.push({ productId: String(productId), quantity: Math.min(quantity, product.stock) });
  }

  carts.set(userId, userCart);
  res.json({ success: true, message: "Product added to cart", data: userCart });
};

const updateCartItem = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const { productId, quantity } = req.body;

  let userCart = carts.get(userId) || [];
  if (quantity <= 0) {
    userCart = userCart.filter((i) => i.productId !== String(productId));
  } else {
    const item = userCart.find((i) => i.productId === String(productId));
    if (item) item.quantity = quantity;
  }

  carts.set(userId, userCart);
  res.json({ success: true, message: "Cart updated", data: userCart });
};

const removeFromCart = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const { id } = req.params;

  let userCart = carts.get(userId) || [];
  userCart = userCart.filter((i) => i.productId !== String(id));
  carts.set(userId, userCart);

  res.json({ success: true, message: "Item removed from cart", data: userCart });
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
};

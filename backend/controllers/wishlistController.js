const productService = require("../services/productService");

// In-memory wishlist store (ready for database integration)
const wishlists = new Map();

const getWishlist = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const productIds = wishlists.get(userId) || [];
  const products = productIds.map(productService.getProductById).filter(Boolean);

  res.json({ success: true, count: products.length, data: products });
};

const toggleWishlist = (req, res) => {
  const userId = req.headers["x-user-id"] || "guest";
  const { productId } = req.body;

  let userWishlist = wishlists.get(userId) || [];
  const strId = String(productId);

  let added = false;
  if (userWishlist.includes(strId)) {
    userWishlist = userWishlist.filter((id) => id !== strId);
  } else {
    userWishlist.push(strId);
    added = true;
  }

  wishlists.set(userId, userWishlist);
  res.json({
    success: true,
    added,
    message: added ? "Added to wishlist" : "Removed from wishlist",
    data: userWishlist,
  });
};

module.exports = {
  getWishlist,
  toggleWishlist,
};

/**
 * Wishlist Model Definition
 */

const WishlistSchema = {
  userId: { type: String, required: true },
  productIds: [{ type: String, required: true }],
  updatedAt: { type: Date, default: Date.now }
};

module.exports = WishlistSchema;

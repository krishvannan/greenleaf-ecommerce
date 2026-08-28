/**
 * Cart Model Definition
 */

const CartSchema = {
  userId: { type: String, required: true },
  items: [
    {
      productId: { type: String, required: true },
      quantity: { type: Number, default: 1, min: 1 }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
};

module.exports = CartSchema;

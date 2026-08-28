/**
 * Order Model Definition
 */

const OrderSchema = {
  id: { type: String, required: true, unique: true },
  userId: { type: String },
  date: { type: String, required: true },
  items: [
    {
      id: { type: String, required: true },
      name: { type: String },
      price: { type: Number },
      qty: { type: Number, required: true }
    }
  ],
  total: { type: Number, required: true },
  address: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pin: { type: String, required: true }
  },
  payment: { type: String, required: true },
  status: { type: String, default: "Order Confirmed" },
  createdAt: { type: Date, default: Date.now }
};

module.exports = OrderSchema;

// In-memory orders store
const orders = [];

const createOrder = (req, res) => {
  const { items, address, payment, total } = req.body;

  if (!items || !items.length || !address || !payment) {
    return res.status(400).json({ success: false, message: "Incomplete order details" });
  }

  const newOrder = {
    id: "GL" + Date.now().toString().slice(-8),
    date: new Date().toLocaleDateString("en-IN"),
    items,
    total,
    address,
    payment,
    status: "Order Confirmed",
    createdAt: new Date().toISOString(),
  };

  orders.unshift(newOrder);

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    data: newOrder,
  });
};

const getOrders = (req, res) => {
  res.json({ success: true, count: orders.length, data: orders });
};

const getOrderById = (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }
  res.json({ success: true, data: order });
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
};

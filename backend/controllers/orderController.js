import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getOrders = async (req, res) => {
  res.json(await Order.find());
};

export const getOrder = async (req, res) => {
  const order = await Order.findOne({ orderId: req.params.orderId });
  order ? res.json(order) : res.status(404).json({ message: "Not Found" });
};

export const updateStatus = async (req, res) => {
  const order = await Order.findOneAndUpdate(
    { orderId: req.params.orderId },
    { status: req.body.status },
    { new: true }
  );
  order ? res.json(order) : res.status(404).json({ message: "Not Found" });
};

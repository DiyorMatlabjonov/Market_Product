import Product from "../models/Product.js";
import Order from "../models/Order.js";
import { calculateDelivery } from "../utils/delivery.js";

const ORDER_STATUSES = ["pending", "confirmed", "packed", "on_the_way", "delivered", "cancelled"];

export const createOrder = async (req, res) => {
  const { items, deliveryAddress, paymentMethod, note } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Order should include at least one item" });
  }

  if (!deliveryAddress?.city || !deliveryAddress?.street || !deliveryAddress?.house || !deliveryAddress?.phone) {
    return res.status(400).json({ message: "Delivery address is incomplete" });
  }

  const coordinates = {
    lat: Number(deliveryAddress?.coordinates?.lat),
    lng: Number(deliveryAddress?.coordinates?.lng)
  };

  if (!Number.isFinite(coordinates.lat) || !Number.isFinite(coordinates.lng)) {
    return res.status(400).json({ message: "Delivery point is required" });
  }

  const normalizedItems = items
    .map((item) => ({ productId: item.productId || item.product, qty: Number(item.qty || 0) }))
    .filter((item) => item.productId && item.qty > 0);

  if (!normalizedItems.length) {
    return res.status(400).json({ message: "Items payload is invalid" });
  }

  const productIds = normalizedItems.map((item) => item.productId);
  const products = await Product.find({ _id: { $in: productIds } });

  if (products.length !== normalizedItems.length) {
    return res.status(400).json({ message: "Some products were not found" });
  }

  const productMap = new Map(products.map((product) => [product.id, product]));

  let itemsPrice = 0;
  const orderItems = normalizedItems.map((item) => {
    const product = productMap.get(String(item.productId));
    const subtotal = product.price * item.qty;
    itemsPrice += subtotal;

    return {
      product: product.id,
      name: product.name,
      price: product.price,
      qty: item.qty
    };
  });

  const { distanceKm, deliveryFee } = calculateDelivery(coordinates);
  const totalPrice = itemsPrice + deliveryFee;

  const order = await Order.create({
    user: req.user.id,
    items: orderItems,
    deliveryAddress: {
      city: deliveryAddress.city,
      street: deliveryAddress.street,
      house: deliveryAddress.house,
      apartment: deliveryAddress.apartment || "",
      phone: deliveryAddress.phone,
      coordinates
    },
    paymentMethod: paymentMethod === "card" ? "card" : "cash",
    note: note || "",
    itemsPrice,
    deliveryFee,
    deliveryDistanceKm: distanceKm,
    totalPrice
  });

  const populatedOrder = await Order.findById(order.id).populate("user", "name email");

  return res.status(201).json(populatedOrder);
};

export const myOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  return res.json(orders);
};

export const allOrders = async (req, res) => {
  const orders = await Order.find().populate("user", "name email phone").sort({ createdAt: -1 });
  return res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  if (!ORDER_STATUSES.includes(status)) {
    return res.status(400).json({ message: "Invalid order status" });
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  order.status = status;
  await order.save();

  const populatedOrder = await Order.findById(order.id).populate("user", "name email phone");

  return res.json(populatedOrder);
};

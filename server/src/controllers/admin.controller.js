import jwt from "jsonwebtoken";
import env from "../config/env.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Order from "../models/Order.js";

const buildToken = (id, role) => jwt.sign({ id, role }, env.jwtSecret, { expiresIn: "7d" });

export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await User.findOne({ email: email.toLowerCase(), role: "admin" }).select("+password");
  if (!user) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const isValid = await user.comparePassword(password);
  if (!isValid) {
    return res.status(401).json({ message: "Invalid admin credentials" });
  }

  const token = buildToken(user.id, user.role);

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
};

export const dashboardStats = async (req, res) => {
  const [usersCount, productsCount, categoriesCount, ordersCount, revenueResult] = await Promise.all([
    User.countDocuments({ role: "customer" }),
    Product.countDocuments(),
    Category.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([
      { $match: { status: { $ne: "cancelled" } } },
      { $group: { _id: null, totalRevenue: { $sum: "$totalPrice" } } }
    ])
  ]);

  return res.json({
    usersCount,
    productsCount,
    categoriesCount,
    ordersCount,
    totalRevenue: revenueResult[0]?.totalRevenue || 0
  });
};

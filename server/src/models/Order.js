import mongoose from "mongoose";

const localizedTextSchema = new mongoose.Schema(
  {
    ru: { type: String, required: true, trim: true },
    uz: { type: String, required: true, trim: true },
    en: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    name: {
      type: localizedTextSchema,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    qty: {
      type: Number,
      required: true,
      min: 1
    }
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    items: {
      type: [orderItemSchema],
      required: true
    },
    deliveryAddress: {
      city: { type: String, required: true, trim: true },
      street: { type: String, required: true, trim: true },
      house: { type: String, required: true, trim: true },
      apartment: { type: String, default: "", trim: true },
      phone: { type: String, required: true, trim: true },
      coordinates: {
        lat: { type: Number, default: null },
        lng: { type: Number, default: null }
      }
    },
    note: {
      type: String,
      default: ""
    },
    paymentMethod: {
      type: String,
      enum: ["cash", "card"],
      default: "cash"
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "packed", "on_the_way", "delivered", "cancelled"],
      default: "pending"
    },
    itemsPrice: {
      type: Number,
      required: true,
      min: 0
    },
    deliveryFee: {
      type: Number,
      default: 0,
      min: 0
    },
    deliveryDistanceKm: {
      type: Number,
      default: 0,
      min: 0
    },
    totalPrice: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;

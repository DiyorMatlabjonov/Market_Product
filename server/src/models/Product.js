import mongoose from "mongoose";

const localizedTextSchema = new mongoose.Schema(
  {
    ru: { type: String, required: true, trim: true },
    uz: { type: String, required: true, trim: true },
    en: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: localizedTextSchema,
      required: true
    },
    description: {
      type: localizedTextSchema,
      required: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: {
      type: String,
      default: ""
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },
    inStock: {
      type: Boolean,
      default: true
    },
    deliveryMinutes: {
      type: Number,
      default: 45,
      min: 10
    }
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;

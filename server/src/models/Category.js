import mongoose from "mongoose";

const localizedNameSchema = new mongoose.Schema(
  {
    ru: { type: String, required: true, trim: true },
    uz: { type: String, required: true, trim: true },
    en: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: localizedNameSchema,
      required: true
    }
  },
  { timestamps: true }
);

const Category = mongoose.model("Category", categorySchema);

export default Category;

import Category from "../models/Category.js";

export const getCategories = async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  return res.json(categories);
};

export const createCategory = async (req, res) => {
  const { name } = req.body;

  if (!name?.ru || !name?.uz || !name?.en) {
    return res.status(400).json({ message: "Category name should include ru/uz/en" });
  }

  const category = await Category.create({
    name: {
      ru: name.ru,
      uz: name.uz,
      en: name.en
    }
  });

  return res.status(201).json(category);
};

export const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  if (name?.ru) {
    category.name.ru = name.ru;
  }
  if (name?.uz) {
    category.name.uz = name.uz;
  }
  if (name?.en) {
    category.name.en = name.en;
  }

  await category.save();

  return res.json(category);
};

export const deleteCategory = async (req, res) => {
  const { id } = req.params;

  const category = await Category.findById(id);
  if (!category) {
    return res.status(404).json({ message: "Category not found" });
  }

  await category.deleteOne();

  return res.json({ message: "Category removed" });
};

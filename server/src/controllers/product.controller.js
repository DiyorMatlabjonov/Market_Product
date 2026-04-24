import Product from "../models/Product.js";

export const getProducts = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const search = (req.query.search || "").trim();
  const category = req.query.category || "";

  const query = {};

  if (category) {
    query.category = category;
  }

  if (search) {
    const regex = new RegExp(search, "i");
    query.$or = [{ "name.ru": regex }, { "name.uz": regex }, { "name.en": regex }];
  }

  const [total, products] = await Promise.all([
    Product.countDocuments(query),
    Product.find(query)
      .populate("category")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
  ]);

  return res.json({
    products,
    total,
    page,
    pages: Math.ceil(total / limit)
  });
};

export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category");
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
};

export const createProduct = async (req, res) => {
  const { name, description, price, image, category, inStock, deliveryMinutes } = req.body;

  if (!name?.ru || !name?.uz || !name?.en) {
    return res.status(400).json({ message: "Product name should include ru/uz/en" });
  }

  if (!description?.ru || !description?.uz || !description?.en) {
    return res.status(400).json({ message: "Product description should include ru/uz/en" });
  }

  if (!category) {
    return res.status(400).json({ message: "Category is required" });
  }

  const product = await Product.create({
    name,
    description,
    price: Number(price),
    image: image || "",
    category,
    inStock: inStock !== undefined ? Boolean(inStock) : true,
    deliveryMinutes: Number(deliveryMinutes || 45)
  });

  const populated = await Product.findById(product.id).populate("category");

  return res.status(201).json(populated);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, description, price, image, category, inStock, deliveryMinutes } = req.body;

  if (name) {
    product.name = {
      ru: name.ru || product.name.ru,
      uz: name.uz || product.name.uz,
      en: name.en || product.name.en
    };
  }

  if (description) {
    product.description = {
      ru: description.ru || product.description.ru,
      uz: description.uz || product.description.uz,
      en: description.en || product.description.en
    };
  }

  if (price !== undefined) {
    product.price = Number(price);
  }
  if (image !== undefined) {
    product.image = image;
  }
  if (category) {
    product.category = category;
  }
  if (inStock !== undefined) {
    product.inStock = Boolean(inStock);
  }
  if (deliveryMinutes !== undefined) {
    product.deliveryMinutes = Number(deliveryMinutes);
  }

  await product.save();

  const populated = await Product.findById(product.id).populate("category");

  return res.json(populated);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  await product.deleteOne();

  return res.json({ message: "Product removed" });
};

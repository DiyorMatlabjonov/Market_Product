import { useEffect, useState } from "react";
import api from "../api/api";
import { formatPrice } from "../utils/currency";

const createEmptyForm = () => ({
  name: { ru: "", uz: "", en: "" },
  description: { ru: "", uz: "", en: "" },
  price: "",
  image: "",
  category: "",
  inStock: true
});

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(createEmptyForm());
  const [editingId, setEditingId] = useState("");

  const load = async () => {
    const [productsResponse, categoriesResponse] = await Promise.all([
      api.get("/products?limit=1000"),
      api.get("/categories")
    ]);

    setProducts(productsResponse.data.products);
    setCategories(categoriesResponse.data);
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm(createEmptyForm());
    setEditingId("");
  };

  const submit = async (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price)
    };

    if (editingId) {
      await api.put(`/products/${editingId}`, payload);
    } else {
      await api.post("/products", payload);
    }

    resetForm();
    await load();
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: { ...product.name },
      description: { ...product.description },
      price: product.price,
      image: product.image || "",
      category: product.category?._id || product.category,
      inStock: product.inStock
    });
  };

  const remove = async (id) => {
    await api.delete(`/products/${id}`);
    if (editingId === id) {
      resetForm();
    }
    await load();
  };

  return (
    <div className="admin-page">
      <h2>Products</h2>
      <form className="admin-form" onSubmit={submit}>
        <input
          placeholder="Name RU"
          value={form.name.ru}
          onChange={(event) => setForm({ ...form, name: { ...form.name, ru: event.target.value } })}
          required
        />
        <input
          placeholder="Name UZ"
          value={form.name.uz}
          onChange={(event) => setForm({ ...form, name: { ...form.name, uz: event.target.value } })}
          required
        />
        <input
          placeholder="Name EN"
          value={form.name.en}
          onChange={(event) => setForm({ ...form, name: { ...form.name, en: event.target.value } })}
          required
        />

        <textarea
          placeholder="Description RU"
          value={form.description.ru}
          onChange={(event) => setForm({ ...form, description: { ...form.description, ru: event.target.value } })}
          required
        />
        <textarea
          placeholder="Description UZ"
          value={form.description.uz}
          onChange={(event) => setForm({ ...form, description: { ...form.description, uz: event.target.value } })}
          required
        />
        <textarea
          placeholder="Description EN"
          value={form.description.en}
          onChange={(event) => setForm({ ...form, description: { ...form.description, en: event.target.value } })}
          required
        />

        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="Price (UZS)"
          value={form.price}
          onChange={(event) => setForm({ ...form, price: event.target.value })}
          required
        />
        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(event) => setForm({ ...form, image: event.target.value })}
        />
        <p className="field-hint">Recommended image size: 800x600</p>
        <select
          value={form.category}
          onChange={(event) => setForm({ ...form, category: event.target.value })}
          required
        >
          <option value="">Select category</option>
          {categories.map((category) => (
            <option key={category._id} value={category._id}>
              {category.name.en}
            </option>
          ))}
        </select>
        <label>
          <input
            type="checkbox"
            checked={form.inStock}
            onChange={(event) => setForm({ ...form, inStock: event.target.checked })}
          />
          In stock
        </label>

        <div className="inline-buttons">
          <button type="submit">{editingId ? "Update" : "Create"}</button>
          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name.en}</td>
                <td>{formatPrice(product.price)}</td>
                <td>{product.category?.name?.en || product.category?.name?.ru || "-"}</td>
                <td>{product.inStock ? "Yes" : "No"}</td>
                <td>
                  <button type="button" onClick={() => startEdit(product)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => remove(product._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductsPage;


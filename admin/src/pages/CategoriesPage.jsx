import { useEffect, useState } from "react";
import api from "../api/api";

const emptyForm = {
  ru: "",
  uz: "",
  en: ""
};

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState("");

  const load = async () => {
    const { data } = await api.get("/categories");
    setCategories(data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();

    if (editingId) {
      await api.put(`/categories/${editingId}`, { name: form });
    } else {
      await api.post("/categories", { name: form });
    }

    setForm(emptyForm);
    setEditingId("");
    await load();
  };

  const startEdit = (category) => {
    setEditingId(category._id);
    setForm({ ...category.name });
  };

  const remove = async (id) => {
    await api.delete(`/categories/${id}`);
    if (editingId === id) {
      setEditingId("");
      setForm(emptyForm);
    }
    await load();
  };

  return (
    <div className="admin-page">
      <h2>Categories</h2>
      <form className="admin-form" onSubmit={submit}>
        <input
          placeholder="Name RU"
          value={form.ru}
          onChange={(event) => setForm({ ...form, ru: event.target.value })}
          required
        />
        <input
          placeholder="Name UZ"
          value={form.uz}
          onChange={(event) => setForm({ ...form, uz: event.target.value })}
          required
        />
        <input
          placeholder="Name EN"
          value={form.en}
          onChange={(event) => setForm({ ...form, en: event.target.value })}
          required
        />
        <button type="submit">{editingId ? "Update" : "Create"}</button>
      </form>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>RU</th>
              <th>UZ</th>
              <th>EN</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category._id}>
                <td>{category.name.ru}</td>
                <td>{category.name.uz}</td>
                <td>{category.name.en}</td>
                <td>
                  <button type="button" onClick={() => startEdit(category)}>
                    Edit
                  </button>
                  <button type="button" onClick={() => remove(category._id)}>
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

export default CategoriesPage;

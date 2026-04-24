import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/api";
import ProductCard from "../components/ProductCard";

const pickLocalized = (value, lang) => {
  const normalized = lang.startsWith("ru") ? "ru" : lang.startsWith("uz") ? "uz" : "en";
  return value?.[normalized] || value?.en || "";
};

const HomePage = () => {
  const { t, i18n } = useTranslation();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [categoriesResponse, productsResponse] = await Promise.all([
          api.get("/categories"),
          api.get("/products")
        ]);

        setCategories(categoriesResponse.data);
        setProducts(productsResponse.data.products);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);

  useEffect(() => {
    const timeout = setTimeout(async () => {
      const params = new URLSearchParams();
      if (search) {
        params.set("search", search);
      }
      if (category) {
        params.set("category", category);
      }

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data.products);
    }, 250);

    return () => clearTimeout(timeout);
  }, [search, category]);

  return (
    <section>
      <div className="hero">
        <h1>{t("home.title")}</h1>
        <p>{t("home.subtitle")}</p>
      </div>

      <div className="filters">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t("common.search")}
        />
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">{t("common.all")}</option>
          {categories.map((item) => (
            <option key={item._id} value={item._id}>
              {pickLocalized(item.name, i18n.language)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>{t("common.loading")}</p>
      ) : products.length ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product._id} product={{ ...product, id: product._id }} />
          ))}
        </div>
      ) : (
        <p>{t("home.noProducts")}</p>
      )}
    </section>
  );
};

export default HomePage;

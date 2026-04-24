import { useEffect, useState } from "react";
import api from "../api/api";
import { formatPrice } from "../utils/currency";

const DashboardPage = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await api.get("/admin/stats");
      setStats(data);
    };

    load();
  }, []);

  if (!stats) {
    return <p>Loading...</p>;
  }

  return (
    <div className="stat-grid">
      <article>
        <h3>Customers</h3>
        <p>{stats.usersCount}</p>
      </article>
      <article>
        <h3>Categories</h3>
        <p>{stats.categoriesCount}</p>
      </article>
      <article>
        <h3>Products</h3>
        <p>{stats.productsCount}</p>
      </article>
      <article>
        <h3>Orders</h3>
        <p>{stats.ordersCount}</p>
      </article>
      <article>
        <h3>Revenue</h3>
        <p>{formatPrice(stats.totalRevenue)}</p>
      </article>
    </div>
  );
};

export default DashboardPage;

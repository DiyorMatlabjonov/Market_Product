import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/currency";

const pickLocalized = (value, lang) => {
  const normalized = lang.startsWith("ru") ? "ru" : lang.startsWith("uz") ? "uz" : "en";
  return value?.[normalized] || value?.en || "";
};

const OrdersPage = () => {
  const { t, i18n } = useTranslation();
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const load = async () => {
      if (!isAuthenticated) {
        return;
      }

      const { data } = await api.get("/orders/mine");
      setOrders(data);
    };

    load();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <p>{t("checkout.authRequired")}</p>;
  }

  return (
    <section>
      <h1>{t("orders.title")}</h1>
      {!orders.length ? (
        <p>{t("orders.noOrders")}</p>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article key={order._id} className="order-card">
              <div>
                <strong>#{order._id.slice(-6)}</strong>
                <p>
                  {t("orders.status")}: {t(`status.${order.status}`)}
                </p>
                <p>
                  {t("orders.created")}: {new Date(order.createdAt).toLocaleString()}
                </p>
                <p>
                  {t("orders.distance")}: {(order.deliveryDistanceKm || 0).toFixed(2)} km
                </p>
                <p>
                  {t("orders.deliveryFee")}: {formatPrice(order.deliveryFee || 0)}
                </p>
              </div>
              <ul>
                {order.items.map((item) => (
                  <li key={item.product}>
                    {pickLocalized(item.name, i18n.language)} x {item.qty} - {formatPrice(item.price)}
                  </li>
                ))}
              </ul>
              <strong>
                {t("common.total")}: {formatPrice(order.totalPrice)}
              </strong>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default OrdersPage;

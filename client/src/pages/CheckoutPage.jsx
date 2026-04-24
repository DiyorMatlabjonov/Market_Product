import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import CheckoutMap from "../components/CheckoutMap";
import { formatPrice } from "../utils/currency";
import {
  FREE_DELIVERY_DISTANCE_KM,
  PAID_DELIVERY_FEE_UZS,
  SAMARKAND_STORE_COORDS,
  calculateDelivery
} from "../utils/delivery";

const CheckoutPage = () => {
  const { t } = useTranslation();
  const { isAuthenticated } = useAuth();
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [form, setForm] = useState({
    city: "Самарканд",
    street: "",
    house: "",
    apartment: "",
    phone: "",
    paymentMethod: "cash",
    note: ""
  });

  const delivery = useMemo(
    () => calculateDelivery(selectedPoint || SAMARKAND_STORE_COORDS),
    [selectedPoint]
  );

  const grandTotal = total + (selectedPoint ? delivery.deliveryFee : 0);

  if (!items.length) {
    return <p>{t("cart.empty")}</p>;
  }

  if (!isAuthenticated) {
    return <p>{t("checkout.authRequired")}</p>;
  }

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    if (!selectedPoint) {
      setError(t("checkout.pointRequired"));
      return;
    }

    try {
      await api.post("/orders", {
        items: items.map((item) => ({ productId: item.id, qty: item.qty })),
        deliveryAddress: {
          city: form.city,
          street: form.street,
          house: form.house,
          apartment: form.apartment,
          phone: form.phone,
          coordinates: selectedPoint
        },
        paymentMethod: form.paymentMethod,
        note: form.note
      });

      clearCart();
      alert(t("checkout.success"));
      navigate("/orders");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Order creation failed");
    }
  };

  return (
    <section className="checkout-page">
      <div className="checkout-hero">
        <span className="checkout-kicker">{t("checkout.kicker")}</span>
        <h1>{t("checkout.title")}</h1>
        <p>{t("checkout.subtitle")}</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-card checkout-form-panel" onSubmit={submit}>
          <div className="checkout-section">
            <div className="checkout-section-head">
              <div>
                <h2>{t("checkout.addressTitle")}</h2>
                <p>{t("checkout.addressSubtitle")}</p>
              </div>
              <span className="checkout-city-chip">{form.city}</span>
            </div>

            <div className="checkout-grid">
              <input value={form.city} readOnly />
              <input
                placeholder={t("checkout.street")}
                value={form.street}
                onChange={(event) => setForm({ ...form, street: event.target.value })}
                required
              />
              <input
                placeholder={t("checkout.house")}
                value={form.house}
                onChange={(event) => setForm({ ...form, house: event.target.value })}
                required
              />
              <input
                placeholder={t("checkout.apartment")}
                value={form.apartment}
                onChange={(event) => setForm({ ...form, apartment: event.target.value })}
              />
              <input
                placeholder={t("checkout.phone")}
                value={form.phone}
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
                required
              />
              <select
                value={form.paymentMethod}
                onChange={(event) => setForm({ ...form, paymentMethod: event.target.value })}
              >
                <option value="cash">{t("checkout.cash")}</option>
                <option value="card">{t("checkout.card")}</option>
              </select>
            </div>
          </div>

          <div className="checkout-section">
            <div className="checkout-section-head">
              <div>
                <h2>{t("checkout.mapTitle")}</h2>
                <p>{t("checkout.mapSubtitle")}</p>
              </div>
              <span className={`checkout-map-badge ${selectedPoint ? "selected" : ""}`}>
                {selectedPoint ? t("checkout.pointSelected") : t("checkout.pickPoint")}
              </span>
            </div>

            <CheckoutMap selectedPoint={selectedPoint} onSelect={setSelectedPoint} />

            <div className="checkout-map-note">
              <strong>{t("checkout.mapRulesTitle")}</strong>
              <span>{t("checkout.mapRuleFree", { distance: FREE_DELIVERY_DISTANCE_KM })}</span>
              <span>{t("checkout.mapRulePaid", { fee: formatPrice(PAID_DELIVERY_FEE_UZS) })}</span>
            </div>
          </div>

          <div className="checkout-section">
            <h2>{t("checkout.noteTitle")}</h2>
            <textarea
              className="checkout-note"
              placeholder={t("checkout.note")}
              value={form.note}
              onChange={(event) => setForm({ ...form, note: event.target.value })}
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="checkout-submit">
            {t("checkout.submit")}
          </button>
        </form>

        <aside className="checkout-card checkout-summary-panel">
          <div className="checkout-summary-head">
            <h2>{t("checkout.summaryTitle")}</h2>
            <p>{t("checkout.summarySubtitle")}</p>
          </div>

          <div className="checkout-summary-items">
            {items.map((item) => (
              <div key={item.id} className="checkout-summary-item">
                <span>
                  {item.name?.ru || item.name?.uz || item.name?.en} x {item.qty}
                </span>
                <strong>{formatPrice(item.price * item.qty)}</strong>
              </div>
            ))}
          </div>

          <div className="checkout-total-block">
            <div className="checkout-total-row">
              <span>{t("checkout.itemsTotal")}</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <div className="checkout-total-row">
              <span>{t("checkout.distance")}</span>
              <strong>{selectedPoint ? `${delivery.distanceKm.toFixed(2)} km` : "-"}</strong>
            </div>
            <div className="checkout-total-row">
              <span>{t("checkout.deliveryFee")}</span>
              <strong>{selectedPoint ? formatPrice(delivery.deliveryFee) : "-"}</strong>
            </div>
            <div className="checkout-total-row grand">
              <span>{t("checkout.grandTotal")}</span>
              <strong>{formatPrice(grandTotal)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default CheckoutPage;

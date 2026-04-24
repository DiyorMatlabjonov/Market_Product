import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/currency";

const pickLocalized = (value, lang) => {
  const normalized = lang.startsWith("ru") ? "ru" : lang.startsWith("uz") ? "uz" : "en";
  return value?.[normalized] || value?.en || "";
};

const CartPage = () => {
  const { t, i18n } = useTranslation();
  const { items, removeItem, updateQty, total } = useCart();

  return (
    <section>
      <h1>{t("cart.title")}</h1>

      {!items.length ? (
        <p>{t("cart.empty")}</p>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>{t("common.qty")}</th>
                  <th>Price</th>
                  <th>{t("common.total")}</th>
                  <th>-</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td>{pickLocalized(item.name, i18n.language)}</td>
                    <td>
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(event) => updateQty(item.id, event.target.value)}
                      />
                    </td>
                    <td>{formatPrice(item.price)}</td>
                    <td>{formatPrice(item.price * item.qty)}</td>
                    <td>
                      <button type="button" onClick={() => removeItem(item.id)}>
                        x
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="summary-row">
            <strong>
              {t("common.total")}: {formatPrice(total)}
            </strong>
            <Link to="/checkout" className="primary-link">
              {t("cart.toCheckout")}
            </Link>
          </div>
        </>
      )}
    </section>
  );
};

export default CartPage;

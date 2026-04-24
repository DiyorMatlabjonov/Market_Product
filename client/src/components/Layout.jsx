import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import LanguageSwitcher from "./LanguageSwitcher";

const Layout = ({ children }) => {
  const { t } = useTranslation();
  const { isAuthenticated, logout } = useAuth();
  const { items } = useCart();

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="brand">{t("brand")}</div>
        <nav>
          <NavLink to="/">{t("nav.home")}</NavLink>
          <NavLink to="/cart">{t("nav.cart")} ({items.length})</NavLink>
          {isAuthenticated && <NavLink to="/orders">{t("nav.orders")}</NavLink>}
          {!isAuthenticated && <NavLink to="/login">{t("nav.login")}</NavLink>}
          {!isAuthenticated && <NavLink to="/register">{t("nav.register")}</NavLink>}
          {isAuthenticated && (
            <button type="button" className="link-button" onClick={logout}>
              {t("nav.logout")}
            </button>
          )}
        </nav>
        <LanguageSwitcher />
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;

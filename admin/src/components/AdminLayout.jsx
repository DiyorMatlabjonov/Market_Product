import { NavLink } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

const AdminLayout = ({ children }) => {
  const { user, logout } = useAdminAuth();

  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div>
          <h1>Admin Panel</h1>
          <p>{user?.email}</p>
        </div>
        <button type="button" onClick={logout}>
          Logout
        </button>
      </header>
      <div className="admin-content">
        <aside>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/categories">Categories</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/orders">Orders</NavLink>
        </aside>
        <section>{children}</section>
      </div>
    </div>
  );
};

export default AdminLayout;


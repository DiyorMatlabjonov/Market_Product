import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../context/AdminAuthContext";

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, loading } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    const result = await login({ email, password });
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/");
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={submit}>
        <h1>Admin Login</h1>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" required />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          required
        />
        {error && <p className="error-text">{error}</p>}
        <p className="login-hint">Default admin: admin@grocery.local / admin12345</p>
        <button type="submit" disabled={loading}>
          Login
        </button>
      </form>
    </main>
  );
};

export default LoginPage;

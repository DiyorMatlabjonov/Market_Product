import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { register, loading } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    setError("");

    const result = await register(form);
    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate("/");
  };

  return (
    <section className="auth-card">
      <h1>{t("auth.registerTitle")}</h1>
      <form onSubmit={submit}>
        <input
          type="text"
          placeholder={t("auth.name")}
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
        <input
          type="email"
          placeholder={t("auth.email")}
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
        <input
          type="password"
          placeholder={t("auth.password")}
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
        <input
          type="text"
          placeholder={t("auth.phone")}
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit" disabled={loading}>
          {t("auth.submitRegister")}
        </button>
      </form>
    </section>
  );
};

export default RegisterPage;

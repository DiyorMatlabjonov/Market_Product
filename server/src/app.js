import express from "express";
import cors from "cors";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import orderRoutes from "./routes/order.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import env from "./config/env.js";

const app = express();

const normalizeOrigin = (value) => value?.replace(/\/$/, "");

const expandLocalOrigins = (origin) => {
  const normalized = normalizeOrigin(origin);

  if (!normalized) {
    return [];
  }

  const variants = new Set([normalized]);

  if (normalized.includes("127.0.0.1")) {
    variants.add(normalized.replace("127.0.0.1", "localhost"));
  }

  if (normalized.includes("localhost")) {
    variants.add(normalized.replace("localhost", "127.0.0.1"));
  }

  return [...variants];
};

const allowedOrigins = [...new Set([env.clientUrl, env.adminUrl].flatMap(expandLocalOrigins))];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(normalizeOrigin(origin))) {
        return callback(null, true);
      }

      return callback(new Error("CORS not allowed"));
    }
  })
);

app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

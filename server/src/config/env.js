import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load root .env first, then server/.env (if exists) to allow local overrides.
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
dotenv.config();

const env = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGO_URI || "mongodb://127.0.0.1:27017/grocery_delivery",
  jwtSecret: process.env.JWT_SECRET || "change_me_super_secret",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  adminUrl: process.env.ADMIN_URL || "http://localhost:5174",
  adminName: process.env.ADMIN_NAME || "Main Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@grocery.local",
  adminPassword: process.env.ADMIN_PASSWORD || "admin12345"
};

export default env;

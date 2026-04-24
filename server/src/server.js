import app from "./app.js";
import env from "./config/env.js";
import connectDB from "./config/db.js";
import { seedAdmin } from "./utils/seedAdmin.js";

const start = async () => {
  try {
    await connectDB();
    await seedAdmin();

    app.listen(env.port, () => {
      console.log(`Server started on http://localhost:${env.port}`);
    });
  } catch (error) {
    console.error("Server bootstrap error:", error);
    process.exit(1);
  }
};

start();

import User from "../models/User.js";
import env from "../config/env.js";

export const seedAdmin = async () => {
  const adminEmail = env.adminEmail?.toLowerCase();

  if (!adminEmail || !env.adminPassword) {
    return;
  }

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (existingAdmin) {
    return;
  }

  await User.create({
    name: env.adminName,
    email: adminEmail,
    password: env.adminPassword,
    role: "admin"
  });

  console.log(`Admin user created: ${adminEmail}`);
};

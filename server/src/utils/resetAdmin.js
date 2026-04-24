import mongoose from "mongoose";
import env from "../config/env.js";
import User from "../models/User.js";

const run = async () => {
  try {
    await mongoose.connect(env.mongoUri);

    const email = env.adminEmail.toLowerCase();
    const existing = await User.findOne({ email }).select("+password");

    if (!existing) {
      await User.create({
        name: env.adminName,
        email,
        password: env.adminPassword,
        role: "admin"
      });
      console.log(`Admin created: ${email}`);
    } else {
      existing.name = env.adminName;
      existing.role = "admin";
      existing.password = env.adminPassword;
      await existing.save();
      console.log(`Admin updated: ${email}`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("reset-admin failed:", error.message);
    process.exit(1);
  }
};

run();

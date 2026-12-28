import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDB } from "./config/db.js";

try {
  await connectDB(env.mongoUri);
  console.log("MongoDB connected"); 
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exit(1);
}

const server = app.listen(env.port, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${env.port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.once(signal, () => server.close(() => mongoose.disconnect().then(() => process.exit(0))));
}

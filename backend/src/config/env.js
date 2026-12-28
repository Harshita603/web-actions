const required = (name) => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing environment variable: ${name} (see backend/.env)`);
  return value;
};

if (required("JWT_SECRET").length < 32) throw new Error("JWT_SECRET must be at least 32 characters");

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT) || 5000,
  jwtSecret: required("JWT_SECRET"),
  trustProxy: Number(process.env.TRUST_PROXY) || 0,
  mongoUri: required("MONGODB_URI"),
  clientOrigins: required("CLIENT_ORIGIN").split(",").map((o) => o.trim().replace(/\/+$/, "")),
};

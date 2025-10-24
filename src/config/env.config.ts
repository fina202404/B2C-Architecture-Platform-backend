import dotenv from "dotenv";
dotenv.config();

const ENV = {
  PORT: process.env.PORT || 5000,
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/b2cplatform",
  JWT_SECRET: process.env.JWT_SECRET || "your_jwt_secret",
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
  SMTP_USER: process.env.SMTP_USER || "",
  SMTP_PASS: process.env.SMTP_PASS || ""
};

export default ENV;

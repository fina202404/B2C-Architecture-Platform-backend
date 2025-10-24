import jwt from "jsonwebtoken";
import ENV from "../config/env.config";

export const generateTokens = (payload: object) => {
  const accessToken = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: "7d" });
  const refreshToken = jwt.sign(payload, ENV.JWT_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

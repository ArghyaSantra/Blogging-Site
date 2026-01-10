// utils/session.js
import crypto from "crypto";

export const generateSessionToken = () =>
  crypto.randomBytes(32).toString("hex");

import jwt from "jsonwebtoken";
import type {
  AccessTokenPayload,
  RefreshTokenPayload,
} from "../../types/jwt.type.js";
import { isAccessPayload ,isRefreshPayload} from "./jwt.guards.js";

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

// -------------------- ACCESS TOKEN --------------------

export function signAccessToken(payload: AccessTokenPayload) {
  return jwt.sign(payload, ACCESS_SECRET, {
    expiresIn: "15m",
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, ACCESS_SECRET);

  if (!isAccessPayload(decoded)) {
    throw new Error("Invalid access token payload");
  }

  return decoded;
}

// -------------------- REFRESH TOKEN --------------------

export function signRefreshToken(payload: RefreshTokenPayload) {
  return jwt.sign(payload, REFRESH_SECRET, {
    expiresIn: "7d",
  });
}

export function verifyRefreshToken(token: string): RefreshTokenPayload {
  const decoded = jwt.verify(token, REFRESH_SECRET);

  if (!isRefreshPayload(decoded)) {
    throw new Error("Invalid refresh token payload");
  }

  return decoded;
}
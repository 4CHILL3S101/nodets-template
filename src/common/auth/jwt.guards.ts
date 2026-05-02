import type {
  AccessTokenPayload,
  RefreshTokenPayload,
} from "../../types/jwt.type.js";

export function isAccessPayload(
  payload: unknown
): payload is AccessTokenPayload {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "userId" in payload &&
    "email" in payload &&
    "role" in payload
  );
}

export function isRefreshPayload(
  payload: unknown
): payload is RefreshTokenPayload {
  return (
    typeof payload === "object" &&
    payload !== null &&
    "userId" in payload &&
    "sessionId" in payload
  );
}
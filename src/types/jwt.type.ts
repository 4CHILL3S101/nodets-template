import type { Role } from "./role.types.ts";

export type JwtPayload = {
  userId: string;
  email: string;
  role: Role;
  type: "access" | "refresh";
  sessionId?: string;
};


export type BaseUser = {
  userId: string;
  email: string;
  role: Role;
};

export type AccessTokenPayload = BaseUser;

export type RefreshTokenPayload = {
  userId: string;
  sessionId: string;
};
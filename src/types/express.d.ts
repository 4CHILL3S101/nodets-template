import "express";
import { Role } from "./role.types.ts";

declare module "express" {
  export interface Request {
    user?: {
      userId: string;
      email: string;
      role: Role
    };
  }
}




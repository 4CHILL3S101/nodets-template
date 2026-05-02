import type { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "./auth.jwt.js";
import type { JwtPayload } from "../../types/jwt.type.js";
import type {Role } from "../../types/role.types.js"

export function authenticate(allowedRoles: Role[] = []) {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized: Missing token",
      });
    }

   const token = authHeader.split(" ")[1];

    if (!token) {
    return res.status(401).json({
        success: false,
        message: "Invalid token format",
    });
    }

    try {
     
      const decoded = verifyAccessToken(token);

if (
  typeof decoded !== "object" ||
  !decoded ||
  !("userId" in decoded) ||
  !("email" in decoded) ||
  !("role" in decoded)
) {
  return res.status(401).json({
    success: false,
    message: "Invalid token structure",
  });
}

      req.user = {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role,
      };

      if (
        allowedRoles.length &&
        !allowedRoles.includes(decoded.role)
      ) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      next();
    } catch {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired access token",
      });
    }
  };
}
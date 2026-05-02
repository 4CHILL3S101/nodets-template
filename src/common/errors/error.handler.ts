import type { Request, Response, NextFunction } from "express";
import { normalizeError } from "./normalized.error.js";

export default function ErrorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const isDev = process.env.NODE_ENV === "development";

  const { statusCode, message, stack } = normalizeError(err);

  console.error({
    name: err?.name,
    code: err?.code,
    message: err?.message,
    stack: err?.stack,
  });

  res.status(statusCode).json({
    success: false,
    message,
    ...(isDev && { stack }),
  });
}
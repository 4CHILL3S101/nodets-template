import { ApiError } from "./api.error.js";

export type NormalizedError = {
  statusCode: number;
  message: string;
  stack?: string | undefined;
};

export function normalizeError(err: any): NormalizedError {
  // 1. Custom API error
  if (err instanceof ApiError) {
    return {
      statusCode: err.statusCode,
      message: err.message,
      stack: err.stack,
    };
  }


  if (typeof err?.code === "string") {
    if (err.code.startsWith("auth/")) {
      return {
        statusCode: 400,
        message: err.message,
        stack: err.stack,
      };
    }
  }

  // 3. Standard JS Error
  if (err instanceof Error) {
    return {
      statusCode: 500,
      message: err.message,
      stack: err.stack,
    };
  }

  // 4. Unknown errors
  return {
    statusCode: 500,
    message:
      "Internal Server Error: We will fix the issue as long as we can, Please try again later. Thankyou!",
  };
}
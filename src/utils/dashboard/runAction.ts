import { TRPCClientError } from "@trpc/client";
import { toast } from "sonner";

const USER_FACING_CODES = new Set([
  "CONFLICT",
  "FORBIDDEN",
  "NOT_FOUND",
  "PRECONDITION_FAILED",
  "TOO_MANY_REQUESTS",
]);

export const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof TRPCClientError && USER_FACING_CODES.has(error.data?.code)
    ? error.message
    : fallback;

export const runAction = async <T>(
  action: () => Promise<T>,
  success: string | ((result: T) => string),
  errorMessage: string,
  onSuccess?: (result: T) => void,
) => {
  try {
    const result = await action();
    toast.success(typeof success === "string" ? success : success(result));
    onSuccess?.(result);
  } catch (error) {
    toast.error(getErrorMessage(error, errorMessage));
  }
};

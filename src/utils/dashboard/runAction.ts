import { toast } from "sonner";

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
    toast.error((error as Error)?.message ?? errorMessage);
  }
};

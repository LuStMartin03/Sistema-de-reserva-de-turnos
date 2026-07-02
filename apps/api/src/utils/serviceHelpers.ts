import { InternalServerError } from "../errors";

/**
 * Re-throws known Error instances (e.g. AppError subclasses) and wraps
 * unknown throwables in an InternalServerError with the given fallback message.
 */
export function rethrowOrWrap(error: unknown, fallbackMessage: string): never {
  if (error instanceof Error) throw error;
  throw new InternalServerError(fallbackMessage);
}

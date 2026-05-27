import { InvalidRequestError } from "./TaskController";

interface SerializedError {
  status: number;
  body: { error: { code: string; message: string } };
}

/**
 * Translates exceptions thrown by use cases / controllers into HTTP responses.
 *
 * We intentionally match against error class *names* rather than importing
 * domain error classes — that way the interfaces layer does not need to
 * depend on the domain layer.
 */
export function serializeError(err: unknown): SerializedError {
  if (err instanceof InvalidRequestError) {
    return {
      status: 400,
      body: { error: { code: "INVALID_REQUEST", message: err.message } },
    };
  }

  if (err instanceof Error) {
    // Domain errors expose a stable `code` property and a class name.
    const code = (err as Error & { code?: string }).code;
    switch (code) {
      case "TASK_NOT_FOUND":
        return { status: 404, body: { error: { code, message: err.message } } };
      case "INVALID_ARGUMENT":
        return { status: 400, body: { error: { code, message: err.message } } };
    }
  }

  const message = err instanceof Error ? err.message : "Unknown server error";
  return {
    status: 500,
    body: { error: { code: "INTERNAL_ERROR", message } },
  };
}

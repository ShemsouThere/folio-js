export interface FolioApiErrorOptions {
  status: number;
  statusText: string;
  url: string;
  body?: unknown;
  retryAfter?: string | null;
}

/**
 * Typed error thrown when the FOLIO API returns a non-success response
 * or when the response cannot be parsed.
 */
export class FolioApiError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly url: string;
  readonly body: unknown;
  readonly retryAfter: string | null;

  constructor(message: string, options: FolioApiErrorOptions) {
    super(message);
    this.name = "FolioApiError";
    this.status = options.status;
    this.statusText = options.statusText;
    this.url = options.url;
    this.body = options.body;
    this.retryAfter = options.retryAfter ?? null;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }

  get isRateLimited(): boolean {
    return this.status === 429;
  }

  get isValidationError(): boolean {
    return this.status === 400 || this.status === 422;
  }
}

export function isFolioApiError(error: unknown): error is FolioApiError {
  return error instanceof FolioApiError;
}

export function messageFromErrorBody(body: unknown, fallback: string): string {
  if (!body || typeof body !== "object") {
    return typeof body === "string" && body.trim() ? body : fallback;
  }
  const record = body as Record<string, unknown>;
  if (typeof record.detail === "string") return record.detail;
  if (typeof record.message === "string") return record.message;
  if (Array.isArray(record.detail) && record.detail.length > 0) {
    const first = record.detail[0];
    if (first && typeof first === "object" && "msg" in first) {
      const msg = (first as { msg?: unknown }).msg;
      if (typeof msg === "string") return msg;
    }
  }
  return fallback;
}

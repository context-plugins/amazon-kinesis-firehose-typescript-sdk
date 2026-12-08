import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServiceUnavailableExceptionError = {
  /** A message that provides information about the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serviceUnavailableExceptionErrorSchema: Schema<ServiceUnavailableExceptionError> =
  s.object<ServiceUnavailableExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

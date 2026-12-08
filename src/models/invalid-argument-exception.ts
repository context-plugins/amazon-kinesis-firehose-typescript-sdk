import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidArgumentException = {
  /** A message that provides information about the error. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidArgumentExceptionSchema: Schema<InvalidArgumentException> =
  s.object<InvalidArgumentException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

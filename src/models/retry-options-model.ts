import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryOptionsModel = {
  /**
   * The period of time during which Firehose retries to deliver data to the specified destination.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryOptionsModelSchema: Schema<RetryOptionsModel> = s.object<RetryOptionsModel>(
  {
    durationInSeconds: s.optional(s.int()),
    _keysMap: {
      durationInSeconds: "DurationInSeconds",
    },
  },
  { additionalProperties: s.json() },
);

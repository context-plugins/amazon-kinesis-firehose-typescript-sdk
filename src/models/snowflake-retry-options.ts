import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeRetryOptions = {
  /** the time period where Firehose will retry sending data to the chosen HTTP endpoint. */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeRetryOptionsSchema: Schema<SnowflakeRetryOptions> = s.object<SnowflakeRetryOptions>(
  {
    durationInSeconds: s.optional(s.int()),
    _keysMap: {
      durationInSeconds: "DurationInSeconds",
    },
  },
  { additionalProperties: s.json() },
);

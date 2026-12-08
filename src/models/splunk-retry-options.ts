import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SplunkRetryOptions = {
  /**
   * The total amount of time that Firehose spends on retries. This duration starts after the
   * initial attempt to send data to Splunk fails. It doesn't include the periods during which
   * Firehose waits for acknowledgment from Splunk after each attempt.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splunkRetryOptionsSchema: Schema<SplunkRetryOptions> = s.object<SplunkRetryOptions>(
  {
    durationInSeconds: s.optional(s.int()),
    _keysMap: {
      durationInSeconds: "DurationInSeconds",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RedshiftRetryOptions = {
  /**
   * The length of time during which Firehose retries delivery after a failure, starting from the
   * initial request and including the first attempt. The default value is 3600 seconds (60
   * minutes). Firehose does not retry if the value of DurationInSeconds is 0 (zero) or if the first
   * delivery attempt takes longer than the current value.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftRetryOptionsSchema: Schema<RedshiftRetryOptions> = s.object<RedshiftRetryOptions>(
  {
    durationInSeconds: s.optional(s.int()),
    _keysMap: {
      durationInSeconds: "DurationInSeconds",
    },
  },
  { additionalProperties: s.json() },
);

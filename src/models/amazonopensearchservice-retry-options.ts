import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmazonopensearchserviceRetryOptions = {
  /**
   * After an initial failure to deliver to Amazon OpenSearch Service, the total amount of time
   * during which Firehose retries delivery (including the first attempt). After this time has
   * elapsed, the failed documents are written to Amazon S3. Default value is 300 seconds (5
   * minutes). A value of 0 (zero) results in no retries.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonopensearchserviceRetryOptionsSchema: Schema<AmazonopensearchserviceRetryOptions> =
  s.object<AmazonopensearchserviceRetryOptions>(
    {
      durationInSeconds: s.optional(s.int()),
      _keysMap: {
        durationInSeconds: "DurationInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );

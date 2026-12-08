import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpEndpointRetryOptions = {
  /**
   * The total amount of time that Firehose spends on retries. This duration starts after the
   * initial attempt to send data to the custom destination via HTTPS endpoint fails. It doesn't
   * include the periods during which Firehose waits for acknowledgment from the specified
   * destination after each attempt.
   */
  durationInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointRetryOptionsSchema: Schema<HttpEndpointRetryOptions> =
  s.object<HttpEndpointRetryOptions>(
    {
      durationInSeconds: s.optional(s.int()),
      _keysMap: {
        durationInSeconds: "DurationInSeconds",
      },
    },
    { additionalProperties: s.json() },
  );

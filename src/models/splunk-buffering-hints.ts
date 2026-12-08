import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SplunkBufferingHints = {
  /**
   * Buffer incoming data for the specified period of time, in seconds, before delivering it to the
   * destination. The default value is 60 (1 minute).
   */
  intervalInSeconds?: number;
  /**
   * Buffer incoming data to the specified size, in MBs, before delivering it to the destination.
   * The default value is 5.
   */
  sizeInMBs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splunkBufferingHintsSchema: Schema<SplunkBufferingHints> = s.object<SplunkBufferingHints>(
  {
    intervalInSeconds: s.optional(s.int()),
    sizeInMBs: s.optional(s.int()),
    _keysMap: {
      intervalInSeconds: "IntervalInSeconds",
      sizeInMBs: "SizeInMBs",
    },
  },
  { additionalProperties: s.json() },
);

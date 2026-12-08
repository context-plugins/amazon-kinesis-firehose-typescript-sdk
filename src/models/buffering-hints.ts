import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BufferingHints = {
  /**
   * Buffer incoming data to the specified size, in MiBs, before delivering it to the destination.
   * The default value is 5. This parameter is optional but if you specify a value for it, you must
   * also specify a value for IntervalInSeconds, and vice versa. We recommend setting this parameter
   * to a value greater than the amount of data you typically ingest into the Firehose stream in 10
   * seconds. For example, if you typically ingest data at 1 MiB/sec, the value should be 10 MiB or
   * higher.
   */
  sizeInMBs?: number;
  /**
   * Buffer incoming data for the specified period of time, in seconds, before delivering it to the
   * destination. The default value is 300. This parameter is optional but if you specify a value
   * for it, you must also specify a value for SizeInMBs, and vice versa.
   */
  intervalInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const bufferingHintsSchema: Schema<BufferingHints> = s.object<BufferingHints>(
  {
    sizeInMBs: s.optional(s.int()),
    intervalInSeconds: s.optional(s.int()),
    _keysMap: {
      sizeInMBs: "SizeInMBs",
      intervalInSeconds: "IntervalInSeconds",
    },
  },
  { additionalProperties: s.json() },
);

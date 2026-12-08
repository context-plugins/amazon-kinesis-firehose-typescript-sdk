import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmazonOpenSearchServerlessBufferingHints = {
  /**
   * Buffer incoming data for the specified period of time, in seconds, before delivering it to the
   * destination. The default value is 300 (5 minutes).
   */
  intervalInSeconds?: number;
  /**
   * Buffer incoming data to the specified size, in MBs, before delivering it to the destination.
   * The default value is 5. We recommend setting this parameter to a value greater than the amount
   * of data you typically ingest into the Firehose stream in 10 seconds. For example, if you
   * typically ingest data at 1 MB/sec, the value should be 10 MB or higher.
   */
  sizeInMBs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonOpenSearchServerlessBufferingHintsSchema: Schema<AmazonOpenSearchServerlessBufferingHints> =
  s.object<AmazonOpenSearchServerlessBufferingHints>(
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeBufferingHints = {
  /**
   * Buffer incoming data to the specified size, in MBs, before delivering it to the destination.
   * The default value is 128.
   */
  sizeInMBs?: number;
  /**
   * Buffer incoming data for the specified period of time, in seconds, before delivering it to the
   * destination. The default value is 0.
   */
  intervalInSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeBufferingHintsSchema: Schema<SnowflakeBufferingHints> =
  s.object<SnowflakeBufferingHints>(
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

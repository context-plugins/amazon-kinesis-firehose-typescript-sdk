import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectPutSourceDescription = {
  /**
   * The value that you configure for this parameter is for information purpose only and does not
   * affect Firehose delivery throughput limit. You can use the Firehose Limits form to request a
   * throughput limit increase.
   */
  throughputHintInMBs?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directPutSourceDescriptionSchema: Schema<DirectPutSourceDescription> =
  s.object<DirectPutSourceDescription>(
    {
      throughputHintInMBs: s.optional(s.int()),
      _keysMap: {
        throughputHintInMBs: "ThroughputHintInMBs",
      },
    },
    { additionalProperties: s.json() },
  );

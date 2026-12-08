import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HiveJsonSerDe = {
  /**
   * Indicates how you want Firehose to parse the date and timestamps that may be present in your
   * input data JSON. To specify these format strings, follow the pattern syntax of JodaTime's
   * DateTimeFormat format strings. For more information, see Class DateTimeFormat. You can also use
   * the special value millis to parse timestamps in epoch milliseconds. If you don't specify a
   * format, Firehose uses java.sql.Timestamp::valueOf by default.
   */
  timestampFormats?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hiveJsonSerDeSchema: Schema<HiveJsonSerDe> = s.object<HiveJsonSerDe>(
  {
    timestampFormats: s.optional(s.array(s.string())),
    _keysMap: {
      timestampFormats: "TimestampFormats",
    },
  },
  { additionalProperties: s.json() },
);

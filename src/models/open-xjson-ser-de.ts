import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OpenXJsonSerDe = {
  /**
   * When set to true, specifies that the names of the keys include dots and that you want Firehose
   * to replace them with underscores. This is useful because Apache Hive does not allow dots in
   * column names. For example, if the JSON contains a key whose name is "a.b", you can define the
   * column name to be "a_b" when using this option. The default is false.
   */
  convertDotsInJsonKeysToUnderscores?: boolean;
  /**
   * When set to true, which is the default, Firehose converts JSON keys to lowercase before
   * deserializing them.
   */
  caseInsensitive?: boolean;
  /**
   * Maps column names to JSON keys that aren't identical to the column names. This is useful when
   * the JSON contains keys that are Hive keywords. For example, timestamp is a Hive keyword. If you
   * have a JSON key named timestamp, set this parameter to {"ts": "timestamp"} to map this key to a
   * column named ts.
   */
  columnToJsonKeyMappings?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const openXJsonSerDeSchema: Schema<OpenXJsonSerDe> = s.object<OpenXJsonSerDe>(
  {
    convertDotsInJsonKeysToUnderscores: s.optional(s.boolean()),
    caseInsensitive: s.optional(s.boolean()),
    columnToJsonKeyMappings: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      convertDotsInJsonKeysToUnderscores: "ConvertDotsInJsonKeysToUnderscores",
      caseInsensitive: "CaseInsensitive",
      columnToJsonKeyMappings: "ColumnToJsonKeyMappings",
    },
  },
  { additionalProperties: s.json() },
);

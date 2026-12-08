import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartitionField = {
  /**
   * The column name to be configured in partition spec. Amazon Data Firehose is in preview release
   * and is subject to change.
   */
  sourceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partitionFieldSchema: Schema<PartitionField> = s.object<PartitionField>(
  {
    sourceName: s.string(),
    _keysMap: {
      sourceName: "SourceName",
    },
  },
  { additionalProperties: s.json() },
);

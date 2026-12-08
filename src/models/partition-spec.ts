import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partitionFieldSchema, type PartitionField } from "./partition-field.js";

export type PartitionSpec = {
  /**
   * List of identity transforms that performs an identity transformation. The transform takes the
   * source value, and does not modify it. Result type is the source type. Amazon Data Firehose is
   * in preview release and is subject to change.
   */
  identity?: PartitionField[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partitionSpecSchema: Schema<PartitionSpec> = s.object<PartitionSpec>(
  {
    identity: s.optional(s.array(s.lazy(() => partitionFieldSchema))),
    _keysMap: {
      identity: "Identity",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { retryOptionsModelSchema, type RetryOptionsModel } from "./retry-options-model.js";

export type DynamicPartitioningConfiguration = {
  retryOptions?: RetryOptionsModel;
  /** Specifies that the dynamic partitioning is enabled for this Firehose stream. */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dynamicPartitioningConfigurationSchema: Schema<DynamicPartitioningConfiguration> =
  s.object<DynamicPartitioningConfiguration>(
    {
      retryOptions: s.optional(s.lazy(() => retryOptionsModelSchema)),
      enabled: s.optional(s.boolean()),
      _keysMap: {
        retryOptions: "RetryOptions",
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

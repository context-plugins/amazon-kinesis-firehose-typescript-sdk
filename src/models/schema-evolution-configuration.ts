import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchemaEvolutionConfiguration = {
  /**
   * Specify whether you want to enable schema evolution. Amazon Data Firehose is in preview release
   * and is subject to change.
   */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaEvolutionConfigurationSchema: Schema<SchemaEvolutionConfiguration> =
  s.object<SchemaEvolutionConfiguration>(
    {
      enabled: s.boolean(),
      _keysMap: {
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

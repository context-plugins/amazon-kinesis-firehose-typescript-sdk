import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputFormatConfigurationSchema,
  type InputFormatConfiguration,
} from "./input-format-configuration.js";
import {
  outputFormatConfigurationSchema,
  type OutputFormatConfiguration,
} from "./output-format-configuration.js";
import { schemaConfigurationSchema, type SchemaConfiguration } from "./schema-configuration.js";

export type DataFormatConversionConfiguration = {
  schemaConfiguration?: SchemaConfiguration;
  inputFormatConfiguration?: InputFormatConfiguration;
  outputFormatConfiguration?: OutputFormatConfiguration;
  /**
   * Defaults to true. Set it to false if you want to disable format conversion while preserving the
   * configuration details.
   */
  enabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataFormatConversionConfigurationSchema: Schema<DataFormatConversionConfiguration> =
  s.object<DataFormatConversionConfiguration>(
    {
      schemaConfiguration: s.optional(s.lazy(() => schemaConfigurationSchema)),
      inputFormatConfiguration: s.optional(s.lazy(() => inputFormatConfigurationSchema)),
      outputFormatConfiguration: s.optional(s.lazy(() => outputFormatConfigurationSchema)),
      enabled: s.optional(s.boolean()),
      _keysMap: {
        schemaConfiguration: "SchemaConfiguration",
        inputFormatConfiguration: "InputFormatConfiguration",
        outputFormatConfiguration: "OutputFormatConfiguration",
        enabled: "Enabled",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorSchema, type Processor } from "./processor.js";

export type ProcessingConfiguration = {
  /** Enables or disables data processing. */
  enabled?: boolean;
  /** The data processors. */
  processors?: Processor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processingConfigurationSchema: Schema<ProcessingConfiguration> =
  s.object<ProcessingConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      processors: s.optional(s.array(s.lazy(() => processorSchema))),
      _keysMap: {
        enabled: "Enabled",
        processors: "Processors",
      },
    },
    { additionalProperties: s.json() },
  );

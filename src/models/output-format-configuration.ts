import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { serializerSchema, type Serializer } from "./serializer.js";

export type OutputFormatConfiguration = {
  serializer?: Serializer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputFormatConfigurationSchema: Schema<OutputFormatConfiguration> =
  s.object<OutputFormatConfiguration>(
    {
      serializer: s.optional(s.lazy(() => serializerSchema)),
      _keysMap: {
        serializer: "Serializer",
      },
    },
    { additionalProperties: s.json() },
  );

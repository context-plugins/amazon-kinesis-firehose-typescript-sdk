import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deserializerSchema, type Deserializer } from "./deserializer.js";

export type InputFormatConfiguration = {
  deserializer?: Deserializer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputFormatConfigurationSchema: Schema<InputFormatConfiguration> =
  s.object<InputFormatConfiguration>(
    {
      deserializer: s.optional(s.lazy(() => deserializerSchema)),
      _keysMap: {
        deserializer: "Deserializer",
      },
    },
    { additionalProperties: s.json() },
  );

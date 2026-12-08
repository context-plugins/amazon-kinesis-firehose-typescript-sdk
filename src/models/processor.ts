import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorParameterSchema, type ProcessorParameter } from "./processor-parameter.js";
import { typeSchema, type Type } from "./type.js";

export type Processor = {
  /** The type of processor. */
  type: Type;
  /** The processor parameters. */
  parameters?: ProcessorParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processorSchema: Schema<Processor> = s.object<Processor>(
  {
    type: typeSchema,
    parameters: s.optional(s.array(s.lazy(() => processorParameterSchema))),
    _keysMap: {
      type: "Type",
      parameters: "Parameters",
    },
  },
  { additionalProperties: s.json() },
);

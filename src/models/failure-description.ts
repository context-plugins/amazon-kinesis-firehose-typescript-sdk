import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeFailureDescriptionSchema, type TypeFailureDescription } from "./type-failure-description.js";

export type FailureDescription = {
  /** The type of error that caused the failure. */
  type: TypeFailureDescription;
  /** A message providing details about the error that caused the failure. */
  details: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failureDescriptionSchema: Schema<FailureDescription> = s.object<FailureDescription>(
  {
    type: typeFailureDescriptionSchema,
    details: s.string(),
    _keysMap: {
      type: "Type",
      details: "Details",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterNameSchema, type ParameterName } from "./parameter-name.js";

export type ProcessorParameter = {
  /**
   * The name of the parameter. Currently the following default values are supported: 3 for
   * NumberOfRetries and 60 for the BufferIntervalInSeconds. The BufferSizeInMBs ranges between 0.2
   * MB and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For
   * Splunk, the default buffering hint is 256 KB.
   */
  parameterName: ParameterName;
  /** The parameter value. */
  parameterValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processorParameterSchema: Schema<ProcessorParameter> = s.object<ProcessorParameter>(
  {
    parameterName: parameterNameSchema,
    parameterValue: s.string(),
    _keysMap: {
      parameterName: "ParameterName",
      parameterValue: "ParameterValue",
    },
  },
  { additionalProperties: s.json() },
);

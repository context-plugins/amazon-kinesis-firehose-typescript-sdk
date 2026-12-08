import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the parameter. Currently the following default values are supported: 3 for
 * NumberOfRetries and 60 for the BufferIntervalInSeconds. The BufferSizeInMBs ranges between 0.2 MB
 * and up to 3MB. The default buffering hint is 1MB for all destinations, except Splunk. For Splunk,
 * the default buffering hint is 256 KB.
 */
export const ParameterName = {
  LambdaArn: "LambdaArn",
  NumberOfRetries: "NumberOfRetries",
  MetadataExtractionQuery: "MetadataExtractionQuery",
  JsonParsingEngine: "JsonParsingEngine",
  RoleArn: "RoleArn",
  BufferSizeInMBs: "BufferSizeInMBs",
  BufferIntervalInSeconds: "BufferIntervalInSeconds",
  SubRecordType: "SubRecordType",
  Delimiter: "Delimiter",
  CompressionFormat: "CompressionFormat",
  DataMessageExtraction: "DataMessageExtraction",
} as const;
export type ParameterName = (typeof ParameterName)[keyof typeof ParameterName] | (string & {});

export const parameterNameSchema: EnumSchema<ParameterName> = s.enumOf<ParameterName>(ParameterName);

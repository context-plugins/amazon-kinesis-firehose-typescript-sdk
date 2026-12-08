import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP
 * endpoint destination. You can back up all documents (AllData) or only the documents that Firehose
 * could not deliver to the specified HTTP endpoint destination (FailedDataOnly).
 */
export const S3BackupModeAllData = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeAllData =
  | (typeof S3BackupModeAllData)[keyof typeof S3BackupModeAllData]
  | (string & {});

export const s3BackupModeAllDataSchema: EnumSchema<S3BackupModeAllData> =
  s.enumOf<S3BackupModeAllData>(S3BackupModeAllData);

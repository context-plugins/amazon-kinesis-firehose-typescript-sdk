import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose an S3 backup mode. Once you set the mode as AllData, you can not change it to
 * FailedDataOnly.
 */
export const S3BackupModeSnowflakeDestinationUpdate = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeSnowflakeDestinationUpdate =
  | (typeof S3BackupModeSnowflakeDestinationUpdate)[keyof typeof S3BackupModeSnowflakeDestinationUpdate]
  | (string & {});

export const s3BackupModeSnowflakeDestinationUpdateSchema: EnumSchema<S3BackupModeSnowflakeDestinationUpdate> =
  s.enumOf<S3BackupModeSnowflakeDestinationUpdate>(S3BackupModeSnowflakeDestinationUpdate);

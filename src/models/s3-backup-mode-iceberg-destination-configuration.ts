import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes how Firehose will backup records. Currently,S3 backup only supports FailedDataOnly. */
export const S3BackupModeIcebergDestinationConfiguration = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeIcebergDestinationConfiguration =
  | (typeof S3BackupModeIcebergDestinationConfiguration)[keyof typeof S3BackupModeIcebergDestinationConfiguration]
  | (string & {});

export const s3BackupModeIcebergDestinationConfigurationSchema: EnumSchema<S3BackupModeIcebergDestinationConfiguration> =
  s.enumOf<S3BackupModeIcebergDestinationConfiguration>(S3BackupModeIcebergDestinationConfiguration);

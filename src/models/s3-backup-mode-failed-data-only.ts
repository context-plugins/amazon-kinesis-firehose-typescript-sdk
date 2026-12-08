import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Choose an S3 backup mode */
export const S3BackupModeFailedDataOnly = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeFailedDataOnly =
  | (typeof S3BackupModeFailedDataOnly)[keyof typeof S3BackupModeFailedDataOnly]
  | (string & {});

export const s3BackupModeFailedDataOnlySchema: EnumSchema<S3BackupModeFailedDataOnly> =
  s.enumOf<S3BackupModeFailedDataOnly>(S3BackupModeFailedDataOnly);

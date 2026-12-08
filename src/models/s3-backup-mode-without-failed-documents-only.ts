import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes how Firehose will backup records. Currently,Firehose only supports FailedDataOnly. */
export const S3BackupModeWithoutFailedDocumentsOnly = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeWithoutFailedDocumentsOnly =
  | (typeof S3BackupModeWithoutFailedDocumentsOnly)[keyof typeof S3BackupModeWithoutFailedDocumentsOnly]
  | (string & {});

export const s3BackupModeWithoutFailedDocumentsOnlySchema: EnumSchema<S3BackupModeWithoutFailedDocumentsOnly> =
  s.enumOf<S3BackupModeWithoutFailedDocumentsOnly>(S3BackupModeWithoutFailedDocumentsOnly);

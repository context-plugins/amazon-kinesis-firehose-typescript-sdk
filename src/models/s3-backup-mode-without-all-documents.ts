import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * You can update a Firehose stream to enable Amazon S3 backup if it is disabled. If backup is
 * enabled, you can't update the Firehose stream to disable it.
 */
export const S3BackupModeWithoutAllDocuments = {
  Disabled: "Disabled",
  Enabled: "Enabled",
} as const;
export type S3BackupModeWithoutAllDocuments =
  | (typeof S3BackupModeWithoutAllDocuments)[keyof typeof S3BackupModeWithoutAllDocuments]
  | (string & {});

export const s3BackupModeWithoutAllDocumentsSchema: EnumSchema<S3BackupModeWithoutAllDocuments> =
  s.enumOf<S3BackupModeWithoutAllDocuments>(S3BackupModeWithoutAllDocuments);

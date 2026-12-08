import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly,
 * Firehose writes any documents that could not be indexed to the configured Amazon S3 destination,
 * with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments,
 * Firehose delivers all incoming records to Amazon S3, and also writes failed documents with
 * AmazonOpenSearchService-failed/ appended to the prefix.
 */
export const S3BackupMode = {
  FailedDocumentsOnly: "FailedDocumentsOnly",
  AllDocuments: "AllDocuments",
} as const;
export type S3BackupMode = (typeof S3BackupMode)[keyof typeof S3BackupMode] | (string & {});

export const s3BackupModeSchema: EnumSchema<S3BackupMode> = s.enumOf<S3BackupMode>(S3BackupMode);

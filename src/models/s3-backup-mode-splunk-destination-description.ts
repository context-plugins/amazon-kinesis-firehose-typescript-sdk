import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how documents should be delivered to Amazon S3. When set to FailedDocumentsOnly, Firehose
 * writes any data that could not be indexed to the configured Amazon S3 destination. When set to
 * AllDocuments, Firehose delivers all incoming records to Amazon S3, and also writes failed
 * documents to Amazon S3. Default value is FailedDocumentsOnly.
 */
export const S3BackupModeSplunkDestinationDescription = {
  FailedEventsOnly: "FailedEventsOnly",
  AllEvents: "AllEvents",
} as const;
export type S3BackupModeSplunkDestinationDescription =
  | (typeof S3BackupModeSplunkDestinationDescription)[keyof typeof S3BackupModeSplunkDestinationDescription]
  | (string & {});

export const s3BackupModeSplunkDestinationDescriptionSchema: EnumSchema<S3BackupModeSplunkDestinationDescription> =
  s.enumOf<S3BackupModeSplunkDestinationDescription>(S3BackupModeSplunkDestinationDescription);

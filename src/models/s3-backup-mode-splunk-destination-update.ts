import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how you want Firehose to back up documents to Amazon S3. When set to
 * FailedDocumentsOnly, Firehose writes any data that could not be indexed to the configured Amazon
 * S3 destination. When set to AllEvents, Firehose delivers all incoming records to Amazon S3, and
 * also writes failed documents to Amazon S3. The default value is FailedEventsOnly. You can update
 * this backup mode from FailedEventsOnly to AllEvents. You can't update it from AllEvents to
 * FailedEventsOnly.
 */
export const S3BackupModeSplunkDestinationUpdate = {
  FailedEventsOnly: "FailedEventsOnly",
  AllEvents: "AllEvents",
} as const;
export type S3BackupModeSplunkDestinationUpdate =
  | (typeof S3BackupModeSplunkDestinationUpdate)[keyof typeof S3BackupModeSplunkDestinationUpdate]
  | (string & {});

export const s3BackupModeSplunkDestinationUpdateSchema: EnumSchema<S3BackupModeSplunkDestinationUpdate> =
  s.enumOf<S3BackupModeSplunkDestinationUpdate>(S3BackupModeSplunkDestinationUpdate);

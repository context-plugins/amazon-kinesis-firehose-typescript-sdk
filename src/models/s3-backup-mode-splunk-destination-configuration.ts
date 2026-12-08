import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how documents should be delivered to Amazon S3. When set to FailedEventsOnly, Firehose
 * writes any data that could not be indexed to the configured Amazon S3 destination. When set to
 * AllEvents, Firehose delivers all incoming records to Amazon S3, and also writes failed documents
 * to Amazon S3. The default value is FailedEventsOnly. You can update this backup mode from
 * FailedEventsOnly to AllEvents. You can't update it from AllEvents to FailedEventsOnly.
 */
export const S3BackupModeSplunkDestinationConfiguration = {
  FailedEventsOnly: "FailedEventsOnly",
  AllEvents: "AllEvents",
} as const;
export type S3BackupModeSplunkDestinationConfiguration =
  | (typeof S3BackupModeSplunkDestinationConfiguration)[keyof typeof S3BackupModeSplunkDestinationConfiguration]
  | (string & {});

export const s3BackupModeSplunkDestinationConfigurationSchema: EnumSchema<S3BackupModeSplunkDestinationConfiguration> =
  s.enumOf<S3BackupModeSplunkDestinationConfiguration>(S3BackupModeSplunkDestinationConfiguration);

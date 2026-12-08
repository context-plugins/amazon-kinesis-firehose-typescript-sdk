import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the S3 bucket backup options for the data that Firehose delivers to the HTTP endpoint
 * destination. You can back up all documents (AllData) or only the documents that Firehose could
 * not deliver to the specified HTTP endpoint destination (FailedDataOnly).
 */
export const S3BackupModeHttpEndpointDestinationConfiguration = {
  FailedDataOnly: "FailedDataOnly",
  AllData: "AllData",
} as const;
export type S3BackupModeHttpEndpointDestinationConfiguration =
  | (typeof S3BackupModeHttpEndpointDestinationConfiguration)[keyof typeof S3BackupModeHttpEndpointDestinationConfiguration]
  | (string & {});

export const s3BackupModeHttpEndpointDestinationConfigurationSchema: EnumSchema<S3BackupModeHttpEndpointDestinationConfiguration> =
  s.enumOf<S3BackupModeHttpEndpointDestinationConfiguration>(
    S3BackupModeHttpEndpointDestinationConfiguration,
  );

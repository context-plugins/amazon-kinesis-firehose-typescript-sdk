import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { hecEndpointTypeSchema, type HecEndpointType } from "./hec-endpoint-type.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeSplunkDestinationUpdateSchema,
  type S3BackupModeSplunkDestinationUpdate,
} from "./s3-backup-mode-splunk-destination-update.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";
import { splunkBufferingHintsSchema, type SplunkBufferingHints } from "./splunk-buffering-hints.js";
import { splunkRetryOptionsSchema, type SplunkRetryOptions } from "./splunk-retry-options.js";

export type SplunkDestinationUpdate = {
  /** The HTTP Event Collector (HEC) endpoint to which Firehose sends your data. */
  hecEndpoint?: string;
  /** This type can be either "Raw" or "Event." */
  hecEndpointType?: HecEndpointType;
  /** A GUID that you obtain from your Splunk cluster when you create a new HEC endpoint. */
  hecToken?: string;
  /**
   * The amount of time that Firehose waits to receive an acknowledgment from Splunk after it sends
   * data. At the end of the timeout period, Firehose either tries to send the data again or
   * considers it an error, based on your retry settings.
   */
  hecAcknowledgmentTimeoutInSeconds?: number;
  retryOptions?: SplunkRetryOptions;
  /**
   * Specifies how you want Firehose to back up documents to Amazon S3. When set to
   * FailedDocumentsOnly, Firehose writes any data that could not be indexed to the configured
   * Amazon S3 destination. When set to AllEvents, Firehose delivers all incoming records to Amazon
   * S3, and also writes failed documents to Amazon S3. The default value is FailedEventsOnly. You
   * can update this backup mode from FailedEventsOnly to AllEvents. You can't update it from
   * AllEvents to FailedEventsOnly.
   */
  s3BackupMode?: S3BackupModeSplunkDestinationUpdate;
  s3Update?: S3DestinationUpdate;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  bufferingHints?: SplunkBufferingHints;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splunkDestinationUpdateSchema: Schema<SplunkDestinationUpdate> =
  s.object<SplunkDestinationUpdate>(
    {
      hecEndpoint: s.optional(s.string()),
      hecEndpointType: s.optional(s.lazy(() => hecEndpointTypeSchema)),
      hecToken: s.optional(s.string()),
      hecAcknowledgmentTimeoutInSeconds: s.optional(s.int()),
      retryOptions: s.optional(s.lazy(() => splunkRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeSplunkDestinationUpdateSchema)),
      s3Update: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      bufferingHints: s.optional(s.lazy(() => splunkBufferingHintsSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      _keysMap: {
        hecEndpoint: "HECEndpoint",
        hecEndpointType: "HECEndpointType",
        hecToken: "HECToken",
        hecAcknowledgmentTimeoutInSeconds: "HECAcknowledgmentTimeoutInSeconds",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3Update: "S3Update",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        bufferingHints: "BufferingHints",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

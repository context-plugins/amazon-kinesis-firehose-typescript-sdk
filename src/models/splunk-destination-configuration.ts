import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { hecEndpointTypeSchema, type HecEndpointType } from "./hec-endpoint-type.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeSplunkDestinationConfigurationSchema,
  type S3BackupModeSplunkDestinationConfiguration,
} from "./s3-backup-mode-splunk-destination-configuration.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";
import { splunkBufferingHintsSchema, type SplunkBufferingHints } from "./splunk-buffering-hints.js";
import { splunkRetryOptionsSchema, type SplunkRetryOptions } from "./splunk-retry-options.js";

export type SplunkDestinationConfiguration = {
  /** The HTTP Event Collector (HEC) endpoint to which Firehose sends your data. */
  hecEndpoint: string;
  /** This type can be either "Raw" or "Event." */
  hecEndpointType: HecEndpointType;
  /** This is a GUID that you obtain from your Splunk cluster when you create a new HEC endpoint. */
  hecToken?: string;
  /**
   * The amount of time that Firehose waits to receive an acknowledgment from Splunk after it sends
   * it data. At the end of the timeout period, Firehose either tries to send the data again or
   * considers it an error, based on your retry settings.
   */
  hecAcknowledgmentTimeoutInSeconds?: number;
  retryOptions?: SplunkRetryOptions;
  /**
   * Defines how documents should be delivered to Amazon S3. When set to FailedEventsOnly, Firehose
   * writes any data that could not be indexed to the configured Amazon S3 destination. When set to
   * AllEvents, Firehose delivers all incoming records to Amazon S3, and also writes failed
   * documents to Amazon S3. The default value is FailedEventsOnly. You can update this backup mode
   * from FailedEventsOnly to AllEvents. You can't update it from AllEvents to FailedEventsOnly.
   */
  s3BackupMode?: S3BackupModeSplunkDestinationConfiguration;
  s3Configuration: S3DestinationConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  bufferingHints?: SplunkBufferingHints;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const splunkDestinationConfigurationSchema: Schema<SplunkDestinationConfiguration> =
  s.object<SplunkDestinationConfiguration>(
    {
      hecEndpoint: s.string(),
      hecEndpointType: hecEndpointTypeSchema,
      hecToken: s.optional(s.string()),
      hecAcknowledgmentTimeoutInSeconds: s.optional(s.int()),
      retryOptions: s.optional(s.lazy(() => splunkRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeSplunkDestinationConfigurationSchema)),
      s3Configuration: s3DestinationConfigurationSchema,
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
        s3Configuration: "S3Configuration",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        bufferingHints: "BufferingHints",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import {
  httpEndpointBufferingHintsSchema,
  type HttpEndpointBufferingHints,
} from "./http-endpoint-buffering-hints.js";
import { httpEndpointDescriptionSchema, type HttpEndpointDescription } from "./http-endpoint-description.js";
import {
  httpEndpointRequestConfigurationSchema,
  type HttpEndpointRequestConfiguration,
} from "./http-endpoint-request-configuration.js";
import {
  httpEndpointRetryOptionsSchema,
  type HttpEndpointRetryOptions,
} from "./http-endpoint-retry-options.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { s3BackupModeAllDataSchema, type S3BackupModeAllData } from "./s3-backup-mode-all-data.js";
import {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./s3-destination-description.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type HttpEndpointDestinationDescription = {
  endpointConfiguration?: HttpEndpointDescription;
  bufferingHints?: HttpEndpointBufferingHints;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  requestConfiguration?: HttpEndpointRequestConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  /** Firehose uses this IAM role for all the permissions that the delivery stream needs. */
  roleArn?: string;
  retryOptions?: HttpEndpointRetryOptions;
  /**
   * Describes the S3 bucket backup options for the data that Kinesis Firehose delivers to the HTTP
   * endpoint destination. You can back up all documents (AllData) or only the documents that
   * Firehose could not deliver to the specified HTTP endpoint destination (FailedDataOnly).
   */
  s3BackupMode?: S3BackupModeAllData;
  s3DestinationDescription?: S3DestinationDescription;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointDestinationDescriptionSchema: Schema<HttpEndpointDestinationDescription> =
  s.object<HttpEndpointDestinationDescription>(
    {
      endpointConfiguration: s.optional(s.lazy(() => httpEndpointDescriptionSchema)),
      bufferingHints: s.optional(s.lazy(() => httpEndpointBufferingHintsSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      requestConfiguration: s.optional(s.lazy(() => httpEndpointRequestConfigurationSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      roleArn: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => httpEndpointRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeAllDataSchema)),
      s3DestinationDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      _keysMap: {
        endpointConfiguration: "EndpointConfiguration",
        bufferingHints: "BufferingHints",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        requestConfiguration: "RequestConfiguration",
        processingConfiguration: "ProcessingConfiguration",
        roleArn: "RoleARN",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3DestinationDescription: "S3DestinationDescription",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

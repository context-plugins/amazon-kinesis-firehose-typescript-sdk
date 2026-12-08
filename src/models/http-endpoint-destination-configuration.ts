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
import {
  httpEndpointConfigurationSchema,
  type HttpEndpointConfiguration,
} from "./http-endpoint-configuration.js";
import {
  httpEndpointRequestConfigurationSchema,
  type HttpEndpointRequestConfiguration,
} from "./http-endpoint-request-configuration.js";
import {
  httpEndpointRetryOptionsSchema,
  type HttpEndpointRetryOptions,
} from "./http-endpoint-retry-options.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeHttpEndpointDestinationConfigurationSchema,
  type S3BackupModeHttpEndpointDestinationConfiguration,
} from "./s3-backup-mode-http-endpoint-destination-configuration.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type HttpEndpointDestinationConfiguration = {
  endpointConfiguration: HttpEndpointConfiguration;
  bufferingHints?: HttpEndpointBufferingHints;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  requestConfiguration?: HttpEndpointRequestConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  /** Firehose uses this IAM role for all the permissions that the delivery stream needs. */
  roleArn?: string;
  retryOptions?: HttpEndpointRetryOptions;
  /**
   * Describes the S3 bucket backup options for the data that Firehose delivers to the HTTP endpoint
   * destination. You can back up all documents (AllData) or only the documents that Firehose could
   * not deliver to the specified HTTP endpoint destination (FailedDataOnly).
   */
  s3BackupMode?: S3BackupModeHttpEndpointDestinationConfiguration;
  s3Configuration: S3DestinationConfiguration;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointDestinationConfigurationSchema: Schema<HttpEndpointDestinationConfiguration> =
  s.object<HttpEndpointDestinationConfiguration>(
    {
      endpointConfiguration: httpEndpointConfigurationSchema,
      bufferingHints: s.optional(s.lazy(() => httpEndpointBufferingHintsSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      requestConfiguration: s.optional(s.lazy(() => httpEndpointRequestConfigurationSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      roleArn: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => httpEndpointRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeHttpEndpointDestinationConfigurationSchema)),
      s3Configuration: s3DestinationConfigurationSchema,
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
        s3Configuration: "S3Configuration",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

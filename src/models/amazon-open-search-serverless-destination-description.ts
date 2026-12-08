import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amazonOpenSearchServerlessBufferingHintsSchema,
  type AmazonOpenSearchServerlessBufferingHints,
} from "./amazon-open-search-serverless-buffering-hints.js";
import {
  amazonOpenSearchServerlessRetryOptionsSchema,
  type AmazonOpenSearchServerlessRetryOptions,
} from "./amazon-open-search-serverless-retry-options.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeVariantBcjtcsSchema,
  type S3BackupModeVariantBcjtcs,
} from "./s3-backup-mode-variant-bcjtcs.js";
import {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./s3-destination-description.js";
import {
  vpcConfigurationDescriptionSchema,
  type VpcConfigurationDescription,
} from "./vpc-configuration-description.js";

export type AmazonOpenSearchServerlessDestinationDescription = {
  /** The Amazon Resource Name (ARN) of the Amazon Web Services credentials. */
  roleArn?: string;
  /**
   * The endpoint to use when communicating with the collection in the Serverless offering for
   * Amazon OpenSearch Service.
   */
  collectionEndpoint?: string;
  /** The Serverless offering for Amazon OpenSearch Service index name. */
  indexName?: string;
  bufferingHints?: AmazonOpenSearchServerlessBufferingHints;
  retryOptions?: AmazonOpenSearchServerlessRetryOptions;
  /** The Amazon S3 backup mode. */
  s3BackupMode?: S3BackupModeVariantBcjtcs;
  s3DestinationDescription?: S3DestinationDescription;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  vpcConfigurationDescription?: VpcConfigurationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonOpenSearchServerlessDestinationDescriptionSchema: Schema<AmazonOpenSearchServerlessDestinationDescription> =
  s.object<AmazonOpenSearchServerlessDestinationDescription>(
    {
      roleArn: s.optional(s.string()),
      collectionEndpoint: s.optional(s.string()),
      indexName: s.optional(s.string()),
      bufferingHints: s.optional(s.lazy(() => amazonOpenSearchServerlessBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => amazonOpenSearchServerlessRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeVariantBcjtcsSchema)),
      s3DestinationDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      vpcConfigurationDescription: s.optional(s.lazy(() => vpcConfigurationDescriptionSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        collectionEndpoint: "CollectionEndpoint",
        indexName: "IndexName",
        bufferingHints: "BufferingHints",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3DestinationDescription: "S3DestinationDescription",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        vpcConfigurationDescription: "VpcConfigurationDescription",
      },
    },
    { additionalProperties: s.json() },
  );

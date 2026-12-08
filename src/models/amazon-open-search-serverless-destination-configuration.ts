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
import { s3BackupModeSchema, type S3BackupMode } from "./s3-backup-mode.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type AmazonOpenSearchServerlessDestinationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling the
   * Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.
   */
  roleArn: string;
  /**
   * The endpoint to use when communicating with the collection in the Serverless offering for
   * Amazon OpenSearch Service.
   */
  collectionEndpoint?: string;
  /** The Serverless offering for Amazon OpenSearch Service index name. */
  indexName: string;
  bufferingHints?: AmazonOpenSearchServerlessBufferingHints;
  retryOptions?: AmazonOpenSearchServerlessRetryOptions;
  /**
   * Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly,
   * Firehose writes any documents that could not be indexed to the configured Amazon S3
   * destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to
   * AllDocuments, Firehose delivers all incoming records to Amazon S3, and also writes failed
   * documents with AmazonOpenSearchService-failed/ appended to the prefix.
   */
  s3BackupMode?: S3BackupMode;
  s3Configuration: S3DestinationConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  vpcConfiguration?: VpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonOpenSearchServerlessDestinationConfigurationSchema: Schema<AmazonOpenSearchServerlessDestinationConfiguration> =
  s.object<AmazonOpenSearchServerlessDestinationConfiguration>(
    {
      roleArn: s.string(),
      collectionEndpoint: s.optional(s.string()),
      indexName: s.string(),
      bufferingHints: s.optional(s.lazy(() => amazonOpenSearchServerlessBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => amazonOpenSearchServerlessRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeSchema)),
      s3Configuration: s3DestinationConfigurationSchema,
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        collectionEndpoint: "CollectionEndpoint",
        indexName: "IndexName",
        bufferingHints: "BufferingHints",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3Configuration: "S3Configuration",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        vpcConfiguration: "VpcConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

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
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";

export type AmazonOpenSearchServerlessDestinationUpdate = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling the
   * Serverless offering for Amazon OpenSearch Service Configuration API and for indexing documents.
   */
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
  s3Update?: S3DestinationUpdate;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonOpenSearchServerlessDestinationUpdateSchema: Schema<AmazonOpenSearchServerlessDestinationUpdate> =
  s.object<AmazonOpenSearchServerlessDestinationUpdate>(
    {
      roleArn: s.optional(s.string()),
      collectionEndpoint: s.optional(s.string()),
      indexName: s.optional(s.string()),
      bufferingHints: s.optional(s.lazy(() => amazonOpenSearchServerlessBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => amazonOpenSearchServerlessRetryOptionsSchema)),
      s3Update: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        collectionEndpoint: "CollectionEndpoint",
        indexName: "IndexName",
        bufferingHints: "BufferingHints",
        retryOptions: "RetryOptions",
        s3Update: "S3Update",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amazonopensearchserviceBufferingHintsSchema,
  type AmazonopensearchserviceBufferingHints,
} from "./amazonopensearchservice-buffering-hints.js";
import {
  amazonopensearchserviceRetryOptionsSchema,
  type AmazonopensearchserviceRetryOptions,
} from "./amazonopensearchservice-retry-options.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { documentIdOptionsSchema, type DocumentIdOptions } from "./document-id-options.js";
import {
  indexRotationPeriodAmazonopensearchserviceDestinationUpdateSchema,
  type IndexRotationPeriodAmazonopensearchserviceDestinationUpdate,
} from "./index-rotation-period-amazonopensearchservice-destination-update.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";

export type AmazonopensearchserviceDestinationUpdate = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling the Amazon
   * OpenSearch Service Configuration API and for indexing documents.
   */
  roleArn?: string;
  /**
   * The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for
   * DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the IAM role specified
   * in RoleARN.
   */
  domainArn?: string;
  /**
   * The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or
   * the DomainARN field.
   */
  clusterEndpoint?: string;
  /** The Amazon OpenSearch Service index name. */
  indexName?: string;
  /**
   * The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per
   * index. If you try to specify a new type for an existing index that already has another type,
   * Firehose returns an error during runtime. If you upgrade Elasticsearch from 6.x to 7.x and
   * don’t update your Firehose stream, Firehose still delivers data to Elasticsearch with the old
   * index name and type name. If you want to update your Firehose stream with a new index name,
   * provide an empty string for TypeName.
   */
  typeName?: string;
  /**
   * The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to
   * IndexName to facilitate the expiration of old data.
   */
  indexRotationPeriod?: IndexRotationPeriodAmazonopensearchserviceDestinationUpdate;
  bufferingHints?: AmazonopensearchserviceBufferingHints;
  retryOptions?: AmazonopensearchserviceRetryOptions;
  s3Update?: S3DestinationUpdate;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  documentIdOptions?: DocumentIdOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonopensearchserviceDestinationUpdateSchema: Schema<AmazonopensearchserviceDestinationUpdate> =
  s.object<AmazonopensearchserviceDestinationUpdate>(
    {
      roleArn: s.optional(s.string()),
      domainArn: s.optional(s.string()),
      clusterEndpoint: s.optional(s.string()),
      indexName: s.optional(s.string()),
      typeName: s.optional(s.string()),
      indexRotationPeriod: s.optional(
        s.lazy(() => indexRotationPeriodAmazonopensearchserviceDestinationUpdateSchema),
      ),
      bufferingHints: s.optional(s.lazy(() => amazonopensearchserviceBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => amazonopensearchserviceRetryOptionsSchema)),
      s3Update: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      documentIdOptions: s.optional(s.lazy(() => documentIdOptionsSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        domainArn: "DomainARN",
        clusterEndpoint: "ClusterEndpoint",
        indexName: "IndexName",
        typeName: "TypeName",
        indexRotationPeriod: "IndexRotationPeriod",
        bufferingHints: "BufferingHints",
        retryOptions: "RetryOptions",
        s3Update: "S3Update",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        documentIdOptions: "DocumentIdOptions",
      },
    },
    { additionalProperties: s.json() },
  );

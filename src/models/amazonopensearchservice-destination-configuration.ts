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
import { indexRotationPeriodSchema, type IndexRotationPeriod } from "./index-rotation-period.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { s3BackupModeSchema, type S3BackupMode } from "./s3-backup-mode.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type AmazonopensearchserviceDestinationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling the Amazon
   * OpenSearch Service Configuration API and for indexing documents.
   */
  roleArn: string;
  /**
   * The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for
   * DescribeElasticsearchDomain, DescribeElasticsearchDomains, and
   * DescribeElasticsearchDomainConfig after assuming the role specified in RoleARN.
   */
  domainArn?: string;
  /**
   * The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or
   * the DomainARN field.
   */
  clusterEndpoint?: string;
  /** The ElasticsearAmazon OpenSearch Service index name. */
  indexName: string;
  /**
   * The Amazon OpenSearch Service type name. For Elasticsearch 6.x, there can be only one type per
   * index. If you try to specify a new type for an existing index that already has another type,
   * Firehose returns an error during run time.
   */
  typeName?: string;
  /**
   * The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the
   * IndexName to facilitate the expiration of old data.
   */
  indexRotationPeriod?: IndexRotationPeriod;
  bufferingHints?: AmazonopensearchserviceBufferingHints;
  retryOptions?: AmazonopensearchserviceRetryOptions;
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
  documentIdOptions?: DocumentIdOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amazonopensearchserviceDestinationConfigurationSchema: Schema<AmazonopensearchserviceDestinationConfiguration> =
  s.object<AmazonopensearchserviceDestinationConfiguration>(
    {
      roleArn: s.string(),
      domainArn: s.optional(s.string()),
      clusterEndpoint: s.optional(s.string()),
      indexName: s.string(),
      typeName: s.optional(s.string()),
      indexRotationPeriod: s.optional(s.lazy(() => indexRotationPeriodSchema)),
      bufferingHints: s.optional(s.lazy(() => amazonopensearchserviceBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => amazonopensearchserviceRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeSchema)),
      s3Configuration: s3DestinationConfigurationSchema,
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      vpcConfiguration: s.optional(s.lazy(() => vpcConfigurationSchema)),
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
        s3BackupMode: "S3BackupMode",
        s3Configuration: "S3Configuration",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        vpcConfiguration: "VpcConfiguration",
        documentIdOptions: "DocumentIdOptions",
      },
    },
    { additionalProperties: s.json() },
  );

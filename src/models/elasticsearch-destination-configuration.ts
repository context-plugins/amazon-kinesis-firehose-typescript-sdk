import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { documentIdOptionsSchema, type DocumentIdOptions } from "./document-id-options.js";
import {
  elasticsearchBufferingHintsSchema,
  type ElasticsearchBufferingHints,
} from "./elasticsearch-buffering-hints.js";
import {
  elasticsearchRetryOptionsSchema,
  type ElasticsearchRetryOptions,
} from "./elasticsearch-retry-options.js";
import {
  indexRotationPeriodElasticsearchDestinationConfigurationSchema,
  type IndexRotationPeriodElasticsearchDestinationConfiguration,
} from "./index-rotation-period-elasticsearch-destination-configuration.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeElasticsearchDestinationConfigurationSchema,
  type S3BackupModeElasticsearchDestinationConfiguration,
} from "./s3-backup-mode-elasticsearch-destination-configuration.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import { vpcConfigurationSchema, type VpcConfiguration } from "./vpc-configuration.js";

export type ElasticsearchDestinationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling the Amazon
   * OpenSearch Service Configuration API and for indexing documents. For more information, see
   * Grant Firehose Access to an Amazon S3 Destination and Amazon Resource Names (ARNs) and Amazon
   * Web Services Service Namespaces.
   */
  roleArn: string;
  /**
   * The ARN of the Amazon OpenSearch Service domain. The IAM role must have permissions for
   * DescribeDomain, DescribeDomains, and DescribeDomainConfig after assuming the role specified in
   * RoleARN. For more information, see Amazon Resource Names (ARNs) and Amazon Web Services Service
   * Namespaces. Specify either ClusterEndpoint or DomainARN.
   */
  domainArn?: string;
  /**
   * The endpoint to use when communicating with the cluster. Specify either this ClusterEndpoint or
   * the DomainARN field.
   */
  clusterEndpoint?: string;
  /** The Elasticsearch index name. */
  indexName: string;
  /**
   * The Elasticsearch type name. For Elasticsearch 6.x, there can be only one type per index. If
   * you try to specify a new type for an existing index that already has another type, Firehose
   * returns an error during run time. For Elasticsearch 7.x, don't specify a TypeName.
   */
  typeName?: string;
  /**
   * The Elasticsearch index rotation period. Index rotation appends a timestamp to the IndexName to
   * facilitate the expiration of old data. For more information, see Index Rotation for the Amazon
   * OpenSearch Service Destination. The default value is OneDay.
   */
  indexRotationPeriod?: IndexRotationPeriodElasticsearchDestinationConfiguration;
  bufferingHints?: ElasticsearchBufferingHints;
  retryOptions?: ElasticsearchRetryOptions;
  /**
   * Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly,
   * Firehose writes any documents that could not be indexed to the configured Amazon S3
   * destination, with AmazonOpenSearchService-failed/ appended to the key prefix. When set to
   * AllDocuments, Firehose delivers all incoming records to Amazon S3, and also writes failed
   * documents with AmazonOpenSearchService-failed/ appended to the prefix. For more information,
   * see Amazon S3 Backup for the Amazon OpenSearch Service Destination. Default value is
   * FailedDocumentsOnly. You can't change this backup mode after yo
   */
  s3BackupMode?: S3BackupModeElasticsearchDestinationConfiguration;
  s3Configuration: S3DestinationConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  vpcConfiguration?: VpcConfiguration;
  documentIdOptions?: DocumentIdOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchDestinationConfigurationSchema: Schema<ElasticsearchDestinationConfiguration> =
  s.object<ElasticsearchDestinationConfiguration>(
    {
      roleArn: s.string(),
      domainArn: s.optional(s.string()),
      clusterEndpoint: s.optional(s.string()),
      indexName: s.string(),
      typeName: s.optional(s.string()),
      indexRotationPeriod: s.optional(
        s.lazy(() => indexRotationPeriodElasticsearchDestinationConfigurationSchema),
      ),
      bufferingHints: s.optional(s.lazy(() => elasticsearchBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => elasticsearchRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeElasticsearchDestinationConfigurationSchema)),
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

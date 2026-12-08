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
  indexRotationPeriodElasticsearchDestinationDescriptionSchema,
  type IndexRotationPeriodElasticsearchDestinationDescription,
} from "./index-rotation-period-elasticsearch-destination-description.js";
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

export type ElasticsearchDestinationDescription = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information,
   * see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  roleArn?: string;
  /**
   * The ARN of the Amazon OpenSearch Service domain. For more information, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces. Firehose uses either ClusterEndpoint
   * or DomainARN to send data to Amazon OpenSearch Service.
   */
  domainArn?: string;
  /**
   * The endpoint to use when communicating with the cluster. Firehose uses either this
   * ClusterEndpoint or the DomainARN field to send data to Amazon OpenSearch Service.
   */
  clusterEndpoint?: string;
  /** The Elasticsearch index name. */
  indexName?: string;
  /**
   * The Elasticsearch type name. This applies to Elasticsearch 6.x and lower versions. For
   * Elasticsearch 7.x and OpenSearch Service 1.x, there's no value for TypeName.
   */
  typeName?: string;
  /** The Elasticsearch index rotation period */
  indexRotationPeriod?: IndexRotationPeriodElasticsearchDestinationDescription;
  bufferingHints?: ElasticsearchBufferingHints;
  retryOptions?: ElasticsearchRetryOptions;
  /** The Amazon S3 backup mode. */
  s3BackupMode?: S3BackupModeVariantBcjtcs;
  s3DestinationDescription?: S3DestinationDescription;
  processingConfiguration?: ProcessingConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  vpcConfigurationDescription?: VpcConfigurationDescription;
  documentIdOptions?: DocumentIdOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchDestinationDescriptionSchema: Schema<ElasticsearchDestinationDescription> =
  s.object<ElasticsearchDestinationDescription>(
    {
      roleArn: s.optional(s.string()),
      domainArn: s.optional(s.string()),
      clusterEndpoint: s.optional(s.string()),
      indexName: s.optional(s.string()),
      typeName: s.optional(s.string()),
      indexRotationPeriod: s.optional(
        s.lazy(() => indexRotationPeriodElasticsearchDestinationDescriptionSchema),
      ),
      bufferingHints: s.optional(s.lazy(() => elasticsearchBufferingHintsSchema)),
      retryOptions: s.optional(s.lazy(() => elasticsearchRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeVariantBcjtcsSchema)),
      s3DestinationDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      vpcConfigurationDescription: s.optional(s.lazy(() => vpcConfigurationDescriptionSchema)),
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
        s3DestinationDescription: "S3DestinationDescription",
        processingConfiguration: "ProcessingConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        vpcConfigurationDescription: "VpcConfigurationDescription",
        documentIdOptions: "DocumentIdOptions",
      },
    },
    { additionalProperties: s.json() },
  );

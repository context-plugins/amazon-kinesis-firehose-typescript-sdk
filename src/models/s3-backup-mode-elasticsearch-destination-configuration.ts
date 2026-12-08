import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Defines how documents should be delivered to Amazon S3. When it is set to FailedDocumentsOnly,
 * Firehose writes any documents that could not be indexed to the configured Amazon S3 destination,
 * with AmazonOpenSearchService-failed/ appended to the key prefix. When set to AllDocuments,
 * Firehose delivers all incoming records to Amazon S3, and also writes failed documents with
 * AmazonOpenSearchService-failed/ appended to the prefix. For more information, see Amazon S3
 * Backup for the Amazon OpenSearch Service Destination. Default value is FailedDocumentsOnly. You
 * can't change this backup mode after yo
 */
export const S3BackupModeElasticsearchDestinationConfiguration = {
  FailedDocumentsOnly: "FailedDocumentsOnly",
  AllDocuments: "AllDocuments",
} as const;
export type S3BackupModeElasticsearchDestinationConfiguration =
  | (typeof S3BackupModeElasticsearchDestinationConfiguration)[keyof typeof S3BackupModeElasticsearchDestinationConfiguration]
  | (string & {});

export const s3BackupModeElasticsearchDestinationConfigurationSchema: EnumSchema<S3BackupModeElasticsearchDestinationConfiguration> =
  s.enumOf<S3BackupModeElasticsearchDestinationConfiguration>(
    S3BackupModeElasticsearchDestinationConfiguration,
  );

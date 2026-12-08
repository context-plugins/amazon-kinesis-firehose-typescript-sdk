export { AmazonKinesisFirehoseClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { DeliveryStreams } from "./resources/delivery-streams.js";
export { Operations } from "./resources/operations.js";

export {
  amazonOpenSearchServerlessBufferingHintsSchema,
  type AmazonOpenSearchServerlessBufferingHints,
} from "./models/amazon-open-search-serverless-buffering-hints.js";
export {
  amazonOpenSearchServerlessDestinationConfigurationSchema,
  type AmazonOpenSearchServerlessDestinationConfiguration,
} from "./models/amazon-open-search-serverless-destination-configuration.js";
export {
  amazonOpenSearchServerlessDestinationDescriptionSchema,
  type AmazonOpenSearchServerlessDestinationDescription,
} from "./models/amazon-open-search-serverless-destination-description.js";
export {
  amazonOpenSearchServerlessDestinationUpdateSchema,
  type AmazonOpenSearchServerlessDestinationUpdate,
} from "./models/amazon-open-search-serverless-destination-update.js";
export {
  amazonOpenSearchServerlessRetryOptionsSchema,
  type AmazonOpenSearchServerlessRetryOptions,
} from "./models/amazon-open-search-serverless-retry-options.js";
export {
  amazonopensearchserviceBufferingHintsSchema,
  type AmazonopensearchserviceBufferingHints,
} from "./models/amazonopensearchservice-buffering-hints.js";
export {
  amazonopensearchserviceDestinationConfigurationSchema,
  type AmazonopensearchserviceDestinationConfiguration,
} from "./models/amazonopensearchservice-destination-configuration.js";
export {
  amazonopensearchserviceDestinationDescriptionSchema,
  type AmazonopensearchserviceDestinationDescription,
} from "./models/amazonopensearchservice-destination-description.js";
export {
  amazonopensearchserviceDestinationUpdateSchema,
  type AmazonopensearchserviceDestinationUpdate,
} from "./models/amazonopensearchservice-destination-update.js";
export {
  amazonopensearchserviceRetryOptionsSchema,
  type AmazonopensearchserviceRetryOptions,
} from "./models/amazonopensearchservice-retry-options.js";
export {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./models/authentication-configuration.js";
export { bufferingHintsSchema, type BufferingHints } from "./models/buffering-hints.js";
export { catalogConfigurationSchema, type CatalogConfiguration } from "./models/catalog-configuration.js";
export {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./models/cloud-watch-logging-options.js";
export { Compression, compressionSchema } from "./models/compression.js";
export { CompressionFormat, compressionFormatSchema } from "./models/compression-format.js";
export {
  CompressionFormatVariantZivqhv,
  compressionFormatVariantZivqhvSchema,
} from "./models/compression-format-variant-zivqhv.js";
export { CompressionOrcSerDe, compressionOrcSerDeSchema } from "./models/compression-orc-ser-de.js";
export {
  concurrentModificationExceptionSchema,
  type ConcurrentModificationException,
} from "./models/concurrent-modification-exception.js";
export {
  concurrentModificationExceptionErrorSchema,
  type ConcurrentModificationExceptionError,
} from "./models/concurrent-modification-exception-error.js";
export { Connectivity, connectivitySchema } from "./models/connectivity.js";
export { ContentEncoding, contentEncodingSchema } from "./models/content-encoding.js";
export { copyCommandSchema, type CopyCommand } from "./models/copy-command.js";
export {
  createDeliveryStreamInputSchema,
  type CreateDeliveryStreamInput,
} from "./models/create-delivery-stream-input.js";
export {
  createDeliveryStreamOutputSchema,
  type CreateDeliveryStreamOutput,
} from "./models/create-delivery-stream-output.js";
export {
  dataFormatConversionConfigurationSchema,
  type DataFormatConversionConfiguration,
} from "./models/data-format-conversion-configuration.js";
export { DataLoadingOption, dataLoadingOptionSchema } from "./models/data-loading-option.js";
export {
  DataLoadingOptionSnowflakeDestinationUpdate,
  dataLoadingOptionSnowflakeDestinationUpdateSchema,
} from "./models/data-loading-option-snowflake-destination-update.js";
export { databaseColumnListSchema, type DatabaseColumnList } from "./models/database-column-list.js";
export { databaseListSchema, type DatabaseList } from "./models/database-list.js";
export { databaseSnapshotInfoSchema, type DatabaseSnapshotInfo } from "./models/database-snapshot-info.js";
export {
  databaseSourceAuthenticationConfigurationSchema,
  type DatabaseSourceAuthenticationConfiguration,
} from "./models/database-source-authentication-configuration.js";
export {
  databaseSourceConfigurationSchema,
  type DatabaseSourceConfiguration,
} from "./models/database-source-configuration.js";
export {
  databaseSourceDescriptionSchema,
  type DatabaseSourceDescription,
} from "./models/database-source-description.js";
export {
  databaseSourceVpcConfigurationSchema,
  type DatabaseSourceVpcConfiguration,
} from "./models/database-source-vpc-configuration.js";
export { databaseTableListSchema, type DatabaseTableList } from "./models/database-table-list.js";
export {
  DefaultDocumentIdFormat,
  defaultDocumentIdFormatSchema,
} from "./models/default-document-id-format.js";
export {
  deleteDeliveryStreamInputSchema,
  type DeleteDeliveryStreamInput,
} from "./models/delete-delivery-stream-input.js";
export {
  deliveryStreamDescriptionSchema,
  type DeliveryStreamDescription,
} from "./models/delivery-stream-description.js";
export {
  deliveryStreamEncryptionConfigurationSchema,
  type DeliveryStreamEncryptionConfiguration,
} from "./models/delivery-stream-encryption-configuration.js";
export {
  deliveryStreamEncryptionConfigurationInputSchema,
  type DeliveryStreamEncryptionConfigurationInput,
} from "./models/delivery-stream-encryption-configuration-input.js";
export { DeliveryStreamStatus, deliveryStreamStatusSchema } from "./models/delivery-stream-status.js";
export { DeliveryStreamType, deliveryStreamTypeSchema } from "./models/delivery-stream-type.js";
export {
  DeliveryStreamTypeDeliveryStreamDescription,
  deliveryStreamTypeDeliveryStreamDescriptionSchema,
} from "./models/delivery-stream-type-delivery-stream-description.js";
export {
  DeliveryStreamTypeListDeliveryStreamsInput,
  deliveryStreamTypeListDeliveryStreamsInputSchema,
} from "./models/delivery-stream-type-list-delivery-streams-input.js";
export {
  describeDeliveryStreamInputSchema,
  type DescribeDeliveryStreamInput,
} from "./models/describe-delivery-stream-input.js";
export {
  describeDeliveryStreamOutputSchema,
  type DescribeDeliveryStreamOutput,
} from "./models/describe-delivery-stream-output.js";
export { deserializerSchema, type Deserializer } from "./models/deserializer.js";
export {
  destinationDescriptionSchema,
  type DestinationDescription,
} from "./models/destination-description.js";
export {
  destinationTableConfigurationSchema,
  type DestinationTableConfiguration,
} from "./models/destination-table-configuration.js";
export {
  directPutSourceConfigurationSchema,
  type DirectPutSourceConfiguration,
} from "./models/direct-put-source-configuration.js";
export {
  directPutSourceDescriptionSchema,
  type DirectPutSourceDescription,
} from "./models/direct-put-source-description.js";
export { documentIdOptionsSchema, type DocumentIdOptions } from "./models/document-id-options.js";
export {
  dynamicPartitioningConfigurationSchema,
  type DynamicPartitioningConfiguration,
} from "./models/dynamic-partitioning-configuration.js";
export {
  elasticsearchBufferingHintsSchema,
  type ElasticsearchBufferingHints,
} from "./models/elasticsearch-buffering-hints.js";
export {
  elasticsearchDestinationConfigurationSchema,
  type ElasticsearchDestinationConfiguration,
} from "./models/elasticsearch-destination-configuration.js";
export {
  elasticsearchDestinationDescriptionSchema,
  type ElasticsearchDestinationDescription,
} from "./models/elasticsearch-destination-description.js";
export {
  elasticsearchDestinationUpdateSchema,
  type ElasticsearchDestinationUpdate,
} from "./models/elasticsearch-destination-update.js";
export {
  elasticsearchRetryOptionsSchema,
  type ElasticsearchRetryOptions,
} from "./models/elasticsearch-retry-options.js";
export {
  encryptionConfigurationSchema,
  type EncryptionConfiguration,
} from "./models/encryption-configuration.js";
export {
  extendedS3DestinationConfigurationSchema,
  type ExtendedS3DestinationConfiguration,
} from "./models/extended-s3-destination-configuration.js";
export {
  extendedS3DestinationDescriptionSchema,
  type ExtendedS3DestinationDescription,
} from "./models/extended-s3-destination-description.js";
export {
  extendedS3DestinationUpdateSchema,
  type ExtendedS3DestinationUpdate,
} from "./models/extended-s3-destination-update.js";
export { failureDescriptionSchema, type FailureDescription } from "./models/failure-description.js";
export { FormatVersion, formatVersionSchema } from "./models/format-version.js";
export { HecEndpointType, hecEndpointTypeSchema } from "./models/hec-endpoint-type.js";
export { hiveJsonSerDeSchema, type HiveJsonSerDe } from "./models/hive-json-ser-de.js";
export {
  httpEndpointBufferingHintsSchema,
  type HttpEndpointBufferingHints,
} from "./models/http-endpoint-buffering-hints.js";
export {
  httpEndpointCommonAttributeSchema,
  type HttpEndpointCommonAttribute,
} from "./models/http-endpoint-common-attribute.js";
export {
  httpEndpointConfigurationSchema,
  type HttpEndpointConfiguration,
} from "./models/http-endpoint-configuration.js";
export {
  httpEndpointDescriptionSchema,
  type HttpEndpointDescription,
} from "./models/http-endpoint-description.js";
export {
  httpEndpointDestinationConfigurationSchema,
  type HttpEndpointDestinationConfiguration,
} from "./models/http-endpoint-destination-configuration.js";
export {
  httpEndpointDestinationDescriptionSchema,
  type HttpEndpointDestinationDescription,
} from "./models/http-endpoint-destination-description.js";
export {
  httpEndpointDestinationUpdateSchema,
  type HttpEndpointDestinationUpdate,
} from "./models/http-endpoint-destination-update.js";
export {
  httpEndpointRequestConfigurationSchema,
  type HttpEndpointRequestConfiguration,
} from "./models/http-endpoint-request-configuration.js";
export {
  httpEndpointRetryOptionsSchema,
  type HttpEndpointRetryOptions,
} from "./models/http-endpoint-retry-options.js";
export {
  icebergDestinationConfigurationSchema,
  type IcebergDestinationConfiguration,
} from "./models/iceberg-destination-configuration.js";
export {
  icebergDestinationDescriptionSchema,
  type IcebergDestinationDescription,
} from "./models/iceberg-destination-description.js";
export {
  icebergDestinationUpdateSchema,
  type IcebergDestinationUpdate,
} from "./models/iceberg-destination-update.js";
export { IndexRotationPeriod, indexRotationPeriodSchema } from "./models/index-rotation-period.js";
export {
  IndexRotationPeriodAmazonopensearchserviceDestinationDescription,
  indexRotationPeriodAmazonopensearchserviceDestinationDescriptionSchema,
} from "./models/index-rotation-period-amazonopensearchservice-destination-description.js";
export {
  IndexRotationPeriodAmazonopensearchserviceDestinationUpdate,
  indexRotationPeriodAmazonopensearchserviceDestinationUpdateSchema,
} from "./models/index-rotation-period-amazonopensearchservice-destination-update.js";
export {
  IndexRotationPeriodElasticsearchDestinationConfiguration,
  indexRotationPeriodElasticsearchDestinationConfigurationSchema,
} from "./models/index-rotation-period-elasticsearch-destination-configuration.js";
export {
  IndexRotationPeriodElasticsearchDestinationDescription,
  indexRotationPeriodElasticsearchDestinationDescriptionSchema,
} from "./models/index-rotation-period-elasticsearch-destination-description.js";
export {
  IndexRotationPeriodElasticsearchDestinationUpdate,
  indexRotationPeriodElasticsearchDestinationUpdateSchema,
} from "./models/index-rotation-period-elasticsearch-destination-update.js";
export {
  inputFormatConfigurationSchema,
  type InputFormatConfiguration,
} from "./models/input-format-configuration.js";
export {
  invalidArgumentExceptionSchema,
  type InvalidArgumentException,
} from "./models/invalid-argument-exception.js";
export {
  invalidArgumentExceptionErrorSchema,
  type InvalidArgumentExceptionError,
} from "./models/invalid-argument-exception-error.js";
export { kmsEncryptionConfigSchema, type KmsEncryptionConfig } from "./models/kms-encryption-config.js";
export { KeyType, keyTypeSchema } from "./models/key-type.js";
export {
  KeyTypeDeliveryStreamEncryptionConfiguration,
  keyTypeDeliveryStreamEncryptionConfigurationSchema,
} from "./models/key-type-delivery-stream-encryption-configuration.js";
export {
  kinesisStreamSourceConfigurationSchema,
  type KinesisStreamSourceConfiguration,
} from "./models/kinesis-stream-source-configuration.js";
export {
  kinesisStreamSourceDescriptionSchema,
  type KinesisStreamSourceDescription,
} from "./models/kinesis-stream-source-description.js";
export {
  listDeliveryStreamsInputSchema,
  type ListDeliveryStreamsInput,
} from "./models/list-delivery-streams-input.js";
export {
  listDeliveryStreamsOutputSchema,
  type ListDeliveryStreamsOutput,
} from "./models/list-delivery-streams-output.js";
export {
  listTagsForDeliveryStreamInputSchema,
  type ListTagsForDeliveryStreamInput,
} from "./models/list-tags-for-delivery-stream-input.js";
export {
  listTagsForDeliveryStreamOutputSchema,
  type ListTagsForDeliveryStreamOutput,
} from "./models/list-tags-for-delivery-stream-output.js";
export {
  mskSourceConfigurationSchema,
  type MskSourceConfiguration,
} from "./models/msk-source-configuration.js";
export { mskSourceDescriptionSchema, type MskSourceDescription } from "./models/msk-source-description.js";
export { NoEncryptionConfig, noEncryptionConfigSchema } from "./models/no-encryption-config.js";
export { openXJsonSerDeSchema, type OpenXJsonSerDe } from "./models/open-xjson-ser-de.js";
export { orcSerDeSchema, type OrcSerDe } from "./models/orc-ser-de.js";
export {
  outputFormatConfigurationSchema,
  type OutputFormatConfiguration,
} from "./models/output-format-configuration.js";
export { ParameterName, parameterNameSchema } from "./models/parameter-name.js";
export { parquetSerDeSchema, type ParquetSerDe } from "./models/parquet-ser-de.js";
export { partitionFieldSchema, type PartitionField } from "./models/partition-field.js";
export { partitionSpecSchema, type PartitionSpec } from "./models/partition-spec.js";
export {
  processingConfigurationSchema,
  type ProcessingConfiguration,
} from "./models/processing-configuration.js";
export { processorSchema, type Processor } from "./models/processor.js";
export { processorParameterSchema, type ProcessorParameter } from "./models/processor-parameter.js";
export { putRecordBatchInputSchema, type PutRecordBatchInput } from "./models/put-record-batch-input.js";
export { putRecordBatchOutputSchema, type PutRecordBatchOutput } from "./models/put-record-batch-output.js";
export {
  putRecordBatchResponseEntrySchema,
  type PutRecordBatchResponseEntry,
} from "./models/put-record-batch-response-entry.js";
export { putRecordInputSchema, type PutRecordInput } from "./models/put-record-input.js";
export { putRecordOutputSchema, type PutRecordOutput } from "./models/put-record-output.js";
export { recordModelSchema, type RecordModel } from "./models/record-model.js";
export {
  redshiftDestinationConfigurationSchema,
  type RedshiftDestinationConfiguration,
} from "./models/redshift-destination-configuration.js";
export {
  redshiftDestinationDescriptionSchema,
  type RedshiftDestinationDescription,
} from "./models/redshift-destination-description.js";
export {
  redshiftDestinationUpdateSchema,
  type RedshiftDestinationUpdate,
} from "./models/redshift-destination-update.js";
export { redshiftRetryOptionsSchema, type RedshiftRetryOptions } from "./models/redshift-retry-options.js";
export { RequestedBy, requestedBySchema } from "./models/requested-by.js";
export {
  resourceInUseExceptionSchema,
  type ResourceInUseException,
} from "./models/resource-in-use-exception.js";
export {
  resourceInUseExceptionErrorSchema,
  type ResourceInUseExceptionError,
} from "./models/resource-in-use-exception-error.js";
export {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "./models/resource-not-found-exception.js";
export {
  resourceNotFoundExceptionErrorSchema,
  type ResourceNotFoundExceptionError,
} from "./models/resource-not-found-exception-error.js";
export { retryOptionsModelSchema, type RetryOptionsModel } from "./models/retry-options-model.js";
export { S3BackupMode, s3BackupModeSchema } from "./models/s3-backup-mode.js";
export { S3BackupModeAllData, s3BackupModeAllDataSchema } from "./models/s3-backup-mode-all-data.js";
export { S3BackupModeDisabled, s3BackupModeDisabledSchema } from "./models/s3-backup-mode-disabled.js";
export {
  S3BackupModeElasticsearchDestinationConfiguration,
  s3BackupModeElasticsearchDestinationConfigurationSchema,
} from "./models/s3-backup-mode-elasticsearch-destination-configuration.js";
export { S3BackupModeEnabled, s3BackupModeEnabledSchema } from "./models/s3-backup-mode-enabled.js";
export {
  S3BackupModeFailedDataOnly,
  s3BackupModeFailedDataOnlySchema,
} from "./models/s3-backup-mode-failed-data-only.js";
export {
  S3BackupModeHttpEndpointDestinationConfiguration,
  s3BackupModeHttpEndpointDestinationConfigurationSchema,
} from "./models/s3-backup-mode-http-endpoint-destination-configuration.js";
export {
  S3BackupModeIcebergDestinationConfiguration,
  s3BackupModeIcebergDestinationConfigurationSchema,
} from "./models/s3-backup-mode-iceberg-destination-configuration.js";
export {
  S3BackupModeSnowflakeDestinationUpdate,
  s3BackupModeSnowflakeDestinationUpdateSchema,
} from "./models/s3-backup-mode-snowflake-destination-update.js";
export {
  S3BackupModeSplunkDestinationConfiguration,
  s3BackupModeSplunkDestinationConfigurationSchema,
} from "./models/s3-backup-mode-splunk-destination-configuration.js";
export {
  S3BackupModeSplunkDestinationDescription,
  s3BackupModeSplunkDestinationDescriptionSchema,
} from "./models/s3-backup-mode-splunk-destination-description.js";
export {
  S3BackupModeSplunkDestinationUpdate,
  s3BackupModeSplunkDestinationUpdateSchema,
} from "./models/s3-backup-mode-splunk-destination-update.js";
export {
  S3BackupModeVariantBcjtcs,
  s3BackupModeVariantBcjtcsSchema,
} from "./models/s3-backup-mode-variant-bcjtcs.js";
export {
  S3BackupModeWithoutAllDocuments,
  s3BackupModeWithoutAllDocumentsSchema,
} from "./models/s3-backup-mode-without-all-documents.js";
export {
  S3BackupModeWithoutFailedDocumentsOnly,
  s3BackupModeWithoutFailedDocumentsOnlySchema,
} from "./models/s3-backup-mode-without-failed-documents-only.js";
export {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./models/s3-destination-configuration.js";
export {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./models/s3-destination-description.js";
export { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./models/s3-destination-update.js";
export { SslMode, sslModeSchema } from "./models/ssl-mode.js";
export { schemaConfigurationSchema, type SchemaConfiguration } from "./models/schema-configuration.js";
export {
  schemaEvolutionConfigurationSchema,
  type SchemaEvolutionConfiguration,
} from "./models/schema-evolution-configuration.js";
export {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./models/secrets-manager-configuration.js";
export { serializerSchema, type Serializer } from "./models/serializer.js";
export {
  serviceUnavailableExceptionSchema,
  type ServiceUnavailableException,
} from "./models/service-unavailable-exception.js";
export {
  serviceUnavailableExceptionErrorSchema,
  type ServiceUnavailableExceptionError,
} from "./models/service-unavailable-exception-error.js";
export {
  snowflakeBufferingHintsSchema,
  type SnowflakeBufferingHints,
} from "./models/snowflake-buffering-hints.js";
export {
  snowflakeDestinationConfigurationSchema,
  type SnowflakeDestinationConfiguration,
} from "./models/snowflake-destination-configuration.js";
export {
  snowflakeDestinationDescriptionSchema,
  type SnowflakeDestinationDescription,
} from "./models/snowflake-destination-description.js";
export {
  snowflakeDestinationUpdateSchema,
  type SnowflakeDestinationUpdate,
} from "./models/snowflake-destination-update.js";
export { snowflakeRetryOptionsSchema, type SnowflakeRetryOptions } from "./models/snowflake-retry-options.js";
export {
  snowflakeRoleConfigurationSchema,
  type SnowflakeRoleConfiguration,
} from "./models/snowflake-role-configuration.js";
export {
  snowflakeVpcConfigurationSchema,
  type SnowflakeVpcConfiguration,
} from "./models/snowflake-vpc-configuration.js";
export { sourceDescriptionSchema, type SourceDescription } from "./models/source-description.js";
export { splunkBufferingHintsSchema, type SplunkBufferingHints } from "./models/splunk-buffering-hints.js";
export {
  splunkDestinationConfigurationSchema,
  type SplunkDestinationConfiguration,
} from "./models/splunk-destination-configuration.js";
export {
  splunkDestinationDescriptionSchema,
  type SplunkDestinationDescription,
} from "./models/splunk-destination-description.js";
export {
  splunkDestinationUpdateSchema,
  type SplunkDestinationUpdate,
} from "./models/splunk-destination-update.js";
export { splunkRetryOptionsSchema, type SplunkRetryOptions } from "./models/splunk-retry-options.js";
export {
  startDeliveryStreamEncryptionInputSchema,
  type StartDeliveryStreamEncryptionInput,
} from "./models/start-delivery-stream-encryption-input.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusDeliveryStreamEncryptionConfiguration,
  statusDeliveryStreamEncryptionConfigurationSchema,
} from "./models/status-delivery-stream-encryption-configuration.js";
export {
  stopDeliveryStreamEncryptionInputSchema,
  type StopDeliveryStreamEncryptionInput,
} from "./models/stop-delivery-stream-encryption-input.js";
export {
  tableCreationConfigurationSchema,
  type TableCreationConfiguration,
} from "./models/table-creation-configuration.js";
export { tagSchema, type Tag } from "./models/tag.js";
export {
  tagDeliveryStreamInputSchema,
  type TagDeliveryStreamInput,
} from "./models/tag-delivery-stream-input.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeFailureDescription, typeFailureDescriptionSchema } from "./models/type-failure-description.js";
export { TypeMySql, typeMySqlSchema } from "./models/type-my-sql.js";
export {
  untagDeliveryStreamInputSchema,
  type UntagDeliveryStreamInput,
} from "./models/untag-delivery-stream-input.js";
export {
  updateDestinationInputSchema,
  type UpdateDestinationInput,
} from "./models/update-destination-input.js";
export { vpcConfigurationSchema, type VpcConfiguration } from "./models/vpc-configuration.js";
export {
  vpcConfigurationDescriptionSchema,
  type VpcConfigurationDescription,
} from "./models/vpc-configuration-description.js";
export { WriterVersion, writerVersionSchema } from "./models/writer-version.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAmazonKinesisFirehoseOperationsApi,
  xAmzTargetAmazonKinesisFirehoseOperationsApiSchema,
} from "./models/xamz-target-amazon-kinesis-firehose-operations-api.js";
export {
  XAmzTargetDeleteDeliveryStream,
  xAmzTargetDeleteDeliveryStreamSchema,
} from "./models/xamz-target-delete-delivery-stream.js";
export {
  XAmzTargetDescribeDeliveryStream,
  xAmzTargetDescribeDeliveryStreamSchema,
} from "./models/xamz-target-describe-delivery-stream.js";
export {
  XAmzTargetListDeliveryStreams,
  xAmzTargetListDeliveryStreamsSchema,
} from "./models/xamz-target-list-delivery-streams.js";
export { XAmzTargetPutRecord, xAmzTargetPutRecordSchema } from "./models/xamz-target-put-record.js";
export {
  XAmzTargetPutRecordBatch,
  xAmzTargetPutRecordBatchSchema,
} from "./models/xamz-target-put-record-batch.js";
export {
  XAmzTargetStartDeliveryStreamEncryption,
  xAmzTargetStartDeliveryStreamEncryptionSchema,
} from "./models/xamz-target-start-delivery-stream-encryption.js";
export {
  XAmzTargetStopDeliveryStreamEncryption,
  xAmzTargetStopDeliveryStreamEncryptionSchema,
} from "./models/xamz-target-stop-delivery-stream-encryption.js";
export {
  XAmzTargetTagDeliveryStream,
  xAmzTargetTagDeliveryStreamSchema,
} from "./models/xamz-target-tag-delivery-stream.js";
export {
  XAmzTargetUntagDeliveryStream,
  xAmzTargetUntagDeliveryStreamSchema,
} from "./models/xamz-target-untag-delivery-stream.js";
export {
  XAmzTargetUpdateDestination,
  xAmzTargetUpdateDestinationSchema,
} from "./models/xamz-target-update-destination.js";

export {
  CoreError as AmazonKinesisFirehoseError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";

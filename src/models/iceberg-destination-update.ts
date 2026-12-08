import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferingHintsSchema, type BufferingHints } from "./buffering-hints.js";
import { catalogConfigurationSchema, type CatalogConfiguration } from "./catalog-configuration.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import {
  destinationTableConfigurationSchema,
  type DestinationTableConfiguration,
} from "./destination-table-configuration.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { retryOptionsModelSchema, type RetryOptionsModel } from "./retry-options-model.js";
import {
  s3BackupModeWithoutFailedDocumentsOnlySchema,
  type S3BackupModeWithoutFailedDocumentsOnly,
} from "./s3-backup-mode-without-failed-documents-only.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import {
  schemaEvolutionConfigurationSchema,
  type SchemaEvolutionConfiguration,
} from "./schema-evolution-configuration.js";
import {
  tableCreationConfigurationSchema,
  type TableCreationConfiguration,
} from "./table-creation-configuration.js";

export type IcebergDestinationUpdate = {
  /**
   * Provides a list of DestinationTableConfigurations which Firehose uses to deliver data to Apache
   * Iceberg Tables. Firehose will write data with insert if table specific configuration is not
   * provided here.
   */
  destinationTableConfigurationList?: DestinationTableConfiguration[];
  schemaEvolutionConfiguration?: SchemaEvolutionConfiguration;
  tableCreationConfiguration?: TableCreationConfiguration;
  bufferingHints?: BufferingHints;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  processingConfiguration?: ProcessingConfiguration;
  /**
   * Describes how Firehose will backup records. Currently,Firehose only supports FailedDataOnly.
   */
  s3BackupMode?: S3BackupModeWithoutFailedDocumentsOnly;
  retryOptions?: RetryOptionsModel;
  /**
   * The Amazon Resource Name (ARN) of the IAM role to be assumed by Firehose for calling Apache
   * Iceberg Tables.
   */
  roleArn?: string;
  /**
   * Describes whether all incoming data for this delivery stream will be append only (inserts only
   * and not for updates and deletes) for Iceberg delivery. This feature is only applicable for
   * Apache Iceberg Tables. The default value is false. If you set this value to true, Firehose
   * automatically increases the throughput limit of a stream based on the throttling levels of the
   * stream. If you set this parameter to true for a stream with updates and deletes, you will see
   * out of order delivery.
   */
  appendOnly?: boolean;
  catalogConfiguration?: CatalogConfiguration;
  s3Configuration?: S3DestinationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const icebergDestinationUpdateSchema: Schema<IcebergDestinationUpdate> =
  s.object<IcebergDestinationUpdate>(
    {
      destinationTableConfigurationList: s.optional(
        s.array(s.lazy(() => destinationTableConfigurationSchema)),
      ),
      schemaEvolutionConfiguration: s.optional(s.lazy(() => schemaEvolutionConfigurationSchema)),
      tableCreationConfiguration: s.optional(s.lazy(() => tableCreationConfigurationSchema)),
      bufferingHints: s.optional(s.lazy(() => bufferingHintsSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeWithoutFailedDocumentsOnlySchema)),
      retryOptions: s.optional(s.lazy(() => retryOptionsModelSchema)),
      roleArn: s.optional(s.string()),
      appendOnly: s.optional(s.boolean()),
      catalogConfiguration: s.optional(s.lazy(() => catalogConfigurationSchema)),
      s3Configuration: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
      _keysMap: {
        destinationTableConfigurationList: "DestinationTableConfigurationList",
        schemaEvolutionConfiguration: "SchemaEvolutionConfiguration",
        tableCreationConfiguration: "TableCreationConfiguration",
        bufferingHints: "BufferingHints",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        processingConfiguration: "ProcessingConfiguration",
        s3BackupMode: "S3BackupMode",
        retryOptions: "RetryOptions",
        roleArn: "RoleARN",
        appendOnly: "AppendOnly",
        catalogConfiguration: "CatalogConfiguration",
        s3Configuration: "S3Configuration",
      },
    },
    { additionalProperties: s.json() },
  );

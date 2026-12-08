import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { dataLoadingOptionSchema, type DataLoadingOption } from "./data-loading-option.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeFailedDataOnlySchema,
  type S3BackupModeFailedDataOnly,
} from "./s3-backup-mode-failed-data-only.js";
import {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./s3-destination-description.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";
import { snowflakeBufferingHintsSchema, type SnowflakeBufferingHints } from "./snowflake-buffering-hints.js";
import { snowflakeRetryOptionsSchema, type SnowflakeRetryOptions } from "./snowflake-retry-options.js";
import {
  snowflakeRoleConfigurationSchema,
  type SnowflakeRoleConfiguration,
} from "./snowflake-role-configuration.js";
import {
  snowflakeVpcConfigurationSchema,
  type SnowflakeVpcConfiguration,
} from "./snowflake-vpc-configuration.js";

export type SnowflakeDestinationDescription = {
  /**
   * URL for accessing your Snowflake account. This URL must include your account identifier. Note
   * that the protocol (https://) and port number are optional.
   */
  accountUrl?: string;
  /** User login name for the Snowflake account. */
  user?: string;
  /** All data in Snowflake is maintained in databases. */
  database?: string;
  /**
   * Each database consists of one or more schemas, which are logical groupings of database objects,
   * such as tables and views
   */
  schema?: string;
  /**
   * All data in Snowflake is stored in database tables, logically structured as collections of
   * columns and rows.
   */
  table?: string;
  snowflakeRoleConfiguration?: SnowflakeRoleConfiguration;
  /**
   * Choose to load JSON keys mapped to table column names or choose to split the JSON payload where
   * content is mapped to a record content column and source metadata is mapped to a record metadata
   * column.
   */
  dataLoadingOption?: DataLoadingOption;
  /** The name of the record metadata column */
  metaDataColumnName?: string;
  /** The name of the record content column */
  contentColumnName?: string;
  snowflakeVpcConfiguration?: SnowflakeVpcConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  processingConfiguration?: ProcessingConfiguration;
  /** The Amazon Resource Name (ARN) of the Snowflake role */
  roleArn?: string;
  retryOptions?: SnowflakeRetryOptions;
  /** Choose an S3 backup mode */
  s3BackupMode?: S3BackupModeFailedDataOnly;
  s3DestinationDescription?: S3DestinationDescription;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  bufferingHints?: SnowflakeBufferingHints;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeDestinationDescriptionSchema: Schema<SnowflakeDestinationDescription> =
  s.object<SnowflakeDestinationDescription>(
    {
      accountUrl: s.optional(s.string()),
      user: s.optional(s.string()),
      database: s.optional(s.string()),
      schema: s.optional(s.string()),
      table: s.optional(s.string()),
      snowflakeRoleConfiguration: s.optional(s.lazy(() => snowflakeRoleConfigurationSchema)),
      dataLoadingOption: s.optional(s.lazy(() => dataLoadingOptionSchema)),
      metaDataColumnName: s.optional(s.string()),
      contentColumnName: s.optional(s.string()),
      snowflakeVpcConfiguration: s.optional(s.lazy(() => snowflakeVpcConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      roleArn: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => snowflakeRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeFailedDataOnlySchema)),
      s3DestinationDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      bufferingHints: s.optional(s.lazy(() => snowflakeBufferingHintsSchema)),
      _keysMap: {
        accountUrl: "AccountUrl",
        user: "User",
        database: "Database",
        schema: "Schema",
        table: "Table",
        snowflakeRoleConfiguration: "SnowflakeRoleConfiguration",
        dataLoadingOption: "DataLoadingOption",
        metaDataColumnName: "MetaDataColumnName",
        contentColumnName: "ContentColumnName",
        snowflakeVpcConfiguration: "SnowflakeVpcConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        processingConfiguration: "ProcessingConfiguration",
        roleArn: "RoleARN",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3DestinationDescription: "S3DestinationDescription",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
        bufferingHints: "BufferingHints",
      },
    },
    { additionalProperties: s.json() },
  );

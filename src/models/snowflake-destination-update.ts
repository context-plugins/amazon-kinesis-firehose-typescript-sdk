import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import {
  dataLoadingOptionSnowflakeDestinationUpdateSchema,
  type DataLoadingOptionSnowflakeDestinationUpdate,
} from "./data-loading-option-snowflake-destination-update.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import {
  s3BackupModeSnowflakeDestinationUpdateSchema,
  type S3BackupModeSnowflakeDestinationUpdate,
} from "./s3-backup-mode-snowflake-destination-update.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";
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

export type SnowflakeDestinationUpdate = {
  /**
   * URL for accessing your Snowflake account. This URL must include your account identifier. Note
   * that the protocol (https://) and port number are optional.
   */
  accountUrl?: string;
  /**
   * The private key used to encrypt your Snowflake client. For information, see Using Key Pair
   * Authentication & Key Rotation.
   */
  privateKey?: string;
  /**
   * Passphrase to decrypt the private key when the key is encrypted. For information, see Using Key
   * Pair Authentication & Key Rotation.
   */
  keyPassphrase?: string;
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
   * JSON keys mapped to table column names or choose to split the JSON payload where content is
   * mapped to a record content column and source metadata is mapped to a record metadata column.
   */
  dataLoadingOption?: DataLoadingOptionSnowflakeDestinationUpdate;
  /** The name of the record metadata column */
  metaDataColumnName?: string;
  /** The name of the content metadata column */
  contentColumnName?: string;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  processingConfiguration?: ProcessingConfiguration;
  /** The Amazon Resource Name (ARN) of the Snowflake role */
  roleArn?: string;
  retryOptions?: SnowflakeRetryOptions;
  /**
   * Choose an S3 backup mode. Once you set the mode as AllData, you can not change it to
   * FailedDataOnly.
   */
  s3BackupMode?: S3BackupModeSnowflakeDestinationUpdate;
  s3Update?: S3DestinationUpdate;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  bufferingHints?: SnowflakeBufferingHints;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeDestinationUpdateSchema: Schema<SnowflakeDestinationUpdate> =
  s.object<SnowflakeDestinationUpdate>(
    {
      accountUrl: s.optional(s.string()),
      privateKey: s.optional(s.string()),
      keyPassphrase: s.optional(s.string()),
      user: s.optional(s.string()),
      database: s.optional(s.string()),
      schema: s.optional(s.string()),
      table: s.optional(s.string()),
      snowflakeRoleConfiguration: s.optional(s.lazy(() => snowflakeRoleConfigurationSchema)),
      dataLoadingOption: s.optional(s.lazy(() => dataLoadingOptionSnowflakeDestinationUpdateSchema)),
      metaDataColumnName: s.optional(s.string()),
      contentColumnName: s.optional(s.string()),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      roleArn: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => snowflakeRetryOptionsSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeSnowflakeDestinationUpdateSchema)),
      s3Update: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      bufferingHints: s.optional(s.lazy(() => snowflakeBufferingHintsSchema)),
      _keysMap: {
        accountUrl: "AccountUrl",
        privateKey: "PrivateKey",
        keyPassphrase: "KeyPassphrase",
        user: "User",
        database: "Database",
        schema: "Schema",
        table: "Table",
        snowflakeRoleConfiguration: "SnowflakeRoleConfiguration",
        dataLoadingOption: "DataLoadingOption",
        metaDataColumnName: "MetaDataColumnName",
        contentColumnName: "ContentColumnName",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        processingConfiguration: "ProcessingConfiguration",
        roleArn: "RoleARN",
        retryOptions: "RetryOptions",
        s3BackupMode: "S3BackupMode",
        s3Update: "S3Update",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
        bufferingHints: "BufferingHints",
      },
    },
    { additionalProperties: s.json() },
  );

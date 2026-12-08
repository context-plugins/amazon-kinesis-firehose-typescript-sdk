import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { copyCommandSchema, type CopyCommand } from "./copy-command.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { redshiftRetryOptionsSchema, type RedshiftRetryOptions } from "./redshift-retry-options.js";
import { s3BackupModeDisabledSchema, type S3BackupModeDisabled } from "./s3-backup-mode-disabled.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type RedshiftDestinationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information,
   * see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  roleArn: string;
  /** The database connection string. */
  clusterJdbcurl: string;
  copyCommand: CopyCommand;
  /** The name of the user. */
  username?: string;
  /** The user password. */
  password?: string;
  retryOptions?: RedshiftRetryOptions;
  s3Configuration: S3DestinationConfiguration;
  processingConfiguration?: ProcessingConfiguration;
  /**
   * The Amazon S3 backup mode. After you create a Firehose stream, you can update it to enable
   * Amazon S3 backup if it is disabled. If backup is enabled, you can't update the Firehose stream
   * to disable it.
   */
  s3BackupMode?: S3BackupModeDisabled;
  s3BackupConfiguration?: S3DestinationConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDestinationConfigurationSchema: Schema<RedshiftDestinationConfiguration> =
  s.object<RedshiftDestinationConfiguration>(
    {
      roleArn: s.string(),
      clusterJdbcurl: s.string(),
      copyCommand: copyCommandSchema,
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => redshiftRetryOptionsSchema)),
      s3Configuration: s3DestinationConfigurationSchema,
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeDisabledSchema)),
      s3BackupConfiguration: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        clusterJdbcurl: "ClusterJDBCURL",
        copyCommand: "CopyCommand",
        username: "Username",
        password: "Password",
        retryOptions: "RetryOptions",
        s3Configuration: "S3Configuration",
        processingConfiguration: "ProcessingConfiguration",
        s3BackupMode: "S3BackupMode",
        s3BackupConfiguration: "S3BackupConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

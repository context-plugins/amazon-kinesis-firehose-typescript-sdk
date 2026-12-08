import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { copyCommandSchema, type CopyCommand } from "./copy-command.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { redshiftRetryOptionsSchema, type RedshiftRetryOptions } from "./redshift-retry-options.js";
import {
  s3BackupModeWithoutAllDocumentsSchema,
  type S3BackupModeWithoutAllDocuments,
} from "./s3-backup-mode-without-all-documents.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type RedshiftDestinationUpdate = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information,
   * see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  roleArn?: string;
  /** The database connection string. */
  clusterJdbcurl?: string;
  copyCommand?: CopyCommand;
  /** The name of the user. */
  username?: string;
  /** The user password. */
  password?: string;
  retryOptions?: RedshiftRetryOptions;
  s3Update?: S3DestinationUpdate;
  processingConfiguration?: ProcessingConfiguration;
  /**
   * You can update a Firehose stream to enable Amazon S3 backup if it is disabled. If backup is
   * enabled, you can't update the Firehose stream to disable it.
   */
  s3BackupMode?: S3BackupModeWithoutAllDocuments;
  s3BackupUpdate?: S3DestinationUpdate;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDestinationUpdateSchema: Schema<RedshiftDestinationUpdate> =
  s.object<RedshiftDestinationUpdate>(
    {
      roleArn: s.optional(s.string()),
      clusterJdbcurl: s.optional(s.string()),
      copyCommand: s.optional(s.lazy(() => copyCommandSchema)),
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => redshiftRetryOptionsSchema)),
      s3Update: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeWithoutAllDocumentsSchema)),
      s3BackupUpdate: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        clusterJdbcurl: "ClusterJDBCURL",
        copyCommand: "CopyCommand",
        username: "Username",
        password: "Password",
        retryOptions: "RetryOptions",
        s3Update: "S3Update",
        processingConfiguration: "ProcessingConfiguration",
        s3BackupMode: "S3BackupMode",
        s3BackupUpdate: "S3BackupUpdate",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

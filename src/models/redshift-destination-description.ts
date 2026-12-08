import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { copyCommandSchema, type CopyCommand } from "./copy-command.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { redshiftRetryOptionsSchema, type RedshiftRetryOptions } from "./redshift-retry-options.js";
import { s3BackupModeEnabledSchema, type S3BackupModeEnabled } from "./s3-backup-mode-enabled.js";
import {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./s3-destination-description.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type RedshiftDestinationDescription = {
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
  retryOptions?: RedshiftRetryOptions;
  s3DestinationDescription: S3DestinationDescription;
  processingConfiguration?: ProcessingConfiguration;
  /** The Amazon S3 backup mode. */
  s3BackupMode?: S3BackupModeEnabled;
  s3BackupDescription?: S3DestinationDescription;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  secretsManagerConfiguration?: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftDestinationDescriptionSchema: Schema<RedshiftDestinationDescription> =
  s.object<RedshiftDestinationDescription>(
    {
      roleArn: s.string(),
      clusterJdbcurl: s.string(),
      copyCommand: copyCommandSchema,
      username: s.optional(s.string()),
      retryOptions: s.optional(s.lazy(() => redshiftRetryOptionsSchema)),
      s3DestinationDescription: s3DestinationDescriptionSchema,
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeEnabledSchema)),
      s3BackupDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      secretsManagerConfiguration: s.optional(s.lazy(() => secretsManagerConfigurationSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        clusterJdbcurl: "ClusterJDBCURL",
        copyCommand: "CopyCommand",
        username: "Username",
        retryOptions: "RetryOptions",
        s3DestinationDescription: "S3DestinationDescription",
        processingConfiguration: "ProcessingConfiguration",
        s3BackupMode: "S3BackupMode",
        s3BackupDescription: "S3BackupDescription",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

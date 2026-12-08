import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferingHintsSchema, type BufferingHints } from "./buffering-hints.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import {
  compressionFormatVariantZivqhvSchema,
  type CompressionFormatVariantZivqhv,
} from "./compression-format-variant-zivqhv.js";
import {
  dataFormatConversionConfigurationSchema,
  type DataFormatConversionConfiguration,
} from "./data-format-conversion-configuration.js";
import {
  dynamicPartitioningConfigurationSchema,
  type DynamicPartitioningConfiguration,
} from "./dynamic-partitioning-configuration.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";
import { processingConfigurationSchema, type ProcessingConfiguration } from "./processing-configuration.js";
import { s3BackupModeDisabledSchema, type S3BackupModeDisabled } from "./s3-backup-mode-disabled.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";

export type ExtendedS3DestinationConfiguration = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information,
   * see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  roleArn: string;
  /**
   * The ARN of the S3 bucket. For more information, see Amazon Resource Names (ARNs) and Amazon Web
   * Services Service Namespaces.
   */
  bucketArn: string;
  /**
   * The "YYYY/MM/DD/HH" time format prefix is automatically used for delivered Amazon S3 files. You
   * can also specify a custom prefix, as described in Custom Prefixes for Amazon S3 Objects.
   */
  prefix?: string;
  /**
   * A prefix that Firehose evaluates and adds to failed records before writing them to S3. This
   * prefix appears immediately following the bucket name. For information about how to specify this
   * prefix, see Custom Prefixes for Amazon S3 Objects.
   */
  errorOutputPrefix?: string;
  bufferingHints?: BufferingHints;
  /** The compression format. If no value is specified, the default is UNCOMPRESSED. */
  compressionFormat?: CompressionFormatVariantZivqhv;
  encryptionConfiguration?: EncryptionConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  processingConfiguration?: ProcessingConfiguration;
  /**
   * The Amazon S3 backup mode. After you create a Firehose stream, you can update it to enable
   * Amazon S3 backup if it is disabled. If backup is enabled, you can't update the Firehose stream
   * to disable it.
   */
  s3BackupMode?: S3BackupModeDisabled;
  s3BackupConfiguration?: S3DestinationConfiguration;
  dataFormatConversionConfiguration?: DataFormatConversionConfiguration;
  dynamicPartitioningConfiguration?: DynamicPartitioningConfiguration;
  /** Specify a file extension. It will override the default file extension */
  fileExtension?: string;
  /** The time zone you prefer. UTC is the default. */
  customTimeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extendedS3DestinationConfigurationSchema: Schema<ExtendedS3DestinationConfiguration> =
  s.object<ExtendedS3DestinationConfiguration>(
    {
      roleArn: s.string(),
      bucketArn: s.string(),
      prefix: s.optional(s.string()),
      errorOutputPrefix: s.optional(s.string()),
      bufferingHints: s.optional(s.lazy(() => bufferingHintsSchema)),
      compressionFormat: s.optional(s.lazy(() => compressionFormatVariantZivqhvSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeDisabledSchema)),
      s3BackupConfiguration: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
      dataFormatConversionConfiguration: s.optional(s.lazy(() => dataFormatConversionConfigurationSchema)),
      dynamicPartitioningConfiguration: s.optional(s.lazy(() => dynamicPartitioningConfigurationSchema)),
      fileExtension: s.optional(s.string()),
      customTimeZone: s.optional(s.string()),
      _keysMap: {
        roleArn: "RoleARN",
        bucketArn: "BucketARN",
        prefix: "Prefix",
        errorOutputPrefix: "ErrorOutputPrefix",
        bufferingHints: "BufferingHints",
        compressionFormat: "CompressionFormat",
        encryptionConfiguration: "EncryptionConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
        processingConfiguration: "ProcessingConfiguration",
        s3BackupMode: "S3BackupMode",
        s3BackupConfiguration: "S3BackupConfiguration",
        dataFormatConversionConfiguration: "DataFormatConversionConfiguration",
        dynamicPartitioningConfiguration: "DynamicPartitioningConfiguration",
        fileExtension: "FileExtension",
        customTimeZone: "CustomTimeZone",
      },
    },
    { additionalProperties: s.json() },
  );

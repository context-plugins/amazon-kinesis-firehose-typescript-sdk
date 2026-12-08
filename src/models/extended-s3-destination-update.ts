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
import {
  s3BackupModeWithoutAllDocumentsSchema,
  type S3BackupModeWithoutAllDocuments,
} from "./s3-backup-mode-without-all-documents.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";

export type ExtendedS3DestinationUpdate = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services credentials. For more information,
   * see Amazon Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  roleArn?: string;
  /**
   * The ARN of the S3 bucket. For more information, see Amazon Resource Names (ARNs) and Amazon Web
   * Services Service Namespaces.
   */
  bucketArn?: string;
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
   * You can update a Firehose stream to enable Amazon S3 backup if it is disabled. If backup is
   * enabled, you can't update the Firehose stream to disable it.
   */
  s3BackupMode?: S3BackupModeWithoutAllDocuments;
  s3BackupUpdate?: S3DestinationUpdate;
  dataFormatConversionConfiguration?: DataFormatConversionConfiguration;
  dynamicPartitioningConfiguration?: DynamicPartitioningConfiguration;
  /** Specify a file extension. It will override the default file extension */
  fileExtension?: string;
  /** The time zone you prefer. UTC is the default. */
  customTimeZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const extendedS3DestinationUpdateSchema: Schema<ExtendedS3DestinationUpdate> =
  s.object<ExtendedS3DestinationUpdate>(
    {
      roleArn: s.optional(s.string()),
      bucketArn: s.optional(s.string()),
      prefix: s.optional(s.string()),
      errorOutputPrefix: s.optional(s.string()),
      bufferingHints: s.optional(s.lazy(() => bufferingHintsSchema)),
      compressionFormat: s.optional(s.lazy(() => compressionFormatVariantZivqhvSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      processingConfiguration: s.optional(s.lazy(() => processingConfigurationSchema)),
      s3BackupMode: s.optional(s.lazy(() => s3BackupModeWithoutAllDocumentsSchema)),
      s3BackupUpdate: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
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
        s3BackupUpdate: "S3BackupUpdate",
        dataFormatConversionConfiguration: "DataFormatConversionConfiguration",
        dynamicPartitioningConfiguration: "DynamicPartitioningConfiguration",
        fileExtension: "FileExtension",
        customTimeZone: "CustomTimeZone",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bufferingHintsSchema, type BufferingHints } from "./buffering-hints.js";
import {
  cloudWatchLoggingOptionsSchema,
  type CloudWatchLoggingOptions,
} from "./cloud-watch-logging-options.js";
import { compressionFormatSchema, type CompressionFormat } from "./compression-format.js";
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type S3DestinationConfiguration = {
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
  /**
   * The compression format. If no value is specified, the default is UNCOMPRESSED. The compression
   * formats SNAPPY or ZIP cannot be specified for Amazon Redshift destinations because they are not
   * supported by the Amazon Redshift COPY operation that reads from the S3 bucket.
   */
  compressionFormat?: CompressionFormat;
  encryptionConfiguration?: EncryptionConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationConfigurationSchema: Schema<S3DestinationConfiguration> =
  s.object<S3DestinationConfiguration>(
    {
      roleArn: s.string(),
      bucketArn: s.string(),
      prefix: s.optional(s.string()),
      errorOutputPrefix: s.optional(s.string()),
      bufferingHints: s.optional(s.lazy(() => bufferingHintsSchema)),
      compressionFormat: s.optional(s.lazy(() => compressionFormatSchema)),
      encryptionConfiguration: s.optional(s.lazy(() => encryptionConfigurationSchema)),
      cloudWatchLoggingOptions: s.optional(s.lazy(() => cloudWatchLoggingOptionsSchema)),
      _keysMap: {
        roleArn: "RoleARN",
        bucketArn: "BucketARN",
        prefix: "Prefix",
        errorOutputPrefix: "ErrorOutputPrefix",
        bufferingHints: "BufferingHints",
        compressionFormat: "CompressionFormat",
        encryptionConfiguration: "EncryptionConfiguration",
        cloudWatchLoggingOptions: "CloudWatchLoggingOptions",
      },
    },
    { additionalProperties: s.json() },
  );

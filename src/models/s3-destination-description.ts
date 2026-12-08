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
import { encryptionConfigurationSchema, type EncryptionConfiguration } from "./encryption-configuration.js";

export type S3DestinationDescription = {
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
  bufferingHints: BufferingHints;
  /** The compression format. If no value is specified, the default is UNCOMPRESSED. */
  compressionFormat: CompressionFormatVariantZivqhv;
  encryptionConfiguration: EncryptionConfiguration;
  cloudWatchLoggingOptions?: CloudWatchLoggingOptions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const s3DestinationDescriptionSchema: Schema<S3DestinationDescription> =
  s.object<S3DestinationDescription>(
    {
      roleArn: s.string(),
      bucketArn: s.string(),
      prefix: s.optional(s.string()),
      errorOutputPrefix: s.optional(s.string()),
      bufferingHints: bufferingHintsSchema,
      compressionFormat: compressionFormatVariantZivqhvSchema,
      encryptionConfiguration: encryptionConfigurationSchema,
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

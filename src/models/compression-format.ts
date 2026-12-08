import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compression format. If no value is specified, the default is UNCOMPRESSED. The compression
 * formats SNAPPY or ZIP cannot be specified for Amazon Redshift destinations because they are not
 * supported by the Amazon Redshift COPY operation that reads from the S3 bucket.
 */
export const CompressionFormat = {
  Uncompressed: "UNCOMPRESSED",
  Gzip: "GZIP",
  Zip: "ZIP",
  Snappy: "Snappy",
  HadoopSnappy: "HADOOP_SNAPPY",
} as const;
export type CompressionFormat = (typeof CompressionFormat)[keyof typeof CompressionFormat] | (string & {});

export const compressionFormatSchema: EnumSchema<CompressionFormat> =
  s.enumOf<CompressionFormat>(CompressionFormat);

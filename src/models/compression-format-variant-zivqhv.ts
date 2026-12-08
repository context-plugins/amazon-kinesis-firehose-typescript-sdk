import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compression format. If no value is specified, the default is UNCOMPRESSED. */
export const CompressionFormatVariantZivqhv = {
  Uncompressed: "UNCOMPRESSED",
  Gzip: "GZIP",
  Zip: "ZIP",
  Snappy: "Snappy",
  HadoopSnappy: "HADOOP_SNAPPY",
} as const;
export type CompressionFormatVariantZivqhv =
  | (typeof CompressionFormatVariantZivqhv)[keyof typeof CompressionFormatVariantZivqhv]
  | (string & {});

export const compressionFormatVariantZivqhvSchema: EnumSchema<CompressionFormatVariantZivqhv> =
  s.enumOf<CompressionFormatVariantZivqhv>(CompressionFormatVariantZivqhv);

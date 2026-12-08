import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compressionSchema, type Compression } from "./compression.js";
import { writerVersionSchema, type WriterVersion } from "./writer-version.js";

export type ParquetSerDe = {
  /**
   * The Hadoop Distributed File System (HDFS) block size. This is useful if you intend to copy the
   * data from Amazon S3 to HDFS before querying. The default is 256 MiB and the minimum is 64 MiB.
   * Firehose uses this value for padding calculations.
   */
  blockSizeBytes?: number;
  /**
   * The Parquet page size. Column chunks are divided into pages. A page is conceptually an
   * indivisible unit (in terms of compression and encoding). The minimum value is 64 KiB and the
   * default is 1 MiB.
   */
  pageSizeBytes?: number;
  /**
   * The compression code to use over data blocks. The possible values are UNCOMPRESSED, SNAPPY, and
   * GZIP, with the default being SNAPPY. Use SNAPPY for higher decompression speed. Use GZIP if the
   * compression ratio is more important than speed.
   */
  compression?: Compression;
  /** Indicates whether to enable dictionary compression. */
  enableDictionaryCompression?: boolean;
  /**
   * The maximum amount of padding to apply. This is useful if you intend to copy the data from
   * Amazon S3 to HDFS before querying. The default is 0.
   */
  maxPaddingBytes?: number;
  /**
   * Indicates the version of row format to output. The possible values are V1 and V2. The default
   * is V1.
   */
  writerVersion?: WriterVersion;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parquetSerDeSchema: Schema<ParquetSerDe> = s.object<ParquetSerDe>(
  {
    blockSizeBytes: s.optional(s.int()),
    pageSizeBytes: s.optional(s.int()),
    compression: s.optional(s.lazy(() => compressionSchema)),
    enableDictionaryCompression: s.optional(s.boolean()),
    maxPaddingBytes: s.optional(s.int()),
    writerVersion: s.optional(s.lazy(() => writerVersionSchema)),
    _keysMap: {
      blockSizeBytes: "BlockSizeBytes",
      pageSizeBytes: "PageSizeBytes",
      compression: "Compression",
      enableDictionaryCompression: "EnableDictionaryCompression",
      maxPaddingBytes: "MaxPaddingBytes",
      writerVersion: "WriterVersion",
    },
  },
  { additionalProperties: s.json() },
);

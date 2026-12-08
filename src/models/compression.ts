import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The compression code to use over data blocks. The possible values are UNCOMPRESSED, SNAPPY, and
 * GZIP, with the default being SNAPPY. Use SNAPPY for higher decompression speed. Use GZIP if the
 * compression ratio is more important than speed.
 */
export const Compression = {
  Uncompressed: "UNCOMPRESSED",
  Gzip: "GZIP",
  Snappy: "SNAPPY",
} as const;
export type Compression = (typeof Compression)[keyof typeof Compression] | (string & {});

export const compressionSchema: EnumSchema<Compression> = s.enumOf<Compression>(Compression);

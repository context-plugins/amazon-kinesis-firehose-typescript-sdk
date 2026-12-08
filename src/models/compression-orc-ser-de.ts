import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The compression code to use over data blocks. The default is SNAPPY. */
export const CompressionOrcSerDe = {
  None: "NONE",
  Zlib: "ZLIB",
  Snappy: "SNAPPY",
} as const;
export type CompressionOrcSerDe =
  | (typeof CompressionOrcSerDe)[keyof typeof CompressionOrcSerDe]
  | (string & {});

export const compressionOrcSerDeSchema: EnumSchema<CompressionOrcSerDe> =
  s.enumOf<CompressionOrcSerDe>(CompressionOrcSerDe);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the version of row format to output. The possible values are V1 and V2. The default is
 * V1.
 */
export const WriterVersion = {
  V1: "V1",
  V2: "V2",
} as const;
export type WriterVersion = (typeof WriterVersion)[keyof typeof WriterVersion] | (string & {});

export const writerVersionSchema: EnumSchema<WriterVersion> = s.enumOf<WriterVersion>(WriterVersion);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The version of the file to write. The possible values are V0_11 and V0_12. The default is V0_12.
 */
export const FormatVersion = {
  V011: "V0_11",
  V012: "V0_12",
} as const;
export type FormatVersion = (typeof FormatVersion)[keyof typeof FormatVersion] | (string & {});

export const formatVersionSchema: EnumSchema<FormatVersion> = s.enumOf<FormatVersion>(FormatVersion);

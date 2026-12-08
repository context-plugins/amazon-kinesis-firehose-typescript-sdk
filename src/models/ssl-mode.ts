import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The mode to enable or disable SSL when Firehose connects to the database endpoint. Amazon Data
 * Firehose is in preview release and is subject to change.
 */
export const SslMode = {
  Disabled: "Disabled",
  Enabled: "Enabled",
} as const;
export type SslMode = (typeof SslMode)[keyof typeof SslMode] | (string & {});

export const sslModeSchema: EnumSchema<SslMode> = s.enumOf<SslMode>(SslMode);

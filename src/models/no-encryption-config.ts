import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifically override existing encryption information to ensure that no encryption is used. */
export const NoEncryptionConfig = {
  NoEncryption: "NoEncryption",
} as const;
export type NoEncryptionConfig = (typeof NoEncryptionConfig)[keyof typeof NoEncryptionConfig] | (string & {});

export const noEncryptionConfigSchema: EnumSchema<NoEncryptionConfig> =
  s.enumOf<NoEncryptionConfig>(NoEncryptionConfig);

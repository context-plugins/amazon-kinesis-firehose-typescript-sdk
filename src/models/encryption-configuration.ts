import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kmsEncryptionConfigSchema, type KmsEncryptionConfig } from "./kms-encryption-config.js";
import { noEncryptionConfigSchema, type NoEncryptionConfig } from "./no-encryption-config.js";

export type EncryptionConfiguration = {
  /** Specifically override existing encryption information to ensure that no encryption is used. */
  noEncryptionConfig?: NoEncryptionConfig;
  kmsEncryptionConfig?: KmsEncryptionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const encryptionConfigurationSchema: Schema<EncryptionConfiguration> =
  s.object<EncryptionConfiguration>(
    {
      noEncryptionConfig: s.optional(s.lazy(() => noEncryptionConfigSchema)),
      kmsEncryptionConfig: s.optional(s.lazy(() => kmsEncryptionConfigSchema)),
      _keysMap: {
        noEncryptionConfig: "NoEncryptionConfig",
        kmsEncryptionConfig: "KMSEncryptionConfig",
      },
    },
    { additionalProperties: s.json() },
  );

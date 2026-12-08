import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsEncryptionConfig = {
  /**
   * The Amazon Resource Name (ARN) of the encryption key. Must belong to the same Amazon Web
   * Services Region as the destination Amazon S3 bucket. For more information, see Amazon Resource
   * Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  awskmsKeyArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsEncryptionConfigSchema: Schema<KmsEncryptionConfig> = s.object<KmsEncryptionConfig>(
  {
    awskmsKeyArn: s.string(),
    _keysMap: {
      awskmsKeyArn: "AWSKMSKeyARN",
    },
  },
  { additionalProperties: s.json() },
);

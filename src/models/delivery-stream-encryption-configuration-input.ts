import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keyTypeSchema, type KeyType } from "./key-type.js";

export type DeliveryStreamEncryptionConfigurationInput = {
  /**
   * If you set KeyType to CUSTOMER_MANAGED_CMK, you must specify the Amazon Resource Name (ARN) of
   * the CMK. If you set KeyType to Amazon Web Services_OWNED_CMK, Firehose uses a service-account
   * CMK.
   */
  keyArn?: string;
  /**
   * Indicates the type of customer master key (CMK) to use for encryption. The default setting is
   * Amazon Web Services_OWNED_CMK. For more information about CMKs, see Customer Master Keys
   * (CMKs). When you invoke CreateDeliveryStream or StartDeliveryStreamEncryption with KeyType set
   * to CUSTOMER_MANAGED_CMK, Firehose invokes the Amazon KMS operation CreateGrant to create a
   * grant that allows the Firehose service to use the customer managed CMK to perform encryption
   * and decryption. Firehose manages that grant. When you invoke StartDeliveryStreamEncryption to
   * change the CMK for a Firehose stream that is
   */
  keyType: KeyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryStreamEncryptionConfigurationInputSchema: Schema<DeliveryStreamEncryptionConfigurationInput> =
  s.object<DeliveryStreamEncryptionConfigurationInput>(
    {
      keyArn: s.optional(s.string()),
      keyType: keyTypeSchema,
      _keysMap: {
        keyArn: "KeyARN",
        keyType: "KeyType",
      },
    },
    { additionalProperties: s.json() },
  );

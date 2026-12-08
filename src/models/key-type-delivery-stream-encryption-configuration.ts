import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of customer master key (CMK) that is used for encryption. The default setting
 * is Amazon Web Services_OWNED_CMK. For more information about CMKs, see Customer Master Keys
 * (CMKs).
 */
export const KeyTypeDeliveryStreamEncryptionConfiguration = {
  AwsOwnedCmk: "AWS_OWNED_CMK",
  CustomerManagedCmk: "CUSTOMER_MANAGED_CMK",
} as const;
export type KeyTypeDeliveryStreamEncryptionConfiguration =
  | (typeof KeyTypeDeliveryStreamEncryptionConfiguration)[keyof typeof KeyTypeDeliveryStreamEncryptionConfiguration]
  | (string & {});

export const keyTypeDeliveryStreamEncryptionConfigurationSchema: EnumSchema<KeyTypeDeliveryStreamEncryptionConfiguration> =
  s.enumOf<KeyTypeDeliveryStreamEncryptionConfiguration>(KeyTypeDeliveryStreamEncryptionConfiguration);

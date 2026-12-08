import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the type of customer master key (CMK) to use for encryption. The default setting is
 * Amazon Web Services_OWNED_CMK. For more information about CMKs, see Customer Master Keys (CMKs).
 * When you invoke CreateDeliveryStream or StartDeliveryStreamEncryption with KeyType set to
 * CUSTOMER_MANAGED_CMK, Firehose invokes the Amazon KMS operation CreateGrant to create a grant
 * that allows the Firehose service to use the customer managed CMK to perform encryption and
 * decryption. Firehose manages that grant. When you invoke StartDeliveryStreamEncryption to change
 * the CMK for a Firehose stream that is
 */
export const KeyType = {
  AwsOwnedCmk: "AWS_OWNED_CMK",
  CustomerManagedCmk: "CUSTOMER_MANAGED_CMK",
} as const;
export type KeyType = (typeof KeyType)[keyof typeof KeyType] | (string & {});

export const keyTypeSchema: EnumSchema<KeyType> = s.enumOf<KeyType>(KeyType);

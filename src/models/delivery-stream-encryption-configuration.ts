import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDescriptionSchema, type FailureDescription } from "./failure-description.js";
import {
  keyTypeDeliveryStreamEncryptionConfigurationSchema,
  type KeyTypeDeliveryStreamEncryptionConfiguration,
} from "./key-type-delivery-stream-encryption-configuration.js";
import {
  statusDeliveryStreamEncryptionConfigurationSchema,
  type StatusDeliveryStreamEncryptionConfiguration,
} from "./status-delivery-stream-encryption-configuration.js";

export type DeliveryStreamEncryptionConfiguration = {
  /**
   * If KeyType is CUSTOMER_MANAGED_CMK, this field contains the ARN of the customer managed CMK. If
   * KeyType is Amazon Web Services_OWNED_CMK, DeliveryStreamEncryptionConfiguration doesn't contain
   * a value for KeyARN.
   */
  keyArn?: string;
  /**
   * Indicates the type of customer master key (CMK) that is used for encryption. The default
   * setting is Amazon Web Services_OWNED_CMK. For more information about CMKs, see Customer Master
   * Keys (CMKs).
   */
  keyType?: KeyTypeDeliveryStreamEncryptionConfiguration;
  /**
   * This is the server-side encryption (SSE) status for the Firehose stream. For a full description
   * of the different values of this status, see StartDeliveryStreamEncryption and
   * StopDeliveryStreamEncryption. If this status is ENABLING_FAILED or DISABLING_FAILED, it is the
   * status of the most recent attempt to enable or disable SSE, respectively.
   */
  status?: StatusDeliveryStreamEncryptionConfiguration;
  failureDescription?: FailureDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryStreamEncryptionConfigurationSchema: Schema<DeliveryStreamEncryptionConfiguration> =
  s.object<DeliveryStreamEncryptionConfiguration>(
    {
      keyArn: s.optional(s.string()),
      keyType: s.optional(s.lazy(() => keyTypeDeliveryStreamEncryptionConfigurationSchema)),
      status: s.optional(s.lazy(() => statusDeliveryStreamEncryptionConfigurationSchema)),
      failureDescription: s.optional(s.lazy(() => failureDescriptionSchema)),
      _keysMap: {
        keyArn: "KeyARN",
        keyType: "KeyType",
        status: "Status",
        failureDescription: "FailureDescription",
      },
    },
    { additionalProperties: s.json() },
  );

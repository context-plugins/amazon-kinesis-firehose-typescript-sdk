import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This is the server-side encryption (SSE) status for the Firehose stream. For a full description
 * of the different values of this status, see StartDeliveryStreamEncryption and
 * StopDeliveryStreamEncryption. If this status is ENABLING_FAILED or DISABLING_FAILED, it is the
 * status of the most recent attempt to enable or disable SSE, respectively.
 */
export const StatusDeliveryStreamEncryptionConfiguration = {
  Enabled: "ENABLED",
  Enabling: "ENABLING",
  EnablingFailed: "ENABLING_FAILED",
  Disabled: "DISABLED",
  Disabling: "DISABLING",
  DisablingFailed: "DISABLING_FAILED",
} as const;
export type StatusDeliveryStreamEncryptionConfiguration =
  | (typeof StatusDeliveryStreamEncryptionConfiguration)[keyof typeof StatusDeliveryStreamEncryptionConfiguration]
  | (string & {});

export const statusDeliveryStreamEncryptionConfigurationSchema: EnumSchema<StatusDeliveryStreamEncryptionConfiguration> =
  s.enumOf<StatusDeliveryStreamEncryptionConfiguration>(StatusDeliveryStreamEncryptionConfiguration);

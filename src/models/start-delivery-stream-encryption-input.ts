import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryStreamEncryptionConfigurationInputSchema,
  type DeliveryStreamEncryptionConfigurationInput,
} from "./delivery-stream-encryption-configuration-input.js";

export type StartDeliveryStreamEncryptionInput = {
  /** The name of the Firehose stream for which you want to enable server-side encryption (SSE). */
  deliveryStreamName: string;
  deliveryStreamEncryptionConfigurationInput?: DeliveryStreamEncryptionConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startDeliveryStreamEncryptionInputSchema: Schema<StartDeliveryStreamEncryptionInput> =
  s.object<StartDeliveryStreamEncryptionInput>(
    {
      deliveryStreamName: s.string(),
      deliveryStreamEncryptionConfigurationInput: s.optional(
        s.lazy(() => deliveryStreamEncryptionConfigurationInputSchema),
      ),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        deliveryStreamEncryptionConfigurationInput: "DeliveryStreamEncryptionConfigurationInput",
      },
    },
    { additionalProperties: s.json() },
  );

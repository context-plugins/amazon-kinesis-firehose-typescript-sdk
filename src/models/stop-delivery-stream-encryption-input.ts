import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopDeliveryStreamEncryptionInput = {
  /** The name of the Firehose stream for which you want to disable server-side encryption (SSE). */
  deliveryStreamName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopDeliveryStreamEncryptionInputSchema: Schema<StopDeliveryStreamEncryptionInput> =
  s.object<StopDeliveryStreamEncryptionInput>(
    {
      deliveryStreamName: s.string(),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
      },
    },
    { additionalProperties: s.json() },
  );

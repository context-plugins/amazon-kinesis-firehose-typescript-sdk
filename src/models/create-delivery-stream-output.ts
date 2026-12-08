import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDeliveryStreamOutput = {
  /** The ARN of the Firehose stream. */
  deliveryStreamArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeliveryStreamOutputSchema: Schema<CreateDeliveryStreamOutput> =
  s.object<CreateDeliveryStreamOutput>(
    {
      deliveryStreamArn: s.optional(s.string()),
      _keysMap: {
        deliveryStreamArn: "DeliveryStreamARN",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryStreamDescriptionSchema,
  type DeliveryStreamDescription,
} from "./delivery-stream-description.js";

export type DescribeDeliveryStreamOutput = {
  deliveryStreamDescription: DeliveryStreamDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryStreamOutputSchema: Schema<DescribeDeliveryStreamOutput> =
  s.object<DescribeDeliveryStreamOutput>(
    {
      deliveryStreamDescription: deliveryStreamDescriptionSchema,
      _keysMap: {
        deliveryStreamDescription: "DeliveryStreamDescription",
      },
    },
    { additionalProperties: s.json() },
  );

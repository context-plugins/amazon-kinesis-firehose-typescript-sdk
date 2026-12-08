import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagDeliveryStreamInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /** A list of tag keys. Each corresponding tag is removed from the delivery stream. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagDeliveryStreamInputSchema: Schema<UntagDeliveryStreamInput> =
  s.object<UntagDeliveryStreamInput>(
    {
      deliveryStreamName: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );

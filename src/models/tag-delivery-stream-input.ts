import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagDeliveryStreamInput = {
  /** The name of the Firehose stream to which you want to add the tags. */
  deliveryStreamName: string;
  /** A set of key-value pairs to use to create the tags. */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagDeliveryStreamInputSchema: Schema<TagDeliveryStreamInput> = s.object<TagDeliveryStreamInput>(
  {
    deliveryStreamName: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      deliveryStreamName: "DeliveryStreamName",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);

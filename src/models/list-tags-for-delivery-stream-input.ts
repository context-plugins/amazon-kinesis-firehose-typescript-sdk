import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForDeliveryStreamInput = {
  /** The name of the Firehose stream whose tags you want to list. */
  deliveryStreamName: string;
  /**
   * The key to use as the starting point for the list of tags. If you set this parameter,
   * ListTagsForDeliveryStream gets all tags that occur after ExclusiveStartTagKey.
   */
  exclusiveStartTagKey?: string;
  /**
   * The number of tags to return. If this number is less than the total number of tags associated
   * with the Firehose stream, HasMoreTags is set to true in the response. To list additional tags,
   * set ExclusiveStartTagKey to the last key in the response.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForDeliveryStreamInputSchema: Schema<ListTagsForDeliveryStreamInput> =
  s.object<ListTagsForDeliveryStreamInput>(
    {
      deliveryStreamName: s.string(),
      exclusiveStartTagKey: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        exclusiveStartTagKey: "ExclusiveStartTagKey",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );

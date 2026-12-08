import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForDeliveryStreamOutput = {
  /**
   * A list of tags associated with DeliveryStreamName, starting with the first tag after
   * ExclusiveStartTagKey and up to the specified Limit.
   */
  tags: Tag[];
  /**
   * If this is true in the response, more tags are available. To list the remaining tags, set
   * ExclusiveStartTagKey to the key of the last tag returned and call ListTagsForDeliveryStream
   * again.
   */
  hasMoreTags: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForDeliveryStreamOutputSchema: Schema<ListTagsForDeliveryStreamOutput> =
  s.object<ListTagsForDeliveryStreamOutput>(
    {
      tags: s.array(s.lazy(() => tagSchema)),
      hasMoreTags: s.boolean(),
      _keysMap: {
        tags: "Tags",
        hasMoreTags: "HasMoreTags",
      },
    },
    { additionalProperties: s.json() },
  );

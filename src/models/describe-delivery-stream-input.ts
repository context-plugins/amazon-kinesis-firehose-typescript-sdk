import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDeliveryStreamInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /**
   * The limit on the number of destinations to return. You can have one destination per Firehose
   * stream.
   */
  limit?: number;
  /**
   * The ID of the destination to start returning the destination information. Firehose supports one
   * destination per Firehose stream.
   */
  exclusiveStartDestinationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDeliveryStreamInputSchema: Schema<DescribeDeliveryStreamInput> =
  s.object<DescribeDeliveryStreamInput>(
    {
      deliveryStreamName: s.string(),
      limit: s.optional(s.int()),
      exclusiveStartDestinationId: s.optional(s.string()),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        limit: "Limit",
        exclusiveStartDestinationId: "ExclusiveStartDestinationId",
      },
    },
    { additionalProperties: s.json() },
  );

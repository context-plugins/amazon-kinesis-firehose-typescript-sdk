import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryStreamTypeListDeliveryStreamsInputSchema,
  type DeliveryStreamTypeListDeliveryStreamsInput,
} from "./delivery-stream-type-list-delivery-streams-input.js";

export type ListDeliveryStreamsInput = {
  /** The maximum number of Firehose streams to list. The default value is 10. */
  limit?: number;
  /**
   * The Firehose stream type. This can be one of the following values: DirectPut: Provider
   * applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose stream
   * uses a Kinesis data stream as a source. This parameter is optional. If this parameter is
   * omitted, Firehose streams of all types are returned.
   */
  deliveryStreamType?: DeliveryStreamTypeListDeliveryStreamsInput;
  /**
   * The list of Firehose streams returned by this call to ListDeliveryStreams will start with the
   * Firehose stream whose name comes alphabetically immediately after the name you specify in
   * ExclusiveStartDeliveryStreamName.
   */
  exclusiveStartDeliveryStreamName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeliveryStreamsInputSchema: Schema<ListDeliveryStreamsInput> =
  s.object<ListDeliveryStreamsInput>(
    {
      limit: s.optional(s.int()),
      deliveryStreamType: s.optional(s.lazy(() => deliveryStreamTypeListDeliveryStreamsInputSchema)),
      exclusiveStartDeliveryStreamName: s.optional(s.string()),
      _keysMap: {
        limit: "Limit",
        deliveryStreamType: "DeliveryStreamType",
        exclusiveStartDeliveryStreamName: "ExclusiveStartDeliveryStreamName",
      },
    },
    { additionalProperties: s.json() },
  );

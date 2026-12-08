import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListDeliveryStreamsOutput = {
  /** The names of the Firehose streams. */
  deliveryStreamNames: string[];
  /** Indicates whether there are more Firehose streams available to list. */
  hasMoreDeliveryStreams: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDeliveryStreamsOutputSchema: Schema<ListDeliveryStreamsOutput> =
  s.object<ListDeliveryStreamsOutput>(
    {
      deliveryStreamNames: s.array(s.string()),
      hasMoreDeliveryStreams: s.boolean(),
      _keysMap: {
        deliveryStreamNames: "DeliveryStreamNames",
        hasMoreDeliveryStreams: "HasMoreDeliveryStreams",
      },
    },
    { additionalProperties: s.json() },
  );

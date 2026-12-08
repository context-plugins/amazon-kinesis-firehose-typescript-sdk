import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Firehose stream type. This can be one of the following values: DirectPut: Provider
 * applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose stream uses
 * a Kinesis data stream as a source. This parameter is optional. If this parameter is omitted,
 * Firehose streams of all types are returned.
 */
export const DeliveryStreamTypeListDeliveryStreamsInput = {
  DirectPut: "DirectPut",
  KinesisStreamAsSource: "KinesisStreamAsSource",
  MskAsSource: "MSKAsSource",
  DatabaseAsSource: "DatabaseAsSource",
} as const;
export type DeliveryStreamTypeListDeliveryStreamsInput =
  | (typeof DeliveryStreamTypeListDeliveryStreamsInput)[keyof typeof DeliveryStreamTypeListDeliveryStreamsInput]
  | (string & {});

export const deliveryStreamTypeListDeliveryStreamsInputSchema: EnumSchema<DeliveryStreamTypeListDeliveryStreamsInput> =
  s.enumOf<DeliveryStreamTypeListDeliveryStreamsInput>(DeliveryStreamTypeListDeliveryStreamsInput);

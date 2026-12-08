import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Firehose stream type. This can be one of the following values: DirectPut: Provider
 * applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose stream uses
 * a Kinesis data stream as a source.
 */
export const DeliveryStreamTypeDeliveryStreamDescription = {
  DirectPut: "DirectPut",
  KinesisStreamAsSource: "KinesisStreamAsSource",
  MskAsSource: "MSKAsSource",
  DatabaseAsSource: "DatabaseAsSource",
} as const;
export type DeliveryStreamTypeDeliveryStreamDescription =
  | (typeof DeliveryStreamTypeDeliveryStreamDescription)[keyof typeof DeliveryStreamTypeDeliveryStreamDescription]
  | (string & {});

export const deliveryStreamTypeDeliveryStreamDescriptionSchema: EnumSchema<DeliveryStreamTypeDeliveryStreamDescription> =
  s.enumOf<DeliveryStreamTypeDeliveryStreamDescription>(DeliveryStreamTypeDeliveryStreamDescription);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Firehose stream type. This parameter can be one of the following values: DirectPut: Provider
 * applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose stream uses
 * a Kinesis data stream as a source.
 */
export const DeliveryStreamType = {
  DirectPut: "DirectPut",
  KinesisStreamAsSource: "KinesisStreamAsSource",
  MskAsSource: "MSKAsSource",
  DatabaseAsSource: "DatabaseAsSource",
} as const;
export type DeliveryStreamType = (typeof DeliveryStreamType)[keyof typeof DeliveryStreamType] | (string & {});

export const deliveryStreamTypeSchema: EnumSchema<DeliveryStreamType> =
  s.enumOf<DeliveryStreamType>(DeliveryStreamType);

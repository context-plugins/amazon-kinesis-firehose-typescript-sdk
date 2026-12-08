import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Firehose stream. If the status of a Firehose stream is CREATING_FAILED, this
 * status doesn't change, and you can't invoke CreateDeliveryStream again on it. However, you can
 * invoke the DeleteDeliveryStream operation to delete it.
 */
export const DeliveryStreamStatus = {
  Creating: "CREATING",
  CreatingFailed: "CREATING_FAILED",
  Deleting: "DELETING",
  DeletingFailed: "DELETING_FAILED",
  Active: "ACTIVE",
} as const;
export type DeliveryStreamStatus =
  | (typeof DeliveryStreamStatus)[keyof typeof DeliveryStreamStatus]
  | (string & {});

export const deliveryStreamStatusSchema: EnumSchema<DeliveryStreamStatus> =
  s.enumOf<DeliveryStreamStatus>(DeliveryStreamStatus);

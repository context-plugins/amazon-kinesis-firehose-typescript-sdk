import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDeliveryStream = {
  Firehose20150804DeleteDeliveryStream: "Firehose_20150804.DeleteDeliveryStream",
} as const;
export type XAmzTargetDeleteDeliveryStream =
  | (typeof XAmzTargetDeleteDeliveryStream)[keyof typeof XAmzTargetDeleteDeliveryStream]
  | (string & {});

export const xAmzTargetDeleteDeliveryStreamSchema: EnumSchema<XAmzTargetDeleteDeliveryStream> =
  s.enumOf<XAmzTargetDeleteDeliveryStream>(XAmzTargetDeleteDeliveryStream);

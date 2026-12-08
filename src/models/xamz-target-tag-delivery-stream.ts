import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetTagDeliveryStream = {
  Firehose20150804TagDeliveryStream: "Firehose_20150804.TagDeliveryStream",
} as const;
export type XAmzTargetTagDeliveryStream =
  | (typeof XAmzTargetTagDeliveryStream)[keyof typeof XAmzTargetTagDeliveryStream]
  | (string & {});

export const xAmzTargetTagDeliveryStreamSchema: EnumSchema<XAmzTargetTagDeliveryStream> =
  s.enumOf<XAmzTargetTagDeliveryStream>(XAmzTargetTagDeliveryStream);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDeliveryStream = {
  Firehose20150804DescribeDeliveryStream: "Firehose_20150804.DescribeDeliveryStream",
} as const;
export type XAmzTargetDescribeDeliveryStream =
  | (typeof XAmzTargetDescribeDeliveryStream)[keyof typeof XAmzTargetDescribeDeliveryStream]
  | (string & {});

export const xAmzTargetDescribeDeliveryStreamSchema: EnumSchema<XAmzTargetDescribeDeliveryStream> =
  s.enumOf<XAmzTargetDescribeDeliveryStream>(XAmzTargetDescribeDeliveryStream);

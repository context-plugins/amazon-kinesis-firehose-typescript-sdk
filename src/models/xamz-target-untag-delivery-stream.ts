import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUntagDeliveryStream = {
  Firehose20150804UntagDeliveryStream: "Firehose_20150804.UntagDeliveryStream",
} as const;
export type XAmzTargetUntagDeliveryStream =
  | (typeof XAmzTargetUntagDeliveryStream)[keyof typeof XAmzTargetUntagDeliveryStream]
  | (string & {});

export const xAmzTargetUntagDeliveryStreamSchema: EnumSchema<XAmzTargetUntagDeliveryStream> =
  s.enumOf<XAmzTargetUntagDeliveryStream>(XAmzTargetUntagDeliveryStream);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListDeliveryStreams = {
  Firehose20150804ListDeliveryStreams: "Firehose_20150804.ListDeliveryStreams",
} as const;
export type XAmzTargetListDeliveryStreams =
  | (typeof XAmzTargetListDeliveryStreams)[keyof typeof XAmzTargetListDeliveryStreams]
  | (string & {});

export const xAmzTargetListDeliveryStreamsSchema: EnumSchema<XAmzTargetListDeliveryStreams> =
  s.enumOf<XAmzTargetListDeliveryStreams>(XAmzTargetListDeliveryStreams);

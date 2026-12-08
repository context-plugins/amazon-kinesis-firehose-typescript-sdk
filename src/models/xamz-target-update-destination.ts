import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDestination = {
  Firehose20150804UpdateDestination: "Firehose_20150804.UpdateDestination",
} as const;
export type XAmzTargetUpdateDestination =
  | (typeof XAmzTargetUpdateDestination)[keyof typeof XAmzTargetUpdateDestination]
  | (string & {});

export const xAmzTargetUpdateDestinationSchema: EnumSchema<XAmzTargetUpdateDestination> =
  s.enumOf<XAmzTargetUpdateDestination>(XAmzTargetUpdateDestination);

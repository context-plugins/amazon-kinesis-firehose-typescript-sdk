import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This type can be either "Raw" or "Event." */
export const HecEndpointType = {
  Raw: "Raw",
  Event: "Event",
} as const;
export type HecEndpointType = (typeof HecEndpointType)[keyof typeof HecEndpointType] | (string & {});

export const hecEndpointTypeSchema: EnumSchema<HecEndpointType> = s.enumOf<HecEndpointType>(HecEndpointType);

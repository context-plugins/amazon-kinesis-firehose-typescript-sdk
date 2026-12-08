import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to the
 * IndexName to facilitate the expiration of old data.
 */
export const IndexRotationPeriod = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriod =
  | (typeof IndexRotationPeriod)[keyof typeof IndexRotationPeriod]
  | (string & {});

export const indexRotationPeriodSchema: EnumSchema<IndexRotationPeriod> =
  s.enumOf<IndexRotationPeriod>(IndexRotationPeriod);

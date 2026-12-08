import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon OpenSearch Service index rotation period. Index rotation appends a timestamp to
 * IndexName to facilitate the expiration of old data.
 */
export const IndexRotationPeriodAmazonopensearchserviceDestinationUpdate = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriodAmazonopensearchserviceDestinationUpdate =
  | (typeof IndexRotationPeriodAmazonopensearchserviceDestinationUpdate)[keyof typeof IndexRotationPeriodAmazonopensearchserviceDestinationUpdate]
  | (string & {});

export const indexRotationPeriodAmazonopensearchserviceDestinationUpdateSchema: EnumSchema<IndexRotationPeriodAmazonopensearchserviceDestinationUpdate> =
  s.enumOf<IndexRotationPeriodAmazonopensearchserviceDestinationUpdate>(
    IndexRotationPeriodAmazonopensearchserviceDestinationUpdate,
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon OpenSearch Service index rotation period */
export const IndexRotationPeriodAmazonopensearchserviceDestinationDescription = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriodAmazonopensearchserviceDestinationDescription =
  | (typeof IndexRotationPeriodAmazonopensearchserviceDestinationDescription)[keyof typeof IndexRotationPeriodAmazonopensearchserviceDestinationDescription]
  | (string & {});

export const indexRotationPeriodAmazonopensearchserviceDestinationDescriptionSchema: EnumSchema<IndexRotationPeriodAmazonopensearchserviceDestinationDescription> =
  s.enumOf<IndexRotationPeriodAmazonopensearchserviceDestinationDescription>(
    IndexRotationPeriodAmazonopensearchserviceDestinationDescription,
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Elasticsearch index rotation period */
export const IndexRotationPeriodElasticsearchDestinationDescription = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriodElasticsearchDestinationDescription =
  | (typeof IndexRotationPeriodElasticsearchDestinationDescription)[keyof typeof IndexRotationPeriodElasticsearchDestinationDescription]
  | (string & {});

export const indexRotationPeriodElasticsearchDestinationDescriptionSchema: EnumSchema<IndexRotationPeriodElasticsearchDestinationDescription> =
  s.enumOf<IndexRotationPeriodElasticsearchDestinationDescription>(
    IndexRotationPeriodElasticsearchDestinationDescription,
  );

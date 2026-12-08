import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Elasticsearch index rotation period. Index rotation appends a timestamp to the IndexName to
 * facilitate the expiration of old data. For more information, see Index Rotation for the Amazon
 * OpenSearch Service Destination. The default value is OneDay.
 */
export const IndexRotationPeriodElasticsearchDestinationConfiguration = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriodElasticsearchDestinationConfiguration =
  | (typeof IndexRotationPeriodElasticsearchDestinationConfiguration)[keyof typeof IndexRotationPeriodElasticsearchDestinationConfiguration]
  | (string & {});

export const indexRotationPeriodElasticsearchDestinationConfigurationSchema: EnumSchema<IndexRotationPeriodElasticsearchDestinationConfiguration> =
  s.enumOf<IndexRotationPeriodElasticsearchDestinationConfiguration>(
    IndexRotationPeriodElasticsearchDestinationConfiguration,
  );

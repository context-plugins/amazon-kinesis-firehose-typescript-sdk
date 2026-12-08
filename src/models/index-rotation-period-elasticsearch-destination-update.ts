import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Elasticsearch index rotation period. Index rotation appends a timestamp to IndexName to
 * facilitate the expiration of old data. For more information, see Index Rotation for the Amazon
 * OpenSearch Service Destination. Default value is OneDay.
 */
export const IndexRotationPeriodElasticsearchDestinationUpdate = {
  NoRotation: "NoRotation",
  OneHour: "OneHour",
  OneDay: "OneDay",
  OneWeek: "OneWeek",
  OneMonth: "OneMonth",
} as const;
export type IndexRotationPeriodElasticsearchDestinationUpdate =
  | (typeof IndexRotationPeriodElasticsearchDestinationUpdate)[keyof typeof IndexRotationPeriodElasticsearchDestinationUpdate]
  | (string & {});

export const indexRotationPeriodElasticsearchDestinationUpdateSchema: EnumSchema<IndexRotationPeriodElasticsearchDestinationUpdate> =
  s.enumOf<IndexRotationPeriodElasticsearchDestinationUpdate>(
    IndexRotationPeriodElasticsearchDestinationUpdate,
  );

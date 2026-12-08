import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * JSON keys mapped to table column names or choose to split the JSON payload where content is
 * mapped to a record content column and source metadata is mapped to a record metadata column.
 */
export const DataLoadingOptionSnowflakeDestinationUpdate = {
  JsonMapping: "JSON_MAPPING",
  VariantContentMapping: "VARIANT_CONTENT_MAPPING",
  VariantContentAndMetadataMapping: "VARIANT_CONTENT_AND_METADATA_MAPPING",
} as const;
export type DataLoadingOptionSnowflakeDestinationUpdate =
  | (typeof DataLoadingOptionSnowflakeDestinationUpdate)[keyof typeof DataLoadingOptionSnowflakeDestinationUpdate]
  | (string & {});

export const dataLoadingOptionSnowflakeDestinationUpdateSchema: EnumSchema<DataLoadingOptionSnowflakeDestinationUpdate> =
  s.enumOf<DataLoadingOptionSnowflakeDestinationUpdate>(DataLoadingOptionSnowflakeDestinationUpdate);

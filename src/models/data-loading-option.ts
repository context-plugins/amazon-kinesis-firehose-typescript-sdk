import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose to load JSON keys mapped to table column names or choose to split the JSON payload where
 * content is mapped to a record content column and source metadata is mapped to a record metadata
 * column.
 */
export const DataLoadingOption = {
  JsonMapping: "JSON_MAPPING",
  VariantContentMapping: "VARIANT_CONTENT_MAPPING",
  VariantContentAndMetadataMapping: "VARIANT_CONTENT_AND_METADATA_MAPPING",
} as const;
export type DataLoadingOption = (typeof DataLoadingOption)[keyof typeof DataLoadingOption] | (string & {});

export const dataLoadingOptionSchema: EnumSchema<DataLoadingOption> =
  s.enumOf<DataLoadingOption>(DataLoadingOption);

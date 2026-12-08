import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CatalogConfiguration = {
  /**
   * Specifies the Glue catalog ARN identifier of the destination Apache Iceberg Tables. You must
   * specify the ARN in the format arn:aws:glue:region:account-id:catalog.
   */
  catalogArn?: string;
  /**
   * The warehouse location for Apache Iceberg tables. You must configure this when schema evolution
   * and table creation is enabled. Amazon Data Firehose is in preview release and is subject to
   * change.
   */
  warehouseLocation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const catalogConfigurationSchema: Schema<CatalogConfiguration> = s.object<CatalogConfiguration>(
  {
    catalogArn: s.optional(s.string()),
    warehouseLocation: s.optional(s.string()),
    _keysMap: {
      catalogArn: "CatalogARN",
      warehouseLocation: "WarehouseLocation",
    },
  },
  { additionalProperties: s.json() },
);

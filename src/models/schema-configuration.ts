import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SchemaConfiguration = {
  /**
   * The role that Firehose can use to access Amazon Web Services Glue. This role must be in the
   * same account you use for Firehose. Cross-account roles aren't allowed. If the
   * SchemaConfiguration request parameter is used as part of invoking the CreateDeliveryStream API,
   * then the RoleARN property is required and its value must be specified.
   */
  roleArn?: string;
  /**
   * The ID of the Amazon Web Services Glue Data Catalog. If you don't supply this, the Amazon Web
   * Services account ID is used by default.
   */
  catalogId?: string;
  /**
   * Specifies the name of the Amazon Web Services Glue database that contains the schema for the
   * output data. If the SchemaConfiguration request parameter is used as part of invoking the
   * CreateDeliveryStream API, then the DatabaseName property is required and its value must be
   * specified.
   */
  databaseName?: string;
  /**
   * Specifies the Amazon Web Services Glue table that contains the column information that
   * constitutes your data schema. If the SchemaConfiguration request parameter is used as part of
   * invoking the CreateDeliveryStream API, then the TableName property is required and its value
   * must be specified.
   */
  tableName?: string;
  /** If you don't specify an Amazon Web Services Region, the default is the current Region. */
  region?: string;
  /**
   * Specifies the table version for the output data schema. If you don't specify this version ID,
   * or if you set it to LATEST, Firehose uses the most recent version. This means that any updates
   * to the table are automatically picked up.
   */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaConfigurationSchema: Schema<SchemaConfiguration> = s.object<SchemaConfiguration>(
  {
    roleArn: s.optional(s.string()),
    catalogId: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    tableName: s.optional(s.string()),
    region: s.optional(s.string()),
    versionId: s.optional(s.string()),
    _keysMap: {
      roleArn: "RoleARN",
      catalogId: "CatalogId",
      databaseName: "DatabaseName",
      tableName: "TableName",
      region: "Region",
      versionId: "VersionId",
    },
  },
  { additionalProperties: s.json() },
);

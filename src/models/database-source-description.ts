import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { databaseColumnListSchema, type DatabaseColumnList } from "./database-column-list.js";
import { databaseListSchema, type DatabaseList } from "./database-list.js";
import { databaseSnapshotInfoSchema, type DatabaseSnapshotInfo } from "./database-snapshot-info.js";
import {
  databaseSourceAuthenticationConfigurationSchema,
  type DatabaseSourceAuthenticationConfiguration,
} from "./database-source-authentication-configuration.js";
import {
  databaseSourceVpcConfigurationSchema,
  type DatabaseSourceVpcConfiguration,
} from "./database-source-vpc-configuration.js";
import { databaseTableListSchema, type DatabaseTableList } from "./database-table-list.js";
import { sslModeSchema, type SslMode } from "./ssl-mode.js";
import { typeMySqlSchema, type TypeMySql } from "./type-my-sql.js";

export type DatabaseSourceDescription = {
  /**
   * The type of database engine. This can be one of the following values. MySQL PostgreSQL Amazon
   * Data Firehose is in preview release and is subject to change.
   */
  type?: TypeMySql;
  /**
   * The endpoint of the database server. Amazon Data Firehose is in preview release and is subject
   * to change.
   */
  endpoint?: string;
  /**
   * The port of the database. This can be one of the following values. 3306 for MySQL database type
   * 5432 for PostgreSQL database type Amazon Data Firehose is in preview release and is subject to
   * change.
   */
  port?: number;
  /**
   * The mode to enable or disable SSL when Firehose connects to the database endpoint. Amazon Data
   * Firehose is in preview release and is subject to change.
   */
  sslMode?: SslMode;
  databases?: DatabaseList;
  tables?: DatabaseTableList;
  columns?: DatabaseColumnList;
  /**
   * The optional list of table and column names used as unique key columns when taking snapshot if
   * the tables don’t have primary keys configured. Amazon Data Firehose is in preview release and
   * is subject to change.
   */
  surrogateKeys?: string[];
  /**
   * The fully qualified name of the table in source database endpoint that Firehose uses to track
   * snapshot progress. Amazon Data Firehose is in preview release and is subject to change.
   */
  snapshotWatermarkTable?: string;
  /**
   * The structure that describes the snapshot information of a table in source database endpoint
   * that Firehose reads. Amazon Data Firehose is in preview release and is subject to change.
   */
  snapshotInfo?: DatabaseSnapshotInfo[];
  databaseSourceAuthenticationConfiguration?: DatabaseSourceAuthenticationConfiguration;
  databaseSourceVpcConfiguration?: DatabaseSourceVpcConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseSourceDescriptionSchema: Schema<DatabaseSourceDescription> =
  s.object<DatabaseSourceDescription>(
    {
      type: s.optional(s.lazy(() => typeMySqlSchema)),
      endpoint: s.optional(s.string()),
      port: s.optional(s.int()),
      sslMode: s.optional(s.lazy(() => sslModeSchema)),
      databases: s.optional(s.lazy(() => databaseListSchema)),
      tables: s.optional(s.lazy(() => databaseTableListSchema)),
      columns: s.optional(s.lazy(() => databaseColumnListSchema)),
      surrogateKeys: s.optional(s.array(s.string())),
      snapshotWatermarkTable: s.optional(s.string()),
      snapshotInfo: s.optional(s.array(s.lazy(() => databaseSnapshotInfoSchema))),
      databaseSourceAuthenticationConfiguration: s.optional(
        s.lazy(() => databaseSourceAuthenticationConfigurationSchema),
      ),
      databaseSourceVpcConfiguration: s.optional(s.lazy(() => databaseSourceVpcConfigurationSchema)),
      _keysMap: {
        type: "Type",
        endpoint: "Endpoint",
        port: "Port",
        sslMode: "SSLMode",
        databases: "Databases",
        tables: "Tables",
        columns: "Columns",
        surrogateKeys: "SurrogateKeys",
        snapshotWatermarkTable: "SnapshotWatermarkTable",
        snapshotInfo: "SnapshotInfo",
        databaseSourceAuthenticationConfiguration: "DatabaseSourceAuthenticationConfiguration",
        databaseSourceVpcConfiguration: "DatabaseSourceVPCConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

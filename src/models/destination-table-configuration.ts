import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partitionSpecSchema, type PartitionSpec } from "./partition-spec.js";

export type DestinationTableConfiguration = {
  /** Specifies the name of the Apache Iceberg Table. */
  destinationTableName: string;
  /** The name of the Apache Iceberg database. */
  destinationDatabaseName: string;
  /**
   * A list of unique keys for a given Apache Iceberg table. Firehose will use these for running
   * Create, Update, or Delete operations on the given Iceberg table.
   */
  uniqueKeys?: string[];
  partitionSpec?: PartitionSpec;
  /**
   * The table specific S3 error output prefix. All the errors that occurred while delivering to
   * this table will be prefixed with this value in S3 destination.
   */
  s3ErrorOutputPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationTableConfigurationSchema: Schema<DestinationTableConfiguration> =
  s.object<DestinationTableConfiguration>(
    {
      destinationTableName: s.string(),
      destinationDatabaseName: s.string(),
      uniqueKeys: s.optional(s.array(s.string())),
      partitionSpec: s.optional(s.lazy(() => partitionSpecSchema)),
      s3ErrorOutputPrefix: s.optional(s.string()),
      _keysMap: {
        destinationTableName: "DestinationTableName",
        destinationDatabaseName: "DestinationDatabaseName",
        uniqueKeys: "UniqueKeys",
        partitionSpec: "PartitionSpec",
        s3ErrorOutputPrefix: "S3ErrorOutputPrefix",
      },
    },
    { additionalProperties: s.json() },
  );

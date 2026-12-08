import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatabaseList = {
  /**
   * The list of database patterns in source database endpoint to be included for Firehose to read
   * from. Amazon Data Firehose is in preview release and is subject to change.
   */
  include?: string[];
  /**
   * The list of database patterns in source database endpoint to be excluded for Firehose to read
   * from. Amazon Data Firehose is in preview release and is subject to change.
   */
  exclude?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseListSchema: Schema<DatabaseList> = s.object<DatabaseList>(
  {
    include: s.optional(s.array(s.string())),
    exclude: s.optional(s.array(s.string())),
    _keysMap: {
      include: "Include",
      exclude: "Exclude",
    },
  },
  { additionalProperties: s.json() },
);

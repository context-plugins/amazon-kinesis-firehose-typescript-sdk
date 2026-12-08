import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CopyCommand = {
  /** The name of the target table. The table must already exist in the database. */
  dataTableName: string;
  /** A comma-separated list of column names. */
  dataTableColumns?: string;
  /**
   * Optional parameters to use with the Amazon Redshift COPY command. For more information, see the
   * "Optional Parameters" section of Amazon Redshift COPY command. Some possible examples that
   * would apply to Firehose are as follows: delimiter '\t' lzop; - fields are delimited with "\t"
   * (TAB character) and compressed using lzop. delimiter '|' - fields are delimited with "|" (this
   * is the default delimiter). delimiter '|' escape - the delimiter should be escaped. fixedwidth
   * 'venueid:3,venuename:25,venuecity:12,venuestate:2,venueseats:6' - fields are fixed width in the
   * source, with each width specified
   */
  copyOptions?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const copyCommandSchema: Schema<CopyCommand> = s.object<CopyCommand>(
  {
    dataTableName: s.string(),
    dataTableColumns: s.optional(s.string()),
    copyOptions: s.optional(s.string()),
    _keysMap: {
      dataTableName: "DataTableName",
      dataTableColumns: "DataTableColumns",
      copyOptions: "CopyOptions",
    },
  },
  { additionalProperties: s.json() },
);

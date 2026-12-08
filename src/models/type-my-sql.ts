import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of database engine. This can be one of the following values. MySQL PostgreSQL Amazon
 * Data Firehose is in preview release and is subject to change.
 */
export const TypeMySql = {
  MySql: "MySQL",
  PostgreSql: "PostgreSQL",
} as const;
export type TypeMySql = (typeof TypeMySql)[keyof typeof TypeMySql] | (string & {});

export const typeMySqlSchema: EnumSchema<TypeMySql> = s.enumOf<TypeMySql>(TypeMySql);

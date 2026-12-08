import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orcSerDeSchema, type OrcSerDe } from "./orc-ser-de.js";
import { parquetSerDeSchema, type ParquetSerDe } from "./parquet-ser-de.js";

export type Serializer = {
  parquetSerDe?: ParquetSerDe;
  orcSerDe?: OrcSerDe;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serializerSchema: Schema<Serializer> = s.object<Serializer>(
  {
    parquetSerDe: s.optional(s.lazy(() => parquetSerDeSchema)),
    orcSerDe: s.optional(s.lazy(() => orcSerDeSchema)),
    _keysMap: {
      parquetSerDe: "ParquetSerDe",
      orcSerDe: "OrcSerDe",
    },
  },
  { additionalProperties: s.json() },
);

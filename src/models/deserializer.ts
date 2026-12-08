import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hiveJsonSerDeSchema, type HiveJsonSerDe } from "./hive-json-ser-de.js";
import { openXJsonSerDeSchema, type OpenXJsonSerDe } from "./open-xjson-ser-de.js";

export type Deserializer = {
  openXJsonSerDe?: OpenXJsonSerDe;
  hiveJsonSerDe?: HiveJsonSerDe;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deserializerSchema: Schema<Deserializer> = s.object<Deserializer>(
  {
    openXJsonSerDe: s.optional(s.lazy(() => openXJsonSerDeSchema)),
    hiveJsonSerDe: s.optional(s.lazy(() => hiveJsonSerDeSchema)),
    _keysMap: {
      openXJsonSerDe: "OpenXJsonSerDe",
      hiveJsonSerDe: "HiveJsonSerDe",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  databaseSourceDescriptionSchema,
  type DatabaseSourceDescription,
} from "./database-source-description.js";
import {
  directPutSourceDescriptionSchema,
  type DirectPutSourceDescription,
} from "./direct-put-source-description.js";
import {
  kinesisStreamSourceDescriptionSchema,
  type KinesisStreamSourceDescription,
} from "./kinesis-stream-source-description.js";
import { mskSourceDescriptionSchema, type MskSourceDescription } from "./msk-source-description.js";

export type SourceDescription = {
  directPutSourceDescription?: DirectPutSourceDescription;
  kinesisStreamSourceDescription?: KinesisStreamSourceDescription;
  mskSourceDescription?: MskSourceDescription;
  databaseSourceDescription?: DatabaseSourceDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDescriptionSchema: Schema<SourceDescription> = s.object<SourceDescription>(
  {
    directPutSourceDescription: s.optional(s.lazy(() => directPutSourceDescriptionSchema)),
    kinesisStreamSourceDescription: s.optional(s.lazy(() => kinesisStreamSourceDescriptionSchema)),
    mskSourceDescription: s.optional(s.lazy(() => mskSourceDescriptionSchema)),
    databaseSourceDescription: s.optional(s.lazy(() => databaseSourceDescriptionSchema)),
    _keysMap: {
      directPutSourceDescription: "DirectPutSourceDescription",
      kinesisStreamSourceDescription: "KinesisStreamSourceDescription",
      mskSourceDescription: "MSKSourceDescription",
      databaseSourceDescription: "DatabaseSourceDescription",
    },
  },
  { additionalProperties: s.json() },
);

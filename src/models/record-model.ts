import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecordModel = {
  /**
   * The data blob, which is base64-encoded when the blob is serialized. The maximum size of the
   * data blob, before base64-encoding, is 1,000 KiB.
   */
  data: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordModelSchema: Schema<RecordModel> = s.object<RecordModel>(
  {
    data: s.string(),
    _keysMap: {
      data: "Data",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRecordBatchResponseEntry = {
  /** The ID of the record. */
  recordId?: string;
  /** The error code for an individual record result. */
  errorCode?: string;
  /** The error message for an individual record result. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecordBatchResponseEntrySchema: Schema<PutRecordBatchResponseEntry> =
  s.object<PutRecordBatchResponseEntry>(
    {
      recordId: s.optional(s.string()),
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      _keysMap: {
        recordId: "RecordId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );

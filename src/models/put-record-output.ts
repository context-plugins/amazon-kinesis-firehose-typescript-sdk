import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutRecordOutput = {
  /** The ID of the record. */
  recordId: string;
  /** Indicates whether server-side encryption (SSE) was enabled during this operation. */
  encrypted?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecordOutputSchema: Schema<PutRecordOutput> = s.object<PutRecordOutput>(
  {
    recordId: s.string(),
    encrypted: s.optional(s.boolean()),
    _keysMap: {
      recordId: "RecordId",
      encrypted: "Encrypted",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  putRecordBatchResponseEntrySchema,
  type PutRecordBatchResponseEntry,
} from "./put-record-batch-response-entry.js";

export type PutRecordBatchOutput = {
  /**
   * The number of records that might have failed processing. This number might be greater than 0
   * even if the PutRecordBatch call succeeds. Check FailedPutCount to determine whether there are
   * records that you need to resend.
   */
  failedPutCount: number;
  /** Indicates whether server-side encryption (SSE) was enabled during this operation. */
  encrypted?: boolean;
  /**
   * The results array. For each record, the index of the response element is the same as the index
   * used in the request array.
   */
  requestResponses: PutRecordBatchResponseEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecordBatchOutputSchema: Schema<PutRecordBatchOutput> = s.object<PutRecordBatchOutput>(
  {
    failedPutCount: s.int(),
    encrypted: s.optional(s.boolean()),
    requestResponses: s.array(s.lazy(() => putRecordBatchResponseEntrySchema)),
    _keysMap: {
      failedPutCount: "FailedPutCount",
      encrypted: "Encrypted",
      requestResponses: "RequestResponses",
    },
  },
  { additionalProperties: s.json() },
);

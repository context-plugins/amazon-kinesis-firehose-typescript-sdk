import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRecordBatch = {
  Firehose20150804PutRecordBatch: "Firehose_20150804.PutRecordBatch",
} as const;
export type XAmzTargetPutRecordBatch =
  | (typeof XAmzTargetPutRecordBatch)[keyof typeof XAmzTargetPutRecordBatch]
  | (string & {});

export const xAmzTargetPutRecordBatchSchema: EnumSchema<XAmzTargetPutRecordBatch> =
  s.enumOf<XAmzTargetPutRecordBatch>(XAmzTargetPutRecordBatch);

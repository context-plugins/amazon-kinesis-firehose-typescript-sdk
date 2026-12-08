import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRecord = {
  Firehose20150804PutRecord: "Firehose_20150804.PutRecord",
} as const;
export type XAmzTargetPutRecord =
  | (typeof XAmzTargetPutRecord)[keyof typeof XAmzTargetPutRecord]
  | (string & {});

export const xAmzTargetPutRecordSchema: EnumSchema<XAmzTargetPutRecord> =
  s.enumOf<XAmzTargetPutRecord>(XAmzTargetPutRecord);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDeliveryStreamEncryption = {
  Firehose20150804StartDeliveryStreamEncryption: "Firehose_20150804.StartDeliveryStreamEncryption",
} as const;
export type XAmzTargetStartDeliveryStreamEncryption =
  | (typeof XAmzTargetStartDeliveryStreamEncryption)[keyof typeof XAmzTargetStartDeliveryStreamEncryption]
  | (string & {});

export const xAmzTargetStartDeliveryStreamEncryptionSchema: EnumSchema<XAmzTargetStartDeliveryStreamEncryption> =
  s.enumOf<XAmzTargetStartDeliveryStreamEncryption>(XAmzTargetStartDeliveryStreamEncryption);

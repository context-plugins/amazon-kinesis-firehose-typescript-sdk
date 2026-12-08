import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopDeliveryStreamEncryption = {
  Firehose20150804StopDeliveryStreamEncryption: "Firehose_20150804.StopDeliveryStreamEncryption",
} as const;
export type XAmzTargetStopDeliveryStreamEncryption =
  | (typeof XAmzTargetStopDeliveryStreamEncryption)[keyof typeof XAmzTargetStopDeliveryStreamEncryption]
  | (string & {});

export const xAmzTargetStopDeliveryStreamEncryptionSchema: EnumSchema<XAmzTargetStopDeliveryStreamEncryption> =
  s.enumOf<XAmzTargetStopDeliveryStreamEncryption>(XAmzTargetStopDeliveryStreamEncryption);

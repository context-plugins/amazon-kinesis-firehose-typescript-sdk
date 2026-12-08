import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAmazonKinesisFirehoseOperationsApi = {
  Firehose20150804ListTagsForDeliveryStream: "Firehose_20150804.ListTagsForDeliveryStream",
} as const;
export type XAmzTargetAmazonKinesisFirehoseOperationsApi =
  | (typeof XAmzTargetAmazonKinesisFirehoseOperationsApi)[keyof typeof XAmzTargetAmazonKinesisFirehoseOperationsApi]
  | (string & {});

export const xAmzTargetAmazonKinesisFirehoseOperationsApiSchema: EnumSchema<XAmzTargetAmazonKinesisFirehoseOperationsApi> =
  s.enumOf<XAmzTargetAmazonKinesisFirehoseOperationsApi>(XAmzTargetAmazonKinesisFirehoseOperationsApi);

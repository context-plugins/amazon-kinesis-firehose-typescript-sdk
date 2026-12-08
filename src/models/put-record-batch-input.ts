import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type PutRecordBatchInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /** One or more records. */
  records: RecordModel[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecordBatchInputSchema: Schema<PutRecordBatchInput> = s.object<PutRecordBatchInput>(
  {
    deliveryStreamName: s.string(),
    records: s.array(s.lazy(() => recordModelSchema)),
    _keysMap: {
      deliveryStreamName: "DeliveryStreamName",
      records: "Records",
    },
  },
  { additionalProperties: s.json() },
);

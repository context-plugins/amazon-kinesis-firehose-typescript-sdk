import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordModelSchema, type RecordModel } from "./record-model.js";

export type PutRecordInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  record: RecordModel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putRecordInputSchema: Schema<PutRecordInput> = s.object<PutRecordInput>(
  {
    deliveryStreamName: s.string(),
    record: recordModelSchema,
    _keysMap: {
      deliveryStreamName: "DeliveryStreamName",
      record: "Record",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisStreamSourceDescription = {
  /**
   * The Amazon Resource Name (ARN) of the source Kinesis data stream. For more information, see
   * Amazon Kinesis Data Streams ARN Format.
   */
  kinesisStreamArn?: string;
  /**
   * The ARN of the role used by the source Kinesis data stream. For more information, see Amazon
   * Web Services Identity and Access Management (IAM) ARN Format.
   */
  roleArn?: string;
  /**
   * Firehose starts retrieving records from the Kinesis data stream starting with this timestamp.
   */
  deliveryStartTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisStreamSourceDescriptionSchema: Schema<KinesisStreamSourceDescription> =
  s.object<KinesisStreamSourceDescription>(
    {
      kinesisStreamArn: s.optional(s.string()),
      roleArn: s.optional(s.string()),
      deliveryStartTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        kinesisStreamArn: "KinesisStreamARN",
        roleArn: "RoleARN",
        deliveryStartTimestamp: "DeliveryStartTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );

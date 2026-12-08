import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KinesisStreamSourceConfiguration = {
  /**
   * The ARN of the source Kinesis data stream. For more information, see Amazon Kinesis Data
   * Streams ARN Format.
   */
  kinesisStreamArn: string;
  /**
   * The ARN of the role that provides access to the source Kinesis data stream. For more
   * information, see Amazon Web Services Identity and Access Management (IAM) ARN Format.
   */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisStreamSourceConfigurationSchema: Schema<KinesisStreamSourceConfiguration> =
  s.object<KinesisStreamSourceConfiguration>(
    {
      kinesisStreamArn: s.string(),
      roleArn: s.string(),
      _keysMap: {
        kinesisStreamArn: "KinesisStreamARN",
        roleArn: "RoleARN",
      },
    },
    { additionalProperties: s.json() },
  );

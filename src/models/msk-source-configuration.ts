import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";

export type MskSourceConfiguration = {
  /** The ARN of the Amazon MSK cluster. */
  mskClusterArn: string;
  /** The topic name within the Amazon MSK cluster. */
  topicName: string;
  authenticationConfiguration: AuthenticationConfiguration;
  /**
   * The start date and time in UTC for the offset position within your MSK topic from where
   * Firehose begins to read. By default, this is set to timestamp when Firehose becomes Active. If
   * you want to create a Firehose stream with Earliest start position from SDK or CLI, you need to
   * set the ReadFromTimestamp parameter to Epoch (1970-01-01T00:00:00Z).
   */
  readFromTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mskSourceConfigurationSchema: Schema<MskSourceConfiguration> = s.object<MskSourceConfiguration>(
  {
    mskClusterArn: s.string(),
    topicName: s.string(),
    authenticationConfiguration: authenticationConfigurationSchema,
    readFromTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      mskClusterArn: "MSKClusterARN",
      topicName: "TopicName",
      authenticationConfiguration: "AuthenticationConfiguration",
      readFromTimestamp: "ReadFromTimestamp",
    },
  },
  { additionalProperties: s.json() },
);

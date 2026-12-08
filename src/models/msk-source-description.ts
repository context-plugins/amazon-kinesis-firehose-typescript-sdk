import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationConfigurationSchema,
  type AuthenticationConfiguration,
} from "./authentication-configuration.js";

export type MskSourceDescription = {
  /** The ARN of the Amazon MSK cluster. */
  mskClusterArn?: string;
  /** The topic name within the Amazon MSK cluster. */
  topicName?: string;
  authenticationConfiguration?: AuthenticationConfiguration;
  /**
   * Firehose starts retrieving records from the topic within the Amazon MSK cluster starting with
   * this timestamp.
   */
  deliveryStartTimestamp?: Date;
  /**
   * The start date and time in UTC for the offset position within your MSK topic from where
   * Firehose begins to read. By default, this is set to timestamp when Firehose becomes Active. If
   * you want to create a Firehose stream with Earliest start position from SDK or CLI, you need to
   * set the ReadFromTimestampUTC parameter to Epoch (1970-01-01T00:00:00Z).
   */
  readFromTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mskSourceDescriptionSchema: Schema<MskSourceDescription> = s.object<MskSourceDescription>(
  {
    mskClusterArn: s.optional(s.string()),
    topicName: s.optional(s.string()),
    authenticationConfiguration: s.optional(s.lazy(() => authenticationConfigurationSchema)),
    deliveryStartTimestamp: s.optional(s.dateTime()),
    readFromTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      mskClusterArn: "MSKClusterARN",
      topicName: "TopicName",
      authenticationConfiguration: "AuthenticationConfiguration",
      deliveryStartTimestamp: "DeliveryStartTimestamp",
      readFromTimestamp: "ReadFromTimestamp",
    },
  },
  { additionalProperties: s.json() },
);

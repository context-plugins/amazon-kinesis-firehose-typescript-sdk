import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CloudWatchLoggingOptions = {
  /** Enables or disables CloudWatch logging. */
  enabled?: boolean;
  /**
   * The CloudWatch group name for logging. This value is required if CloudWatch logging is enabled.
   */
  logGroupName?: string;
  /**
   * The CloudWatch log stream name for logging. This value is required if CloudWatch logging is
   * enabled.
   */
  logStreamName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cloudWatchLoggingOptionsSchema: Schema<CloudWatchLoggingOptions> =
  s.object<CloudWatchLoggingOptions>(
    {
      enabled: s.optional(s.boolean()),
      logGroupName: s.optional(s.string()),
      logStreamName: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        logGroupName: "LogGroupName",
        logStreamName: "LogStreamName",
      },
    },
    { additionalProperties: s.json() },
  );

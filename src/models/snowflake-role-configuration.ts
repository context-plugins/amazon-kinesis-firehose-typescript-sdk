import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeRoleConfiguration = {
  /** Enable Snowflake role */
  enabled?: boolean;
  /** The Snowflake role you wish to configure */
  snowflakeRole?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeRoleConfigurationSchema: Schema<SnowflakeRoleConfiguration> =
  s.object<SnowflakeRoleConfiguration>(
    {
      enabled: s.optional(s.boolean()),
      snowflakeRole: s.optional(s.string()),
      _keysMap: {
        enabled: "Enabled",
        snowflakeRole: "SnowflakeRole",
      },
    },
    { additionalProperties: s.json() },
  );

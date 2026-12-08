import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnowflakeVpcConfiguration = {
  /**
   * The VPCE ID for Firehose to privately connect with Snowflake. The ID format is
   * com.amazonaws.vpce.[region].vpce-svc-. For more information, see Amazon PrivateLink & Snowflake
   */
  privateLinkVpceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snowflakeVpcConfigurationSchema: Schema<SnowflakeVpcConfiguration> =
  s.object<SnowflakeVpcConfiguration>(
    {
      privateLinkVpceId: s.string(),
      _keysMap: {
        privateLinkVpceId: "PrivateLinkVpceId",
      },
    },
    { additionalProperties: s.json() },
  );

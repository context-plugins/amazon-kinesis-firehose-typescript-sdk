import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatabaseSourceVpcConfiguration = {
  /**
   * The VPC endpoint service name which Firehose uses to create a PrivateLink to the database. The
   * endpoint service must have the Firehose service principle firehose.amazonaws.com as an allowed
   * principal on the VPC endpoint service. The VPC endpoint service name is a string that looks
   * like com.amazonaws.vpce... Amazon Data Firehose is in preview release and is subject to change.
   */
  vpcEndpointServiceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseSourceVpcConfigurationSchema: Schema<DatabaseSourceVpcConfiguration> =
  s.object<DatabaseSourceVpcConfiguration>(
    {
      vpcEndpointServiceName: s.string(),
      _keysMap: {
        vpcEndpointServiceName: "VpcEndpointServiceName",
      },
    },
    { additionalProperties: s.json() },
  );

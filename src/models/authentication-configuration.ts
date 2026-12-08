import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectivitySchema, type Connectivity } from "./connectivity.js";

export type AuthenticationConfiguration = {
  /** The ARN of the role used to access the Amazon MSK cluster. */
  roleArn: string;
  /** The type of connectivity used to access the Amazon MSK cluster. */
  connectivity: Connectivity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const authenticationConfigurationSchema: Schema<AuthenticationConfiguration> =
  s.object<AuthenticationConfiguration>(
    {
      roleArn: s.string(),
      connectivity: connectivitySchema,
      _keysMap: {
        roleArn: "RoleARN",
        connectivity: "Connectivity",
      },
    },
    { additionalProperties: s.json() },
  );

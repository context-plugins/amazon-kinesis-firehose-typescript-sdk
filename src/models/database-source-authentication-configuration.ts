import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  secretsManagerConfigurationSchema,
  type SecretsManagerConfiguration,
} from "./secrets-manager-configuration.js";

export type DatabaseSourceAuthenticationConfiguration = {
  secretsManagerConfiguration: SecretsManagerConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseSourceAuthenticationConfigurationSchema: Schema<DatabaseSourceAuthenticationConfiguration> =
  s.object<DatabaseSourceAuthenticationConfiguration>(
    {
      secretsManagerConfiguration: secretsManagerConfigurationSchema,
      _keysMap: {
        secretsManagerConfiguration: "SecretsManagerConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

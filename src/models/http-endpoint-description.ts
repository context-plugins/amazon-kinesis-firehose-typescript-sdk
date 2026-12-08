import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpEndpointDescription = {
  /** The URL of the HTTP endpoint selected as the destination. */
  url?: string;
  /** The name of the HTTP endpoint selected as the destination. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointDescriptionSchema: Schema<HttpEndpointDescription> =
  s.object<HttpEndpointDescription>(
    {
      url: s.optional(s.string()),
      name: s.optional(s.string()),
      _keysMap: {
        url: "Url",
        name: "Name",
      },
    },
    { additionalProperties: s.json() },
  );

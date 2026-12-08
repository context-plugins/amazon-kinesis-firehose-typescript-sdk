import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpEndpointCommonAttribute = {
  /** The name of the HTTP endpoint common attribute. */
  attributeName: string;
  /** The value of the HTTP endpoint common attribute. */
  attributeValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointCommonAttributeSchema: Schema<HttpEndpointCommonAttribute> =
  s.object<HttpEndpointCommonAttribute>(
    {
      attributeName: s.string(),
      attributeValue: s.string(),
      _keysMap: {
        attributeName: "AttributeName",
        attributeValue: "AttributeValue",
      },
    },
    { additionalProperties: s.json() },
  );

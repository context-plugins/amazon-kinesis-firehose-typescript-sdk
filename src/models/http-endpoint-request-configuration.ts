import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contentEncodingSchema, type ContentEncoding } from "./content-encoding.js";
import {
  httpEndpointCommonAttributeSchema,
  type HttpEndpointCommonAttribute,
} from "./http-endpoint-common-attribute.js";

export type HttpEndpointRequestConfiguration = {
  /**
   * Firehose uses the content encoding to compress the body of a request before sending the request
   * to the destination. For more information, see Content-Encoding in MDN Web Docs, the official
   * Mozilla documentation.
   */
  contentEncoding?: ContentEncoding;
  /** Describes the metadata sent to the HTTP endpoint destination. */
  commonAttributes?: HttpEndpointCommonAttribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointRequestConfigurationSchema: Schema<HttpEndpointRequestConfiguration> =
  s.object<HttpEndpointRequestConfiguration>(
    {
      contentEncoding: s.optional(s.lazy(() => contentEncodingSchema)),
      commonAttributes: s.optional(s.array(s.lazy(() => httpEndpointCommonAttributeSchema))),
      _keysMap: {
        contentEncoding: "ContentEncoding",
        commonAttributes: "CommonAttributes",
      },
    },
    { additionalProperties: s.json() },
  );

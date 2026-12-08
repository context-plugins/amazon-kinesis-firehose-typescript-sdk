import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HttpEndpointConfiguration = {
  /**
   * The URL of the HTTP endpoint selected as the destination. If you choose an HTTP endpoint as
   * your destination, review and follow the instructions in the Appendix - HTTP Endpoint Delivery
   * Request and Response Specifications.
   */
  url: string;
  /** The name of the HTTP endpoint selected as the destination. */
  name?: string;
  /**
   * The access key required for Kinesis Firehose to authenticate with the HTTP endpoint selected as
   * the destination.
   */
  accessKey?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const httpEndpointConfigurationSchema: Schema<HttpEndpointConfiguration> =
  s.object<HttpEndpointConfiguration>(
    {
      url: s.string(),
      name: s.optional(s.string()),
      accessKey: s.optional(s.string()),
      _keysMap: {
        url: "Url",
        name: "Name",
        accessKey: "AccessKey",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amazonOpenSearchServerlessDestinationDescriptionSchema,
  type AmazonOpenSearchServerlessDestinationDescription,
} from "./amazon-open-search-serverless-destination-description.js";
import {
  amazonopensearchserviceDestinationDescriptionSchema,
  type AmazonopensearchserviceDestinationDescription,
} from "./amazonopensearchservice-destination-description.js";
import {
  elasticsearchDestinationDescriptionSchema,
  type ElasticsearchDestinationDescription,
} from "./elasticsearch-destination-description.js";
import {
  extendedS3DestinationDescriptionSchema,
  type ExtendedS3DestinationDescription,
} from "./extended-s3-destination-description.js";
import {
  httpEndpointDestinationDescriptionSchema,
  type HttpEndpointDestinationDescription,
} from "./http-endpoint-destination-description.js";
import {
  icebergDestinationDescriptionSchema,
  type IcebergDestinationDescription,
} from "./iceberg-destination-description.js";
import {
  redshiftDestinationDescriptionSchema,
  type RedshiftDestinationDescription,
} from "./redshift-destination-description.js";
import {
  s3DestinationDescriptionSchema,
  type S3DestinationDescription,
} from "./s3-destination-description.js";
import {
  snowflakeDestinationDescriptionSchema,
  type SnowflakeDestinationDescription,
} from "./snowflake-destination-description.js";
import {
  splunkDestinationDescriptionSchema,
  type SplunkDestinationDescription,
} from "./splunk-destination-description.js";

export type DestinationDescription = {
  /** The ID of the destination. */
  destinationId: string;
  s3DestinationDescription?: S3DestinationDescription;
  extendedS3DestinationDescription?: ExtendedS3DestinationDescription;
  redshiftDestinationDescription?: RedshiftDestinationDescription;
  elasticsearchDestinationDescription?: ElasticsearchDestinationDescription;
  amazonopensearchserviceDestinationDescription?: AmazonopensearchserviceDestinationDescription;
  splunkDestinationDescription?: SplunkDestinationDescription;
  httpEndpointDestinationDescription?: HttpEndpointDestinationDescription;
  snowflakeDestinationDescription?: SnowflakeDestinationDescription;
  amazonOpenSearchServerlessDestinationDescription?: AmazonOpenSearchServerlessDestinationDescription;
  icebergDestinationDescription?: IcebergDestinationDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationDescriptionSchema: Schema<DestinationDescription> = s.object<DestinationDescription>(
  {
    destinationId: s.string(),
    s3DestinationDescription: s.optional(s.lazy(() => s3DestinationDescriptionSchema)),
    extendedS3DestinationDescription: s.optional(s.lazy(() => extendedS3DestinationDescriptionSchema)),
    redshiftDestinationDescription: s.optional(s.lazy(() => redshiftDestinationDescriptionSchema)),
    elasticsearchDestinationDescription: s.optional(s.lazy(() => elasticsearchDestinationDescriptionSchema)),
    amazonopensearchserviceDestinationDescription: s.optional(
      s.lazy(() => amazonopensearchserviceDestinationDescriptionSchema),
    ),
    splunkDestinationDescription: s.optional(s.lazy(() => splunkDestinationDescriptionSchema)),
    httpEndpointDestinationDescription: s.optional(s.lazy(() => httpEndpointDestinationDescriptionSchema)),
    snowflakeDestinationDescription: s.optional(s.lazy(() => snowflakeDestinationDescriptionSchema)),
    amazonOpenSearchServerlessDestinationDescription: s.optional(
      s.lazy(() => amazonOpenSearchServerlessDestinationDescriptionSchema),
    ),
    icebergDestinationDescription: s.optional(s.lazy(() => icebergDestinationDescriptionSchema)),
    _keysMap: {
      destinationId: "DestinationId",
      s3DestinationDescription: "S3DestinationDescription",
      extendedS3DestinationDescription: "ExtendedS3DestinationDescription",
      redshiftDestinationDescription: "RedshiftDestinationDescription",
      elasticsearchDestinationDescription: "ElasticsearchDestinationDescription",
      amazonopensearchserviceDestinationDescription: "AmazonopensearchserviceDestinationDescription",
      splunkDestinationDescription: "SplunkDestinationDescription",
      httpEndpointDestinationDescription: "HttpEndpointDestinationDescription",
      snowflakeDestinationDescription: "SnowflakeDestinationDescription",
      amazonOpenSearchServerlessDestinationDescription: "AmazonOpenSearchServerlessDestinationDescription",
      icebergDestinationDescription: "IcebergDestinationDescription",
    },
  },
  { additionalProperties: s.json() },
);

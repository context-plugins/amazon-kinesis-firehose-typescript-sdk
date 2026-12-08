import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amazonOpenSearchServerlessDestinationUpdateSchema,
  type AmazonOpenSearchServerlessDestinationUpdate,
} from "./amazon-open-search-serverless-destination-update.js";
import {
  amazonopensearchserviceDestinationUpdateSchema,
  type AmazonopensearchserviceDestinationUpdate,
} from "./amazonopensearchservice-destination-update.js";
import {
  elasticsearchDestinationUpdateSchema,
  type ElasticsearchDestinationUpdate,
} from "./elasticsearch-destination-update.js";
import {
  extendedS3DestinationUpdateSchema,
  type ExtendedS3DestinationUpdate,
} from "./extended-s3-destination-update.js";
import {
  httpEndpointDestinationUpdateSchema,
  type HttpEndpointDestinationUpdate,
} from "./http-endpoint-destination-update.js";
import {
  icebergDestinationUpdateSchema,
  type IcebergDestinationUpdate,
} from "./iceberg-destination-update.js";
import {
  redshiftDestinationUpdateSchema,
  type RedshiftDestinationUpdate,
} from "./redshift-destination-update.js";
import { s3DestinationUpdateSchema, type S3DestinationUpdate } from "./s3-destination-update.js";
import {
  snowflakeDestinationUpdateSchema,
  type SnowflakeDestinationUpdate,
} from "./snowflake-destination-update.js";
import { splunkDestinationUpdateSchema, type SplunkDestinationUpdate } from "./splunk-destination-update.js";

export type UpdateDestinationInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /**
   * Obtain this value from the VersionId result of DeliveryStreamDescription. This value is
   * required, and helps the service perform conditional operations. For example, if there is an
   * interleaving update and this value is null, then the update destination fails. After the update
   * is successful, the VersionId value is updated. The service then performs a merge of the old
   * configuration with the new configuration.
   */
  currentDeliveryStreamVersionId: string;
  /** The ID of the destination. */
  destinationId: string;
  s3DestinationUpdate?: S3DestinationUpdate;
  extendedS3DestinationUpdate?: ExtendedS3DestinationUpdate;
  redshiftDestinationUpdate?: RedshiftDestinationUpdate;
  elasticsearchDestinationUpdate?: ElasticsearchDestinationUpdate;
  amazonopensearchserviceDestinationUpdate?: AmazonopensearchserviceDestinationUpdate;
  splunkDestinationUpdate?: SplunkDestinationUpdate;
  httpEndpointDestinationUpdate?: HttpEndpointDestinationUpdate;
  amazonOpenSearchServerlessDestinationUpdate?: AmazonOpenSearchServerlessDestinationUpdate;
  snowflakeDestinationUpdate?: SnowflakeDestinationUpdate;
  icebergDestinationUpdate?: IcebergDestinationUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDestinationInputSchema: Schema<UpdateDestinationInput> = s.object<UpdateDestinationInput>(
  {
    deliveryStreamName: s.string(),
    currentDeliveryStreamVersionId: s.string(),
    destinationId: s.string(),
    s3DestinationUpdate: s.optional(s.lazy(() => s3DestinationUpdateSchema)),
    extendedS3DestinationUpdate: s.optional(s.lazy(() => extendedS3DestinationUpdateSchema)),
    redshiftDestinationUpdate: s.optional(s.lazy(() => redshiftDestinationUpdateSchema)),
    elasticsearchDestinationUpdate: s.optional(s.lazy(() => elasticsearchDestinationUpdateSchema)),
    amazonopensearchserviceDestinationUpdate: s.optional(
      s.lazy(() => amazonopensearchserviceDestinationUpdateSchema),
    ),
    splunkDestinationUpdate: s.optional(s.lazy(() => splunkDestinationUpdateSchema)),
    httpEndpointDestinationUpdate: s.optional(s.lazy(() => httpEndpointDestinationUpdateSchema)),
    amazonOpenSearchServerlessDestinationUpdate: s.optional(
      s.lazy(() => amazonOpenSearchServerlessDestinationUpdateSchema),
    ),
    snowflakeDestinationUpdate: s.optional(s.lazy(() => snowflakeDestinationUpdateSchema)),
    icebergDestinationUpdate: s.optional(s.lazy(() => icebergDestinationUpdateSchema)),
    _keysMap: {
      deliveryStreamName: "DeliveryStreamName",
      currentDeliveryStreamVersionId: "CurrentDeliveryStreamVersionId",
      destinationId: "DestinationId",
      s3DestinationUpdate: "S3DestinationUpdate",
      extendedS3DestinationUpdate: "ExtendedS3DestinationUpdate",
      redshiftDestinationUpdate: "RedshiftDestinationUpdate",
      elasticsearchDestinationUpdate: "ElasticsearchDestinationUpdate",
      amazonopensearchserviceDestinationUpdate: "AmazonopensearchserviceDestinationUpdate",
      splunkDestinationUpdate: "SplunkDestinationUpdate",
      httpEndpointDestinationUpdate: "HttpEndpointDestinationUpdate",
      amazonOpenSearchServerlessDestinationUpdate: "AmazonOpenSearchServerlessDestinationUpdate",
      snowflakeDestinationUpdate: "SnowflakeDestinationUpdate",
      icebergDestinationUpdate: "IcebergDestinationUpdate",
    },
  },
  { additionalProperties: s.json() },
);

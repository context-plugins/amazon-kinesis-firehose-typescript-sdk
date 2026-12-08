import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  amazonOpenSearchServerlessDestinationConfigurationSchema,
  type AmazonOpenSearchServerlessDestinationConfiguration,
} from "./amazon-open-search-serverless-destination-configuration.js";
import {
  amazonopensearchserviceDestinationConfigurationSchema,
  type AmazonopensearchserviceDestinationConfiguration,
} from "./amazonopensearchservice-destination-configuration.js";
import {
  databaseSourceConfigurationSchema,
  type DatabaseSourceConfiguration,
} from "./database-source-configuration.js";
import {
  deliveryStreamEncryptionConfigurationInputSchema,
  type DeliveryStreamEncryptionConfigurationInput,
} from "./delivery-stream-encryption-configuration-input.js";
import { deliveryStreamTypeSchema, type DeliveryStreamType } from "./delivery-stream-type.js";
import {
  directPutSourceConfigurationSchema,
  type DirectPutSourceConfiguration,
} from "./direct-put-source-configuration.js";
import {
  elasticsearchDestinationConfigurationSchema,
  type ElasticsearchDestinationConfiguration,
} from "./elasticsearch-destination-configuration.js";
import {
  extendedS3DestinationConfigurationSchema,
  type ExtendedS3DestinationConfiguration,
} from "./extended-s3-destination-configuration.js";
import {
  httpEndpointDestinationConfigurationSchema,
  type HttpEndpointDestinationConfiguration,
} from "./http-endpoint-destination-configuration.js";
import {
  icebergDestinationConfigurationSchema,
  type IcebergDestinationConfiguration,
} from "./iceberg-destination-configuration.js";
import {
  kinesisStreamSourceConfigurationSchema,
  type KinesisStreamSourceConfiguration,
} from "./kinesis-stream-source-configuration.js";
import { mskSourceConfigurationSchema, type MskSourceConfiguration } from "./msk-source-configuration.js";
import {
  redshiftDestinationConfigurationSchema,
  type RedshiftDestinationConfiguration,
} from "./redshift-destination-configuration.js";
import {
  s3DestinationConfigurationSchema,
  type S3DestinationConfiguration,
} from "./s3-destination-configuration.js";
import {
  snowflakeDestinationConfigurationSchema,
  type SnowflakeDestinationConfiguration,
} from "./snowflake-destination-configuration.js";
import {
  splunkDestinationConfigurationSchema,
  type SplunkDestinationConfiguration,
} from "./splunk-destination-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDeliveryStreamInput = {
  /**
   * The name of the Firehose stream. This name must be unique per Amazon Web Services account in
   * the same Amazon Web Services Region. If the Firehose streams are in different accounts or
   * different Regions, you can have multiple Firehose streams with the same name.
   */
  deliveryStreamName: string;
  /**
   * The Firehose stream type. This parameter can be one of the following values: DirectPut:
   * Provider applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose
   * stream uses a Kinesis data stream as a source.
   */
  deliveryStreamType?: DeliveryStreamType;
  directPutSourceConfiguration?: DirectPutSourceConfiguration;
  kinesisStreamSourceConfiguration?: KinesisStreamSourceConfiguration;
  deliveryStreamEncryptionConfigurationInput?: DeliveryStreamEncryptionConfigurationInput;
  s3DestinationConfiguration?: S3DestinationConfiguration;
  extendedS3DestinationConfiguration?: ExtendedS3DestinationConfiguration;
  redshiftDestinationConfiguration?: RedshiftDestinationConfiguration;
  elasticsearchDestinationConfiguration?: ElasticsearchDestinationConfiguration;
  amazonopensearchserviceDestinationConfiguration?: AmazonopensearchserviceDestinationConfiguration;
  splunkDestinationConfiguration?: SplunkDestinationConfiguration;
  httpEndpointDestinationConfiguration?: HttpEndpointDestinationConfiguration;
  /**
   * A set of tags to assign to the Firehose stream. A tag is a key-value pair that you can define
   * and assign to Amazon Web Services resources. Tags are metadata. For example, you can add
   * friendly names and descriptions or other types of information that can help you distinguish the
   * Firehose stream. For more information about tags, see Using Cost Allocation Tags in the Amazon
   * Web Services Billing and Cost Management User Guide. You can specify up to 50 tags when
   * creating a Firehose stream. If you specify tags in the CreateDeliveryStream action, Amazon Data
   * Firehose performs an additional authorizat
   */
  tags?: Tag[];
  amazonOpenSearchServerlessDestinationConfiguration?: AmazonOpenSearchServerlessDestinationConfiguration;
  mskSourceConfiguration?: MskSourceConfiguration;
  snowflakeDestinationConfiguration?: SnowflakeDestinationConfiguration;
  icebergDestinationConfiguration?: IcebergDestinationConfiguration;
  databaseSourceConfiguration?: DatabaseSourceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeliveryStreamInputSchema: Schema<CreateDeliveryStreamInput> =
  s.object<CreateDeliveryStreamInput>(
    {
      deliveryStreamName: s.string(),
      deliveryStreamType: s.optional(s.lazy(() => deliveryStreamTypeSchema)),
      directPutSourceConfiguration: s.optional(s.lazy(() => directPutSourceConfigurationSchema)),
      kinesisStreamSourceConfiguration: s.optional(s.lazy(() => kinesisStreamSourceConfigurationSchema)),
      deliveryStreamEncryptionConfigurationInput: s.optional(
        s.lazy(() => deliveryStreamEncryptionConfigurationInputSchema),
      ),
      s3DestinationConfiguration: s.optional(s.lazy(() => s3DestinationConfigurationSchema)),
      extendedS3DestinationConfiguration: s.optional(s.lazy(() => extendedS3DestinationConfigurationSchema)),
      redshiftDestinationConfiguration: s.optional(s.lazy(() => redshiftDestinationConfigurationSchema)),
      elasticsearchDestinationConfiguration: s.optional(
        s.lazy(() => elasticsearchDestinationConfigurationSchema),
      ),
      amazonopensearchserviceDestinationConfiguration: s.optional(
        s.lazy(() => amazonopensearchserviceDestinationConfigurationSchema),
      ),
      splunkDestinationConfiguration: s.optional(s.lazy(() => splunkDestinationConfigurationSchema)),
      httpEndpointDestinationConfiguration: s.optional(
        s.lazy(() => httpEndpointDestinationConfigurationSchema),
      ),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      amazonOpenSearchServerlessDestinationConfiguration: s.optional(
        s.lazy(() => amazonOpenSearchServerlessDestinationConfigurationSchema),
      ),
      mskSourceConfiguration: s.optional(s.lazy(() => mskSourceConfigurationSchema)),
      snowflakeDestinationConfiguration: s.optional(s.lazy(() => snowflakeDestinationConfigurationSchema)),
      icebergDestinationConfiguration: s.optional(s.lazy(() => icebergDestinationConfigurationSchema)),
      databaseSourceConfiguration: s.optional(s.lazy(() => databaseSourceConfigurationSchema)),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        deliveryStreamType: "DeliveryStreamType",
        directPutSourceConfiguration: "DirectPutSourceConfiguration",
        kinesisStreamSourceConfiguration: "KinesisStreamSourceConfiguration",
        deliveryStreamEncryptionConfigurationInput: "DeliveryStreamEncryptionConfigurationInput",
        s3DestinationConfiguration: "S3DestinationConfiguration",
        extendedS3DestinationConfiguration: "ExtendedS3DestinationConfiguration",
        redshiftDestinationConfiguration: "RedshiftDestinationConfiguration",
        elasticsearchDestinationConfiguration: "ElasticsearchDestinationConfiguration",
        amazonopensearchserviceDestinationConfiguration: "AmazonopensearchserviceDestinationConfiguration",
        splunkDestinationConfiguration: "SplunkDestinationConfiguration",
        httpEndpointDestinationConfiguration: "HttpEndpointDestinationConfiguration",
        tags: "Tags",
        amazonOpenSearchServerlessDestinationConfiguration:
          "AmazonOpenSearchServerlessDestinationConfiguration",
        mskSourceConfiguration: "MSKSourceConfiguration",
        snowflakeDestinationConfiguration: "SnowflakeDestinationConfiguration",
        icebergDestinationConfiguration: "IcebergDestinationConfiguration",
        databaseSourceConfiguration: "DatabaseSourceConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );

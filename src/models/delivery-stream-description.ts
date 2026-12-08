import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deliveryStreamEncryptionConfigurationSchema,
  type DeliveryStreamEncryptionConfiguration,
} from "./delivery-stream-encryption-configuration.js";
import { deliveryStreamStatusSchema, type DeliveryStreamStatus } from "./delivery-stream-status.js";
import {
  deliveryStreamTypeDeliveryStreamDescriptionSchema,
  type DeliveryStreamTypeDeliveryStreamDescription,
} from "./delivery-stream-type-delivery-stream-description.js";
import { destinationDescriptionSchema, type DestinationDescription } from "./destination-description.js";
import { failureDescriptionSchema, type FailureDescription } from "./failure-description.js";
import { sourceDescriptionSchema, type SourceDescription } from "./source-description.js";

export type DeliveryStreamDescription = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /**
   * The Amazon Resource Name (ARN) of the Firehose stream. For more information, see Amazon
   * Resource Names (ARNs) and Amazon Web Services Service Namespaces.
   */
  deliveryStreamArn: string;
  /**
   * The status of the Firehose stream. If the status of a Firehose stream is CREATING_FAILED, this
   * status doesn't change, and you can't invoke CreateDeliveryStream again on it. However, you can
   * invoke the DeleteDeliveryStream operation to delete it.
   */
  deliveryStreamStatus: DeliveryStreamStatus;
  failureDescription?: FailureDescription;
  deliveryStreamEncryptionConfiguration?: DeliveryStreamEncryptionConfiguration;
  /**
   * The Firehose stream type. This can be one of the following values: DirectPut: Provider
   * applications access the Firehose stream directly. KinesisStreamAsSource: The Firehose stream
   * uses a Kinesis data stream as a source.
   */
  deliveryStreamType: DeliveryStreamTypeDeliveryStreamDescription;
  /**
   * Each time the destination is updated for a Firehose stream, the version ID is changed, and the
   * current version ID is required when updating the destination. This is so that the service knows
   * it is applying the changes to the correct version of the delivery stream.
   */
  versionId: string;
  /** The date and time that the Firehose stream was created. */
  createTimestamp?: Date;
  /** The date and time that the Firehose stream was last updated. */
  lastUpdateTimestamp?: Date;
  source?: SourceDescription;
  /** The destinations. */
  destinations: DestinationDescription[];
  /** Indicates whether there are more destinations available to list. */
  hasMoreDestinations: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deliveryStreamDescriptionSchema: Schema<DeliveryStreamDescription> =
  s.object<DeliveryStreamDescription>(
    {
      deliveryStreamName: s.string(),
      deliveryStreamArn: s.string(),
      deliveryStreamStatus: deliveryStreamStatusSchema,
      failureDescription: s.optional(s.lazy(() => failureDescriptionSchema)),
      deliveryStreamEncryptionConfiguration: s.optional(
        s.lazy(() => deliveryStreamEncryptionConfigurationSchema),
      ),
      deliveryStreamType: deliveryStreamTypeDeliveryStreamDescriptionSchema,
      versionId: s.string(),
      createTimestamp: s.optional(s.dateTime()),
      lastUpdateTimestamp: s.optional(s.dateTime()),
      source: s.optional(s.lazy(() => sourceDescriptionSchema)),
      destinations: s.array(s.lazy(() => destinationDescriptionSchema)),
      hasMoreDestinations: s.boolean(),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        deliveryStreamArn: "DeliveryStreamARN",
        deliveryStreamStatus: "DeliveryStreamStatus",
        failureDescription: "FailureDescription",
        deliveryStreamEncryptionConfiguration: "DeliveryStreamEncryptionConfiguration",
        deliveryStreamType: "DeliveryStreamType",
        versionId: "VersionId",
        createTimestamp: "CreateTimestamp",
        lastUpdateTimestamp: "LastUpdateTimestamp",
        source: "Source",
        destinations: "Destinations",
        hasMoreDestinations: "HasMoreDestinations",
      },
    },
    { additionalProperties: s.json() },
  );

import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteDeliveryStreamSchema,
  type XAmzTargetDeleteDeliveryStream,
} from "../models/xamz-target-delete-delivery-stream.js";
import {
  xAmzTargetDescribeDeliveryStreamSchema,
  type XAmzTargetDescribeDeliveryStream,
} from "../models/xamz-target-describe-delivery-stream.js";
import {
  xAmzTargetListDeliveryStreamsSchema,
  type XAmzTargetListDeliveryStreams,
} from "../models/xamz-target-list-delivery-streams.js";
import {
  xAmzTargetPutRecordBatchSchema,
  type XAmzTargetPutRecordBatch,
} from "../models/xamz-target-put-record-batch.js";
import { xAmzTargetPutRecordSchema, type XAmzTargetPutRecord } from "../models/xamz-target-put-record.js";
import {
  xAmzTargetTagDeliveryStreamSchema,
  type XAmzTargetTagDeliveryStream,
} from "../models/xamz-target-tag-delivery-stream.js";
import {
  xAmzTargetUntagDeliveryStreamSchema,
  type XAmzTargetUntagDeliveryStream,
} from "../models/xamz-target-untag-delivery-stream.js";
import {
  xAmzTargetUpdateDestinationSchema,
  type XAmzTargetUpdateDestination,
} from "../models/xamz-target-update-destination.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class DeliveryStreams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Delivery Stream
   *
   * @remarks
   * Creates a Firehose stream. By default, you can create up to 5,000 Firehose streams per Amazon
   * Web Services Region. This is an asynchronous operation that immediately returns. The initial
   * status of the Firehose stream is CREATING. After the Firehose stream is created, its status is
   * ACTIVE and it now accepts data. If the Firehose stream creation fails, the status transitions
   * to CREATING_FAILED. Attempts to send data to a delivery stream that is not in the ACTIVE state
   * cause an exception. To check the state of a Firehose stream, use DescribeDeliveryStream. If the
   * status of a Firehose stream is CREATING_FAILED, this status doesn't change, and you can't
   * invoke CreateDeliveryStream again on it. However, you can invoke the DeleteDeliveryStream
   * operation to delete it. A Firehose stream can be configured to receive records directly from
   * providers using PutRecord or PutRecordBatch, or it can be configured to use an existing Kinesis
   * stream as its source. To specify a Kinesis data stream as input, set the DeliveryStreamType
   * parameter to KinesisStreamAsSource, and provide the Kinesis stream Amazon Resource Name (ARN)
   * and role ARN in the KinesisStreamSourceConfiguration parameter. To create a Fi
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.CreateDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDeliveryStream(
    request: DeliveryStreams.CreateDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.CreateDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.CreateDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * Delete Delivery Stream
   *
   * @remarks
   * Deletes a Firehose stream and its data. You can delete a Firehose stream only if it is in one
   * of the following states: ACTIVE, DELETING, CREATING_FAILED, or DELETING_FAILED. You can't
   * delete a Firehose stream that is in the CREATING state. To check the state of a Firehose
   * stream, use DescribeDeliveryStream. DeleteDeliveryStream is an asynchronous API. When an API
   * request to DeleteDeliveryStream succeeds, the Firehose stream is marked for deletion, and it
   * goes into the DELETING state.While the Firehose stream is in the DELETING state, the service
   * might continue to accept records, but it doesn't make any guarantees with respect to delivering
   * the data. Therefore, as a best practice, first stop any applications that are sending records
   * before you delete a Firehose stream. Removal of a Firehose stream that is in the DELETING state
   * is a low priority operation for the service. A stream may remain in the DELETING state for
   * several minutes. Therefore, as a best practice, applications should not wait for streams in the
   * DELETING state to be removed.
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.DeleteDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDeliveryStream(
    request: DeliveryStreams.DeleteDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.DeleteDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDeliveryStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.DeleteDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * Describe Delivery Stream
   *
   * @remarks
   * Describes the specified Firehose stream and its status. For example, after your Firehose stream
   * is created, call DescribeDeliveryStream to see whether the Firehose stream is ACTIVE and
   * therefore ready for data to be sent to it. If the status of a Firehose stream is
   * CREATING_FAILED, this status doesn't change, and you can't invoke CreateDeliveryStream again on
   * it. However, you can invoke the DeleteDeliveryStream operation to delete it. If the status is
   * DELETING_FAILED, you can force deletion by invoking DeleteDeliveryStream again but with
   * DeleteDeliveryStreamInput$AllowForceDelete set to true.
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.DescribeDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDeliveryStream(
    request: DeliveryStreams.DescribeDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.DescribeDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDeliveryStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.DescribeDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * List Delivery Streams
   *
   * @remarks
   * Lists your Firehose streams in alphabetical order of their names. The number of Firehose
   * streams might be too large to return using a single call to ListDeliveryStreams. You can limit
   * the number of Firehose streams returned, using the Limit parameter. To determine whether there
   * are more delivery streams to list, check the value of HasMoreDeliveryStreams in the output. If
   * there are more Firehose streams to list, you can request them by calling this operation again
   * and setting the ExclusiveStartDeliveryStreamName parameter to the name of the last Firehose
   * stream returned in the last call.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDeliveryStreams(
    request: DeliveryStreams.ListDeliveryStreamsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListDeliveryStreams"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListDeliveryStreamsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Put Record
   *
   * @remarks
   * Writes a single data record into an Firehose stream. To write multiple data records into a
   * Firehose stream, use PutRecordBatch. Applications using these operations are referred to as
   * producers. By default, each Firehose stream can take in up to 2,000 transactions per second,
   * 5,000 records per second, or 5 MB per second. If you use PutRecord and PutRecordBatch, the
   * limits are an aggregate across these two operations for each Firehose stream. For more
   * information about limits and how to request an increase, see Amazon Firehose Limits. Firehose
   * accumulates and publishes a particular metric for a customer account in one minute intervals.
   * It is possible that the bursts of incoming bytes/records ingested to a Firehose stream last
   * only for a few seconds. Due to this, the actual spikes in the traffic might not be fully
   * visible in the customer's 1 minute CloudWatch metrics. You must specify the name of the
   * Firehose stream and the data record when using PutRecord. The data record consists of a data
   * blob that can be up to 1,000 KiB in size, and any kind of data. For example, it can be a
   * segment from a log file, geographic location data, website clickstream data, and so on. For
   * multi record de
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.PutRecordError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRecord(
    request: DeliveryStreams.PutRecordRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.PutRecordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRecord"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRecordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.PutRecordError,
      },
      options,
    );
  }

  /**
   * Put Record Batch
   *
   * @remarks
   * Writes multiple data records into a Firehose stream in a single call, which can achieve higher
   * throughput per producer than when writing single records. To write single data records into a
   * Firehose stream, use PutRecord. Applications using these operations are referred to as
   * producers. Firehose accumulates and publishes a particular metric for a customer account in one
   * minute intervals. It is possible that the bursts of incoming bytes/records ingested to a
   * Firehose stream last only for a few seconds. Due to this, the actual spikes in the traffic
   * might not be fully visible in the customer's 1 minute CloudWatch metrics. For information about
   * service quota, see Amazon Firehose Quota. Each PutRecordBatch request supports up to 500
   * records. Each record in the request can be as large as 1,000 KB (before base64 encoding), up to
   * a limit of 4 MB for the entire request. These limits cannot be changed. You must specify the
   * name of the Firehose stream and the data record when using PutRecord. The data record consists
   * of a data blob that can be up to 1,000 KB in size, and any kind of data. For example, it could
   * be a segment from a log file, geographic location data, website clickstream data, an
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.PutRecordBatchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putRecordBatch(
    request: DeliveryStreams.PutRecordBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.PutRecordBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutRecordBatch"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutRecordBatchSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.PutRecordBatchError,
      },
      options,
    );
  }

  /**
   * Tag Delivery Stream
   *
   * @remarks
   * Adds or updates tags for the specified Firehose stream. A tag is a key-value pair that you can
   * define and assign to Amazon Web Services resources. If you specify a tag that already exists,
   * the tag value is replaced with the value that you specify in the request. Tags are metadata.
   * For example, you can add friendly names and descriptions or other types of information that can
   * help you distinguish the Firehose stream. For more information about tags, see Using Cost
   * Allocation Tags in the Amazon Web Services Billing and Cost Management User Guide. Each
   * Firehose stream can have up to 50 tags. This operation has a limit of five transactions per
   * second per account.
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.TagDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  tagDeliveryStream(
    request: DeliveryStreams.TagDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.TagDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TagDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTagDeliveryStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.TagDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * Untag Delivery Stream
   *
   * @remarks
   * Removes tags from the specified Firehose stream. Removed tags are deleted, and you can't
   * recover them after this operation successfully completes. If you specify a tag that doesn't
   * exist, the operation ignores it. This operation has a limit of five transactions per second per
   * account.
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.UntagDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  untagDeliveryStream(
    request: DeliveryStreams.UntagDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.UntagDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UntagDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUntagDeliveryStreamSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.UntagDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * Update Destination
   *
   * @remarks
   * Updates the specified destination of the specified Firehose stream. Use this operation to
   * change the destination type (for example, to replace the Amazon S3 destination with Amazon
   * Redshift) or change the parameters associated with a destination (for example, to change the
   * bucket name of the Amazon S3 destination). The update might not occur immediately. The target
   * Firehose stream remains active while the configurations are updated, so data writes to the
   * Firehose stream can continue during this process. The updated configurations are usually
   * effective within a few minutes. Switching between Amazon OpenSearch Service and other services
   * is not supported. For an Amazon OpenSearch Service destination, you can only update to another
   * Amazon OpenSearch Service destination. If the destination type is the same, Firehose merges the
   * configuration parameters specified with the destination configuration that already exists on
   * the delivery stream. If any of the parameters are not specified in the call, the existing
   * values are retained. For example, in the Amazon S3 destination, if EncryptionConfiguration is
   * not specified, then the existing EncryptionConfiguration is maintained on the destination
   *
   * @returns Success
   *
   * @throws {@link DeliveryStreams.UpdateDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDestination(
    request: DeliveryStreams.UpdateDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DeliveryStreams.UpdateDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDestination"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDestinationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DeliveryStreams.UpdateDestinationError,
      },
      options,
    );
  }
}

export namespace DeliveryStreams {
  export type CreateDeliveryStreamRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class CreateDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDeliveryStreamRequest = {
    xAmzTarget: XAmzTargetDeleteDeliveryStream;
  };

  export class DeleteDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDeliveryStreamRequest = {
    xAmzTarget: XAmzTargetDescribeDeliveryStream;
  };

  export class DescribeDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListDeliveryStreamsRequest = {
    xAmzTarget: XAmzTargetListDeliveryStreams;
  };

  export type PutRecordRequest = {
    xAmzTarget: XAmzTargetPutRecord;
  };

  export class PutRecordError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error503", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRecordError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type PutRecordBatchRequest = {
    xAmzTarget: XAmzTargetPutRecordBatch;
  };

  export class PutRecordBatchError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error503", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PutRecordBatchError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type TagDeliveryStreamRequest = {
    xAmzTarget: XAmzTargetTagDeliveryStream;
  };

  export class TagDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TagDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UntagDeliveryStreamRequest = {
    xAmzTarget: XAmzTargetUntagDeliveryStream;
  };

  export class UntagDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UntagDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDestinationRequest = {
    xAmzTarget: XAmzTargetUpdateDestination;
  };

  export class UpdateDestinationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDestinationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

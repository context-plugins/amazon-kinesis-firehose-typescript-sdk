import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAmazonKinesisFirehoseOperationsApiSchema,
  type XAmzTargetAmazonKinesisFirehoseOperationsApi,
} from "../models/xamz-target-amazon-kinesis-firehose-operations-api.js";
import {
  xAmzTargetStartDeliveryStreamEncryptionSchema,
  type XAmzTargetStartDeliveryStreamEncryption,
} from "../models/xamz-target-start-delivery-stream-encryption.js";
import {
  xAmzTargetStopDeliveryStreamEncryptionSchema,
  type XAmzTargetStopDeliveryStreamEncryption,
} from "../models/xamz-target-stop-delivery-stream-encryption.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Tags For Delivery Stream
   *
   * @remarks
   * Lists the tags for the specified Firehose stream. This operation has a limit of five
   * transactions per second per account.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTagsForDeliveryStreamError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForDeliveryStream(
    request: Operations.ListTagsForDeliveryStreamRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTagsForDeliveryStreamError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForDeliveryStream"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAmazonKinesisFirehoseOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTagsForDeliveryStreamError,
      },
      options,
    );
  }

  /**
   * Start Delivery Stream Encryption
   *
   * @remarks
   * Enables server-side encryption (SSE) for the Firehose stream. This operation is asynchronous.
   * It returns immediately. When you invoke it, Firehose first sets the encryption status of the
   * stream to ENABLING, and then to ENABLED. The encryption status of a Firehose stream is the
   * Status property in DeliveryStreamEncryptionConfiguration. If the operation fails, the
   * encryption status changes to ENABLING_FAILED. You can continue to read and write data to your
   * Firehose stream while the encryption status is ENABLING, but the data is not encrypted. It can
   * take up to 5 seconds after the encryption status changes to ENABLED before all records written
   * to the Firehose stream are encrypted. To find out whether a record or a batch of records was
   * encrypted, check the response elements PutRecordOutput$Encrypted and
   * PutRecordBatchOutput$Encrypted, respectively. To check the encryption status of a Firehose
   * stream, use DescribeDeliveryStream. Even if encryption is currently enabled for a Firehose
   * stream, you can still invoke this operation on it to change the ARN of the CMK or both its type
   * and ARN. If you invoke this method to change the CMK, and the old CMK is of type
   * CUSTOMER_MANAGED_CMK, Firehose
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDeliveryStreamEncryptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDeliveryStreamEncryption(
    request: Operations.StartDeliveryStreamEncryptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartDeliveryStreamEncryptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDeliveryStreamEncryption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartDeliveryStreamEncryptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartDeliveryStreamEncryptionError,
      },
      options,
    );
  }

  /**
   * Stop Delivery Stream Encryption
   *
   * @remarks
   * Disables server-side encryption (SSE) for the Firehose stream. This operation is asynchronous.
   * It returns immediately. When you invoke it, Firehose first sets the encryption status of the
   * stream to DISABLING, and then to DISABLED. You can continue to read and write data to your
   * stream while its status is DISABLING. It can take up to 5 seconds after the encryption status
   * changes to DISABLED before all records written to the Firehose stream are no longer subject to
   * encryption. To find out whether a record or a batch of records was encrypted, check the
   * response elements PutRecordOutput$Encrypted and PutRecordBatchOutput$Encrypted, respectively.
   * To check the encryption state of a Firehose stream, use DescribeDeliveryStream. If SSE is
   * enabled using a customer managed CMK and then you invoke StopDeliveryStreamEncryption, Firehose
   * schedules the related KMS grant for retirement and then retires it after it ensures that it is
   * finished delivering records to the destination. The StartDeliveryStreamEncryption and
   * StopDeliveryStreamEncryption operations have a combined limit of 25 calls per Firehose stream
   * per 24 hours. For example, you reach the limit if you call StartDeliveryStreamEncryption
   *
   * @returns Success
   *
   * @throws {@link Operations.StopDeliveryStreamEncryptionError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonKinesisFirehoseError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDeliveryStreamEncryption(
    request: Operations.StopDeliveryStreamEncryptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StopDeliveryStreamEncryptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopDeliveryStreamEncryption"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStopDeliveryStreamEncryptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StopDeliveryStreamEncryptionError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ListTagsForDeliveryStreamRequest = {
    xAmzTarget: XAmzTargetAmazonKinesisFirehoseOperationsApi;
  };

  export class ListTagsForDeliveryStreamError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForDeliveryStreamError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartDeliveryStreamEncryptionRequest = {
    xAmzTarget: XAmzTargetStartDeliveryStreamEncryption;
  };

  export class StartDeliveryStreamEncryptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartDeliveryStreamEncryptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopDeliveryStreamEncryptionRequest = {
    xAmzTarget: XAmzTargetStopDeliveryStreamEncryption;
  };

  export class StopDeliveryStreamEncryptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopDeliveryStreamEncryptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}

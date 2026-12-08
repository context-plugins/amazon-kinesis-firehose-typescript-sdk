<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeliveryStreams — operations

Accessor: `client.deliveryStreams` · Source: `src/resources/delivery-streams.ts` · 9 operations · Request and error types: namespace `DeliveryStreams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kinesis-firehose`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDeliveryStream

- **Signature**: `createDeliveryStream(request: DeliveryStreams.CreateDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.CreateDeliveryStreamError>`
- **Wire**: `POST /#CreateDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.CreateDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.CreateDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteDeliveryStream

- **Signature**: `deleteDeliveryStream(request: DeliveryStreams.DeleteDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.DeleteDeliveryStreamError>`
- **Wire**: `POST /#DeleteDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.DeleteDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.DeleteDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDeliveryStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDeliveryStream` | `xAmzTargetDeleteDeliveryStreamSchema` | `src/models/xamz-target-delete-delivery-stream.ts` |

### describeDeliveryStream

- **Signature**: `describeDeliveryStream(request: DeliveryStreams.DescribeDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.DescribeDeliveryStreamError>`
- **Wire**: `POST /#DescribeDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.DescribeDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.DescribeDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDeliveryStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDeliveryStream` | `xAmzTargetDescribeDeliveryStreamSchema` | `src/models/xamz-target-describe-delivery-stream.ts` |

### listDeliveryStreams

- **Signature**: `listDeliveryStreams(request: DeliveryStreams.ListDeliveryStreamsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /#ListDeliveryStreams`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `DeliveryStreams.ListDeliveryStreamsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListDeliveryStreams` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListDeliveryStreams` | `xAmzTargetListDeliveryStreamsSchema` | `src/models/xamz-target-list-delivery-streams.ts` |

### putRecord

- **Signature**: `putRecord(request: DeliveryStreams.PutRecordRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.PutRecordError>`
- **Wire**: `POST /#PutRecord`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.PutRecordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.PutRecordRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRecord` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRecord` | `xAmzTargetPutRecordSchema` | `src/models/xamz-target-put-record.ts` |

### putRecordBatch

- **Signature**: `putRecordBatch(request: DeliveryStreams.PutRecordBatchRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.PutRecordBatchError>`
- **Wire**: `POST /#PutRecordBatch`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.PutRecordBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.PutRecordBatchRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutRecordBatch` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutRecordBatch` | `xAmzTargetPutRecordBatchSchema` | `src/models/xamz-target-put-record-batch.ts` |

### tagDeliveryStream

- **Signature**: `tagDeliveryStream(request: DeliveryStreams.TagDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.TagDeliveryStreamError>`
- **Wire**: `POST /#TagDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.TagDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.TagDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetTagDeliveryStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetTagDeliveryStream` | `xAmzTargetTagDeliveryStreamSchema` | `src/models/xamz-target-tag-delivery-stream.ts` |

### untagDeliveryStream

- **Signature**: `untagDeliveryStream(request: DeliveryStreams.UntagDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.UntagDeliveryStreamError>`
- **Wire**: `POST /#UntagDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.UntagDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.UntagDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUntagDeliveryStream` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUntagDeliveryStream` | `xAmzTargetUntagDeliveryStreamSchema` | `src/models/xamz-target-untag-delivery-stream.ts` |

### updateDestination

- **Signature**: `updateDestination(request: DeliveryStreams.UpdateDestinationRequest, options?: RequestOptions): ApiPromise<undefined, DeliveryStreams.UpdateDestinationError>`
- **Wire**: `POST /#UpdateDestination`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `DeliveryStreams.UpdateDestinationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeliveryStreams.UpdateDestinationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDestination` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDestination` | `xAmzTargetUpdateDestinationSchema` | `src/models/xamz-target-update-destination.ts` |


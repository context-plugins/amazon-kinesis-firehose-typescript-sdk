<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 3 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-kinesis-firehose`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listTagsForDeliveryStream

- **Signature**: `listTagsForDeliveryStream(request: Operations.ListTagsForDeliveryStreamRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListTagsForDeliveryStreamError>`
- **Wire**: `POST /#ListTagsForDeliveryStream`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `Operations.ListTagsForDeliveryStreamError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTagsForDeliveryStreamRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAmazonKinesisFirehoseOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAmazonKinesisFirehoseOperationsApi` | `xAmzTargetAmazonKinesisFirehoseOperationsApiSchema` | `src/models/xamz-target-amazon-kinesis-firehose-operations-api.ts` |

### startDeliveryStreamEncryption

- **Signature**: `startDeliveryStreamEncryption(request: Operations.StartDeliveryStreamEncryptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StartDeliveryStreamEncryptionError>`
- **Wire**: `POST /#StartDeliveryStreamEncryption`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `Operations.StartDeliveryStreamEncryptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartDeliveryStreamEncryptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartDeliveryStreamEncryption` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartDeliveryStreamEncryption` | `xAmzTargetStartDeliveryStreamEncryptionSchema` | `src/models/xamz-target-start-delivery-stream-encryption.ts` |

### stopDeliveryStreamEncryption

- **Signature**: `stopDeliveryStreamEncryption(request: Operations.StopDeliveryStreamEncryptionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.StopDeliveryStreamEncryptionError>`
- **Wire**: `POST /#StopDeliveryStreamEncryption`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonKinesisFirehoseError` with `kind: "api"`, an instance of `Operations.StopDeliveryStreamEncryptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopDeliveryStreamEncryptionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopDeliveryStreamEncryption` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopDeliveryStreamEncryption` | `xAmzTargetStopDeliveryStreamEncryptionSchema` | `src/models/xamz-target-stop-delivery-stream-encryption.ts` |


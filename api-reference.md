# Reference

> Source: [AmazonKinesisFirehoseClient](src/client.ts)

## DeliveryStreams

> Source: [DeliveryStreams](src/resources/delivery-streams.ts)

<details>
<summary><code>createDeliveryStream(request: DeliveryStreams.CreateDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.CreateDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Firehose stream. By default, you can create up to 5,000 Firehose streams per Amazon Web Services Region. This is an asynchronous operation that immediately returns. The initial status of the Firehose stream is CREATING. After the Firehose stream is created, its status is ACTIVE and it now accepts data. If the Firehose stream creation fails, the status transitions to CREATING_FAILED. Attempts to send data to a delivery stream that is not in the ACTIVE state cause an exception. To check the state of a Firehose stream, use DescribeDeliveryStream. If the status of a Firehose stream is CREATING_FAILED, this status doesn't change, and you can't invoke CreateDeliveryStream again on it. However, you can invoke the DeleteDeliveryStream operation to delete it. A Firehose stream can be configured to receive records directly from providers using PutRecord or PutRecordBatch, or it can be configured to use an existing Kinesis stream as its source. To specify a Kinesis data stream as input, set the DeliveryStreamType parameter to KinesisStreamAsSource, and provide the Kinesis stream Amazon Resource Name (ARN) and role ARN in the KinesisStreamSourceConfiguration parameter. To create a Fi

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.createDeliveryStream({
    xAmzTarget: XAmzTarget.Firehose20150804CreateDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.CreateDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .createDeliveryStream({ xAmzTarget: XAmzTarget.Firehose20150804CreateDeliveryStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.createDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.CreateDeliveryStreamError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.createDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.CreateDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDeliveryStream(request: DeliveryStreams.DeleteDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.DeleteDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a Firehose stream and its data. You can delete a Firehose stream only if it is in one of the following states: ACTIVE, DELETING, CREATING_FAILED, or DELETING_FAILED. You can't delete a Firehose stream that is in the CREATING state. To check the state of a Firehose stream, use DescribeDeliveryStream. DeleteDeliveryStream is an asynchronous API. When an API request to DeleteDeliveryStream succeeds, the Firehose stream is marked for deletion, and it goes into the DELETING state.While the Firehose stream is in the DELETING state, the service might continue to accept records, but it doesn't make any guarantees with respect to delivering the data. Therefore, as a best practice, first stop any applications that are sending records before you delete a Firehose stream. Removal of a Firehose stream that is in the DELETING state is a low priority operation for the service. A stream may remain in the DELETING state for several minutes. Therefore, as a best practice, applications should not wait for streams in the DELETING state to be removed.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.deleteDeliveryStream({
    xAmzTarget: XAmzTargetDeleteDeliveryStream.Firehose20150804DeleteDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.DeleteDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .deleteDeliveryStream({ xAmzTarget: XAmzTargetDeleteDeliveryStream.Firehose20150804DeleteDeliveryStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDeliveryStream](src/models/xamz-target-delete-delivery-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.deleteDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.DeleteDeliveryStreamError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.deleteDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.DeleteDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDeliveryStream(request: DeliveryStreams.DescribeDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.DescribeDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the specified Firehose stream and its status. For example, after your Firehose stream is created, call DescribeDeliveryStream to see whether the Firehose stream is ACTIVE and therefore ready for data to be sent to it. If the status of a Firehose stream is CREATING_FAILED, this status doesn't change, and you can't invoke CreateDeliveryStream again on it. However, you can invoke the DeleteDeliveryStream operation to delete it. If the status is DELETING_FAILED, you can force deletion by invoking DeleteDeliveryStream again but with DeleteDeliveryStreamInput$AllowForceDelete set to true.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.describeDeliveryStream({
    xAmzTarget: XAmzTargetDescribeDeliveryStream.Firehose20150804DescribeDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.DescribeDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .describeDeliveryStream({
    xAmzTarget: XAmzTargetDescribeDeliveryStream.Firehose20150804DescribeDeliveryStream,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDeliveryStream](src/models/xamz-target-describe-delivery-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.describeDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.DescribeDeliveryStreamError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.describeDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.DescribeDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDeliveryStreams(request: DeliveryStreams.ListDeliveryStreamsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your Firehose streams in alphabetical order of their names. The number of Firehose streams might be too large to return using a single call to ListDeliveryStreams. You can limit the number of Firehose streams returned, using the Limit parameter. To determine whether there are more delivery streams to list, check the value of HasMoreDeliveryStreams in the output. If there are more Firehose streams to list, you can request them by calling this operation again and setting the ExclusiveStartDeliveryStreamName parameter to the name of the last Firehose stream returned in the last call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.listDeliveryStreams({
    xAmzTarget: XAmzTargetListDeliveryStreams.Firehose20150804ListDeliveryStreams,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .listDeliveryStreams({ xAmzTarget: XAmzTargetListDeliveryStreams.Firehose20150804ListDeliveryStreams })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListDeliveryStreams](src/models/xamz-target-list-delivery-streams.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.listDeliveryStreams(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.deliveryStreams.listDeliveryStreams(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRecord(request: DeliveryStreams.PutRecordRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.PutRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes a single data record into an Firehose stream. To write multiple data records into a Firehose stream, use PutRecordBatch. Applications using these operations are referred to as producers. By default, each Firehose stream can take in up to 2,000 transactions per second, 5,000 records per second, or 5 MB per second. If you use PutRecord and PutRecordBatch, the limits are an aggregate across these two operations for each Firehose stream. For more information about limits and how to request an increase, see Amazon Firehose Limits. Firehose accumulates and publishes a particular metric for a customer account in one minute intervals. It is possible that the bursts of incoming bytes/records ingested to a Firehose stream last only for a few seconds. Due to this, the actual spikes in the traffic might not be fully visible in the customer's 1 minute CloudWatch metrics. You must specify the name of the Firehose stream and the data record when using PutRecord. The data record consists of a data blob that can be up to 1,000 KiB in size, and any kind of data. For example, it can be a segment from a log file, geographic location data, website clickstream data, and so on. For multi record de

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.putRecord({ xAmzTarget: XAmzTargetPutRecord.Firehose20150804PutRecord });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.PutRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .putRecord({ xAmzTarget: XAmzTargetPutRecord.Firehose20150804PutRecord })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRecord](src/models/xamz-target-put-record.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.putRecord(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.PutRecordError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.putRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.PutRecordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putRecordBatch(request: DeliveryStreams.PutRecordBatchRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.PutRecordBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Writes multiple data records into a Firehose stream in a single call, which can achieve higher throughput per producer than when writing single records. To write single data records into a Firehose stream, use PutRecord. Applications using these operations are referred to as producers. Firehose accumulates and publishes a particular metric for a customer account in one minute intervals. It is possible that the bursts of incoming bytes/records ingested to a Firehose stream last only for a few seconds. Due to this, the actual spikes in the traffic might not be fully visible in the customer's 1 minute CloudWatch metrics. For information about service quota, see Amazon Firehose Quota. Each PutRecordBatch request supports up to 500 records. Each record in the request can be as large as 1,000 KB (before base64 encoding), up to a limit of 4 MB for the entire request. These limits cannot be changed. You must specify the name of the Firehose stream and the data record when using PutRecord. The data record consists of a data blob that can be up to 1,000 KB in size, and any kind of data. For example, it could be a segment from a log file, geographic location data, website clickstream data, an

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.putRecordBatch({
    xAmzTarget: XAmzTargetPutRecordBatch.Firehose20150804PutRecordBatch,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.PutRecordBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .putRecordBatch({ xAmzTarget: XAmzTargetPutRecordBatch.Firehose20150804PutRecordBatch })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutRecordBatch](src/models/xamz-target-put-record-batch.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.putRecordBatch(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.PutRecordBatchError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.putRecordBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.PutRecordBatchError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagDeliveryStream(request: DeliveryStreams.TagDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.TagDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or updates tags for the specified Firehose stream. A tag is a key-value pair that you can define and assign to Amazon Web Services resources. If you specify a tag that already exists, the tag value is replaced with the value that you specify in the request. Tags are metadata. For example, you can add friendly names and descriptions or other types of information that can help you distinguish the Firehose stream. For more information about tags, see Using Cost Allocation Tags in the Amazon Web Services Billing and Cost Management User Guide. Each Firehose stream can have up to 50 tags. This operation has a limit of five transactions per second per account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.tagDeliveryStream({
    xAmzTarget: XAmzTargetTagDeliveryStream.Firehose20150804TagDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.TagDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .tagDeliveryStream({ xAmzTarget: XAmzTargetTagDeliveryStream.Firehose20150804TagDeliveryStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTagDeliveryStream](src/models/xamz-target-tag-delivery-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.tagDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.TagDeliveryStreamError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.tagDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.TagDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagDeliveryStream(request: DeliveryStreams.UntagDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.UntagDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from the specified Firehose stream. Removed tags are deleted, and you can't recover them after this operation successfully completes. If you specify a tag that doesn't exist, the operation ignores it. This operation has a limit of five transactions per second per account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.untagDeliveryStream({
    xAmzTarget: XAmzTargetUntagDeliveryStream.Firehose20150804UntagDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.UntagDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .untagDeliveryStream({ xAmzTarget: XAmzTargetUntagDeliveryStream.Firehose20150804UntagDeliveryStream })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUntagDeliveryStream](src/models/xamz-target-untag-delivery-stream.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.untagDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.UntagDeliveryStreamError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.untagDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.UntagDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDestination(request: DeliveryStreams.UpdateDestinationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DeliveryStreams.UpdateDestinationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified destination of the specified Firehose stream. Use this operation to change the destination type (for example, to replace the Amazon S3 destination with Amazon Redshift) or change the parameters associated with a destination (for example, to change the bucket name of the Amazon S3 destination). The update might not occur immediately. The target Firehose stream remains active while the configurations are updated, so data writes to the Firehose stream can continue during this process. The updated configurations are usually effective within a few minutes. Switching between Amazon OpenSearch Service and other services is not supported. For an Amazon OpenSearch Service destination, you can only update to another Amazon OpenSearch Service destination. If the destination type is the same, Firehose merges the configuration parameters specified with the destination configuration that already exists on the delivery stream. If any of the parameters are not specified in the call, the existing values are retained. For example, in the Amazon S3 destination, if EncryptionConfiguration is not specified, then the existing EncryptionConfiguration is maintained on the destination

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.deliveryStreams.updateDestination({
    xAmzTarget: XAmzTargetUpdateDestination.Firehose20150804UpdateDestination,
  });
} catch (err) {
  // TODO: Handle 'err' of type DeliveryStreams.UpdateDestinationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deliveryStreams
  .updateDestination({ xAmzTarget: XAmzTargetUpdateDestination.Firehose20150804UpdateDestination })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDestination](src/models/xamz-target-update-destination.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deliveryStreams.updateDestination(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DeliveryStreams.UpdateDestinationError](src/resources/delivery-streams.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deliveryStreams.updateDestination(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DeliveryStreams.UpdateDestinationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>listTagsForDeliveryStream(request: Operations.ListTagsForDeliveryStreamRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTagsForDeliveryStreamError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags for the specified Firehose stream. This operation has a limit of five transactions per second per account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTagsForDeliveryStream({
    xAmzTarget: XAmzTargetAmazonKinesisFirehoseOperationsApi.Firehose20150804ListTagsForDeliveryStream,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTagsForDeliveryStreamError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listTagsForDeliveryStream({
    xAmzTarget: XAmzTargetAmazonKinesisFirehoseOperationsApi.Firehose20150804ListTagsForDeliveryStream,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAmazonKinesisFirehoseOperationsApi](src/models/xamz-target-amazon-kinesis-firehose-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTagsForDeliveryStream(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTagsForDeliveryStreamError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTagsForDeliveryStream(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTagsForDeliveryStreamError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDeliveryStreamEncryption(request: Operations.StartDeliveryStreamEncryptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartDeliveryStreamEncryptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables server-side encryption (SSE) for the Firehose stream. This operation is asynchronous. It returns immediately. When you invoke it, Firehose first sets the encryption status of the stream to ENABLING, and then to ENABLED. The encryption status of a Firehose stream is the Status property in DeliveryStreamEncryptionConfiguration. If the operation fails, the encryption status changes to ENABLING_FAILED. You can continue to read and write data to your Firehose stream while the encryption status is ENABLING, but the data is not encrypted. It can take up to 5 seconds after the encryption status changes to ENABLED before all records written to the Firehose stream are encrypted. To find out whether a record or a batch of records was encrypted, check the response elements PutRecordOutput$Encrypted and PutRecordBatchOutput$Encrypted, respectively. To check the encryption status of a Firehose stream, use DescribeDeliveryStream. Even if encryption is currently enabled for a Firehose stream, you can still invoke this operation on it to change the ARN of the CMK or both its type and ARN. If you invoke this method to change the CMK, and the old CMK is of type CUSTOMER_MANAGED_CMK, Firehose 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startDeliveryStreamEncryption({
    xAmzTarget: XAmzTargetStartDeliveryStreamEncryption.Firehose20150804StartDeliveryStreamEncryption,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartDeliveryStreamEncryptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startDeliveryStreamEncryption({
    xAmzTarget: XAmzTargetStartDeliveryStreamEncryption.Firehose20150804StartDeliveryStreamEncryption,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartDeliveryStreamEncryption](src/models/xamz-target-start-delivery-stream-encryption.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startDeliveryStreamEncryption(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartDeliveryStreamEncryptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startDeliveryStreamEncryption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartDeliveryStreamEncryptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDeliveryStreamEncryption(request: Operations.StopDeliveryStreamEncryptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StopDeliveryStreamEncryptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables server-side encryption (SSE) for the Firehose stream. This operation is asynchronous. It returns immediately. When you invoke it, Firehose first sets the encryption status of the stream to DISABLING, and then to DISABLED. You can continue to read and write data to your stream while its status is DISABLING. It can take up to 5 seconds after the encryption status changes to DISABLED before all records written to the Firehose stream are no longer subject to encryption. To find out whether a record or a batch of records was encrypted, check the response elements PutRecordOutput$Encrypted and PutRecordBatchOutput$Encrypted, respectively. To check the encryption state of a Firehose stream, use DescribeDeliveryStream. If SSE is enabled using a customer managed CMK and then you invoke StopDeliveryStreamEncryption, Firehose schedules the related KMS grant for retirement and then retires it after it ensures that it is finished delivering records to the destination. The StartDeliveryStreamEncryption and StopDeliveryStreamEncryption operations have a combined limit of 25 calls per Firehose stream per 24 hours. For example, you reach the limit if you call StartDeliveryStreamEncryption 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.stopDeliveryStreamEncryption({
    xAmzTarget: XAmzTargetStopDeliveryStreamEncryption.Firehose20150804StopDeliveryStreamEncryption,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StopDeliveryStreamEncryptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .stopDeliveryStreamEncryption({
    xAmzTarget: XAmzTargetStopDeliveryStreamEncryption.Firehose20150804StopDeliveryStreamEncryption,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopDeliveryStreamEncryption](src/models/xamz-target-stop-delivery-stream-encryption.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.stopDeliveryStreamEncryption(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StopDeliveryStreamEncryptionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.stopDeliveryStreamEncryption(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StopDeliveryStreamEncryptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonKinesisFirehoseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>


import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDeliveryStreamInput = {
  /** The name of the Firehose stream. */
  deliveryStreamName: string;
  /**
   * Set this to true if you want to delete the Firehose stream even if Firehose is unable to retire
   * the grant for the CMK. Firehose might be unable to retire the grant due to a customer error,
   * such as when the CMK or the grant are in an invalid state. If you force deletion, you can then
   * use the RevokeGrant operation to revoke the grant you gave to Firehose. If a failure to retire
   * the grant happens due to an Amazon Web Services KMS issue, Firehose keeps retrying the delete
   * operation. The default value is false.
   */
  allowForceDelete?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDeliveryStreamInputSchema: Schema<DeleteDeliveryStreamInput> =
  s.object<DeleteDeliveryStreamInput>(
    {
      deliveryStreamName: s.string(),
      allowForceDelete: s.optional(s.boolean()),
      _keysMap: {
        deliveryStreamName: "DeliveryStreamName",
        allowForceDelete: "AllowForceDelete",
      },
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failureDescriptionSchema, type FailureDescription } from "./failure-description.js";
import { requestedBySchema, type RequestedBy } from "./requested-by.js";
import { statusSchema, type Status } from "./status.js";

export type DatabaseSnapshotInfo = {
  /**
   * The identifier of the current snapshot of the table in source database endpoint. Amazon Data
   * Firehose is in preview release and is subject to change.
   */
  id: string;
  /**
   * The fully qualified name of the table in source database endpoint that Firehose reads. Amazon
   * Data Firehose is in preview release and is subject to change.
   */
  table: string;
  /**
   * The timestamp when the current snapshot is taken on the table. Amazon Data Firehose is in
   * preview release and is subject to change.
   */
  requestTimestamp: Date;
  /**
   * The principal that sent the request to take the current snapshot on the table. Amazon Data
   * Firehose is in preview release and is subject to change.
   */
  requestedBy: RequestedBy;
  /**
   * The status of the current snapshot of the table. Amazon Data Firehose is in preview release and
   * is subject to change.
   */
  status: Status;
  failureDescription?: FailureDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseSnapshotInfoSchema: Schema<DatabaseSnapshotInfo> = s.object<DatabaseSnapshotInfo>(
  {
    id: s.string(),
    table: s.string(),
    requestTimestamp: s.dateTime(),
    requestedBy: requestedBySchema,
    status: statusSchema,
    failureDescription: s.optional(s.lazy(() => failureDescriptionSchema)),
    _keysMap: {
      id: "Id",
      table: "Table",
      requestTimestamp: "RequestTimestamp",
      requestedBy: "RequestedBy",
      status: "Status",
      failureDescription: "FailureDescription",
    },
  },
  { additionalProperties: s.json() },
);

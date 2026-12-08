import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the current snapshot of the table. Amazon Data Firehose is in preview release and
 * is subject to change.
 */
export const Status = {
  InProgress: "IN_PROGRESS",
  Complete: "COMPLETE",
  Suspended: "SUSPENDED",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);

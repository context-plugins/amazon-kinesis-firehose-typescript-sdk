import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The principal that sent the request to take the current snapshot on the table. Amazon Data
 * Firehose is in preview release and is subject to change.
 */
export const RequestedBy = {
  User: "USER",
  Firehose: "FIREHOSE",
} as const;
export type RequestedBy = (typeof RequestedBy)[keyof typeof RequestedBy] | (string & {});

export const requestedBySchema: EnumSchema<RequestedBy> = s.enumOf<RequestedBy>(RequestedBy);

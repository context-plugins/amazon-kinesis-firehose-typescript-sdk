import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Firehose uses the content encoding to compress the body of a request before sending the request
 * to the destination. For more information, see Content-Encoding in MDN Web Docs, the official
 * Mozilla documentation.
 */
export const ContentEncoding = {
  None: "NONE",
  Gzip: "GZIP",
} as const;
export type ContentEncoding = (typeof ContentEncoding)[keyof typeof ContentEncoding] | (string & {});

export const contentEncodingSchema: EnumSchema<ContentEncoding> = s.enumOf<ContentEncoding>(ContentEncoding);

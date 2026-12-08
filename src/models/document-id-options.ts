import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultDocumentIdFormatSchema, type DefaultDocumentIdFormat } from "./default-document-id-format.js";

export type DocumentIdOptions = {
  /**
   * When the FIREHOSE_DEFAULT option is chosen, Firehose generates a unique document ID for each
   * record based on a unique internal identifier. The generated document ID is stable across
   * multiple delivery attempts, which helps prevent the same record from being indexed multiple
   * times with different document IDs. When the NO_DOCUMENT_ID option is chosen, Firehose does not
   * include any document IDs in the requests it sends to the Amazon OpenSearch Service. This causes
   * the Amazon OpenSearch Service domain to generate document IDs. In case of multiple delivery
   * attempts, this may cause the same record to
   */
  defaultDocumentIdFormat: DefaultDocumentIdFormat;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const documentIdOptionsSchema: Schema<DocumentIdOptions> = s.object<DocumentIdOptions>(
  {
    defaultDocumentIdFormat: defaultDocumentIdFormatSchema,
    _keysMap: {
      defaultDocumentIdFormat: "DefaultDocumentIdFormat",
    },
  },
  { additionalProperties: s.json() },
);

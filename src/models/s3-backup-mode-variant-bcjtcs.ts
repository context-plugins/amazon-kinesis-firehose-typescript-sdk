import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon S3 backup mode. */
export const S3BackupModeVariantBcjtcs = {
  FailedDocumentsOnly: "FailedDocumentsOnly",
  AllDocuments: "AllDocuments",
} as const;
export type S3BackupModeVariantBcjtcs =
  | (typeof S3BackupModeVariantBcjtcs)[keyof typeof S3BackupModeVariantBcjtcs]
  | (string & {});

export const s3BackupModeVariantBcjtcsSchema: EnumSchema<S3BackupModeVariantBcjtcs> =
  s.enumOf<S3BackupModeVariantBcjtcs>(S3BackupModeVariantBcjtcs);

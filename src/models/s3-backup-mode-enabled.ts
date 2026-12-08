import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Amazon S3 backup mode. */
export const S3BackupModeEnabled = {
  Disabled: "Disabled",
  Enabled: "Enabled",
} as const;
export type S3BackupModeEnabled =
  | (typeof S3BackupModeEnabled)[keyof typeof S3BackupModeEnabled]
  | (string & {});

export const s3BackupModeEnabledSchema: EnumSchema<S3BackupModeEnabled> =
  s.enumOf<S3BackupModeEnabled>(S3BackupModeEnabled);

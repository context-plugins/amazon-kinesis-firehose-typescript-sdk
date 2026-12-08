import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The Amazon S3 backup mode. After you create a Firehose stream, you can update it to enable Amazon
 * S3 backup if it is disabled. If backup is enabled, you can't update the Firehose stream to
 * disable it.
 */
export const S3BackupModeDisabled = {
  Disabled: "Disabled",
  Enabled: "Enabled",
} as const;
export type S3BackupModeDisabled =
  | (typeof S3BackupModeDisabled)[keyof typeof S3BackupModeDisabled]
  | (string & {});

export const s3BackupModeDisabledSchema: EnumSchema<S3BackupModeDisabled> =
  s.enumOf<S3BackupModeDisabled>(S3BackupModeDisabled);

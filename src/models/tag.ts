import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * A unique identifier for the tag. Maximum length: 128 characters. Valid characters: Unicode
   * letters, digits, white space, _ . / = + - % \@
   */
  key: string;
  /**
   * An optional string, which you can use to describe or define the tag. Maximum length: 256
   * characters. Valid characters: Unicode letters, digits, white space, _ . / = + - % \@
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.string(),
    value: s.optional(s.string()),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);

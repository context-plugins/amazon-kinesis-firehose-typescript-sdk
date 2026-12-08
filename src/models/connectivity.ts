import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of connectivity used to access the Amazon MSK cluster. */
export const Connectivity = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type Connectivity = (typeof Connectivity)[keyof typeof Connectivity] | (string & {});

export const connectivitySchema: EnumSchema<Connectivity> = s.enumOf<Connectivity>(Connectivity);

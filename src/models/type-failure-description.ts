import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of error that caused the failure. */
export const TypeFailureDescription = {
  VpcEndpointServiceNameNotFound: "VPC_ENDPOINT_SERVICE_NAME_NOT_FOUND",
  VpcInterfaceEndpointServiceAccessDenied: "VPC_INTERFACE_ENDPOINT_SERVICE_ACCESS_DENIED",
  RetireKmsGrantFailed: "RETIRE_KMS_GRANT_FAILED",
  CreateKmsGrantFailed: "CREATE_KMS_GRANT_FAILED",
  KmsAccessDenied: "KMS_ACCESS_DENIED",
  DisabledKmsKey: "DISABLED_KMS_KEY",
  InvalidKmsKey: "INVALID_KMS_KEY",
  KmsKeyNotFound: "KMS_KEY_NOT_FOUND",
  KmsOptInRequired: "KMS_OPT_IN_REQUIRED",
  CreateEniFailed: "CREATE_ENI_FAILED",
  DeleteEniFailed: "DELETE_ENI_FAILED",
  SubnetNotFound: "SUBNET_NOT_FOUND",
  SecurityGroupNotFound: "SECURITY_GROUP_NOT_FOUND",
  EniAccessDenied: "ENI_ACCESS_DENIED",
  SubnetAccessDenied: "SUBNET_ACCESS_DENIED",
  SecurityGroupAccessDenied: "SECURITY_GROUP_ACCESS_DENIED",
  UnknownError: "UNKNOWN_ERROR",
} as const;
export type TypeFailureDescription =
  | (typeof TypeFailureDescription)[keyof typeof TypeFailureDescription]
  | (string & {});

export const typeFailureDescriptionSchema: EnumSchema<TypeFailureDescription> =
  s.enumOf<TypeFailureDescription>(TypeFailureDescription);

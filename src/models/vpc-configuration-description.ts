import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcConfigurationDescription = {
  /**
   * The IDs of the subnets that Firehose uses to create ENIs in the VPC of the Amazon OpenSearch
   * Service destination. Make sure that the routing tables and inbound and outbound rules allow
   * traffic to flow from the subnets whose IDs are specified here to the subnets that have the
   * destination Amazon OpenSearch Service endpoints. Firehose creates at least one ENI in each of
   * the subnets that are specified here. Do not delete or modify these ENIs. The number of ENIs
   * that Firehose creates in the subnets specified here scales up and down automatically based on
   * throughput. To enable Firehose to scale up t
   */
  subnetIds: string[];
  /**
   * The ARN of the IAM role that the Firehose stream uses to create endpoints in the destination
   * VPC. You can use your existing Firehose delivery role or you can specify a new role. In either
   * case, make sure that the role trusts the Firehose service principal and that it grants the
   * following permissions: ec2:DescribeVpcs ec2:DescribeVpcAttribute ec2:DescribeSubnets
   * ec2:DescribeSecurityGroups ec2:DescribeNetworkInterfaces ec2:CreateNetworkInterface
   * ec2:CreateNetworkInterfacePermission ec2:DeleteNetworkInterface If you revoke these permissions
   * after you create the Firehose stream, Firehose can't sca
   */
  roleArn: string;
  /**
   * The IDs of the security groups that Firehose uses when it creates ENIs in the VPC of the Amazon
   * OpenSearch Service destination. You can use the same security group that the Amazon ES domain
   * uses or different ones. If you specify different security groups, ensure that they allow
   * outbound HTTPS traffic to the Amazon OpenSearch Service domain's security group. Also ensure
   * that the Amazon OpenSearch Service domain's security group allows HTTPS traffic from the
   * security groups specified here. If you use the same security group for both your Firehose
   * stream and the Amazon OpenSearch Service domain,
   */
  securityGroupIds: string[];
  /** The ID of the Amazon OpenSearch Service destination's VPC. */
  vpcId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcConfigurationDescriptionSchema: Schema<VpcConfigurationDescription> =
  s.object<VpcConfigurationDescription>(
    {
      subnetIds: s.array(s.string()),
      roleArn: s.string(),
      securityGroupIds: s.array(s.string()),
      vpcId: s.string(),
      _keysMap: {
        subnetIds: "SubnetIds",
        roleArn: "RoleARN",
        securityGroupIds: "SecurityGroupIds",
        vpcId: "VpcId",
      },
    },
    { additionalProperties: s.json() },
  );

import { pendingTranslation } from '../i18n/pending-translation';
import { Localized } from '../i18n/language';

const en = {
  diagramLabel: 'Architecture diagram of the Talos Kubernetes cluster on AWS',
  internetUsersTitle: 'Internet users',
  route53Sub: 'wildcard DNS + ACM TLS',
  applicationLoadBalancerTitle: 'Application Load Balancer',
  applicationLoadBalancerSub: ':80 redirect to :443',
  clusterAdminTitle: 'Cluster Admin',
  networkLoadBalancerTitle: 'Network Load Balancer',
  kubernetesApiEdge: 'Kubernetes API',
  vpcRegionLabel: 'AWS Region · VPC · 3 public subnets across 3 availability zones',
  workerAsgSub1: 'Spot t3.large · 0–5 nodes',
  workerAsgSub2: 'ephemeral · self-healing',
  controlPlaneTitle: 'Talos control plane',
  controlPlaneSub2: 'long-lived · KubeSpan',
  wireguardGatewayTitle: 'WireGuard gateway',
  wireguardGatewaySub1: 'EC2 + Elastic IP',
  wireguardGatewaySub2: 'site-to-site VPN',
  workerLifecycleTitle: 'WORKER LIFECYCLE',
  autoscalerAnnotation: 'Autoscaler adjusts desired capacity.',
  asgReplacesAnnotation: 'ASG replaces interrupted Spot workers.',
  clusterServicesTitle: 'CLUSTER SERVICES',
  traefikIngressChip: 'Traefik ingress',
  peeredNetworksLabel: 'Peered networks',
  onPremiseNetwork: 'On-premise network',
  remoteCloudRegion: 'Remote cloud region',
  encryptedOverlayRouting: 'encrypted overlay routing',
  rdsSub: 'automated snapshots',
  efsSub: 'shared storage',
  sqsSub: 'queues + DLQ',
  footnoteLine1: 'Provisioned with Terraform',
  footnoteLine2: 'Talos machine configs',
  footnoteLine3: 'generated and bootstrapped'
};

export type TalosArchitectureLabels = typeof en;

const zhTW: TalosArchitectureLabels = pendingTranslation(en);

export const TALOS_ARCHITECTURE_LABELS: Localized<TalosArchitectureLabels> = { en, 'zh-TW': zhTW };

import { pendingTranslation } from '../i18n/pending-translation';
import { Localized } from '../i18n/language';

const en = {
  diagramLabel: 'Architecture diagram of the WireGuard Control Plane',
  adminExperienceTitle: 'ADMIN EXPERIENCE',
  spaSub: 'Server · client · host UI',
  postgresSub: 'Desired state + job history',
  configGeneratorTitle: 'Config generator',
  configGeneratorSub1: 'WireGuard templates',
  configGeneratorSub2: 'Dynamic inventory',
  jobEngineTitle: 'Ansible job engine',
  jobEngineSub1: 'Execute · cancel · retry',
  jobEngineSub2: 'stdout · stderr · status',
  rolloutNote: 'Each rollout materializes a one-host inventory and temporary SSH key',
  managedInfrastructureTitle: 'MANAGED INFRASTRUCTURE',
  vpnHostTitle: 'Linux VPN host',
  vpnHostSub1: 'WireGuard interface',
  vpnHostSub2: 'Remote lifecycle target',
  peersTitle: 'WireGuard peers',
  peersSub1: 'Servers · clients',
  peersSub2: 'Site-to-site connectivity',
  statusNote: 'Status via verification playbook',
  ansibleOverSshEdge: 'Ansible over SSH',
  rolloutLifecycleTitle: 'ROLLOUT LIFECYCLE',
  desiredStateChip: 'Desired state',
  generateConfigChip: 'Generate config',
  executePlaybookChip: 'Execute playbook',
  persistResultChip: 'Persist result + allow retry'
};

export type WireGuardArchitectureLabels = typeof en;

const zhTW: WireGuardArchitectureLabels = pendingTranslation(en);

export const WIREGUARD_ARCHITECTURE_LABELS: Localized<WireGuardArchitectureLabels> = { en, 'zh-TW': zhTW };

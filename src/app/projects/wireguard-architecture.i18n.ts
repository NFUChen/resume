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

const zhTW: WireGuardArchitectureLabels = {
  diagramLabel: 'WireGuard 控制平面的架構圖',
  adminExperienceTitle: '管理者體驗',
  spaSub: '伺服器 · 用戶端 · 主機 UI',
  postgresSub: '期望狀態 + 作業紀錄',
  configGeneratorTitle: '設定產生器',
  configGeneratorSub1: 'WireGuard 範本',
  configGeneratorSub2: '動態主機清單',
  jobEngineTitle: 'Ansible 作業引擎',
  jobEngineSub1: '執行 · 取消 · 重試',
  jobEngineSub2: 'stdout · stderr · 狀態',
  rolloutNote: '每次部署都會產生單一主機清單與臨時 SSH 金鑰',
  managedInfrastructureTitle: '受管基礎架構',
  vpnHostTitle: 'Linux VPN 主機',
  vpnHostSub1: 'WireGuard 介面',
  vpnHostSub2: '遠端生命週期管理對象',
  peersTitle: 'WireGuard 節點',
  peersSub1: '伺服器 · 用戶端',
  peersSub2: '站對站連線',
  statusNote: '透過驗證 playbook 取得狀態',
  ansibleOverSshEdge: '透過 SSH 執行 Ansible',
  rolloutLifecycleTitle: '部署生命週期',
  desiredStateChip: '期望狀態',
  generateConfigChip: '產生設定',
  executePlaybookChip: '執行 playbook',
  persistResultChip: '保存結果 + 允許重試'
};

export const WIREGUARD_ARCHITECTURE_LABELS: Localized<WireGuardArchitectureLabels> = { en, 'zh-TW': zhTW };

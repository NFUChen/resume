import { Localized } from '../i18n/language';

const en = {
  badge: 'AVAILABLE FOR INFRASTRUCTURE & SRE ROLES',
  availability: 'Open to Taipei (Hybrid)',
  summaryHeading: 'Professional Summary',
  summary: 'Cloud Infrastructure Engineer with 4+ years of experience building and automating production infrastructure across AWS, Azure, Oracle Cloud, and Kubernetes environments. Supports AI infrastructure at Trend Micro through Ray/vLLM model-serving delivery, Helm-based CI/CD, and Prometheus observability for inference services. Brings hands-on Infrastructure-as-Code, deployment automation, cloud networking, and production reliability experience to AI/ML infrastructure operations.',
  focusHeading: 'Focus Areas',
  focusAreas: [
    'Production Kubernetes infrastructure and Helm-based application delivery',
    'Infrastructure as Code and deployment automation with Terraform and Ansible',
    'Multi-cloud operations across AWS, Microsoft Azure, and Oracle Cloud Infrastructure',
    'AI model-serving infrastructure with Ray and vLLM',
    'Prometheus observability, alerting, and production incident response',
    'Cloud networking, WireGuard VPN, and regional reliability engineering',
    'Open-source framework development through the PySpring project'
  ]
};

export type AboutMessages = typeof en;
const zhTW: AboutMessages = {
  badge: '開放基礎架構與 SRE 職缺',
  availability: '可接受台北（混合辦公）',
  summaryHeading: '專業摘要',
  summary: '雲端基礎架構工程師，具備 4 年以上經驗，專長於跨 AWS、Azure、Oracle Cloud 與 Kubernetes 環境建置並自動化正式環境基礎架構。在 Trend Micro 透過 Ray/vLLM 模型服務交付、以 Helm 為基礎的 CI/CD，以及推論服務的 Prometheus 可觀測性，支援 AI 基礎架構。具備基礎架構即程式碼、部署自動化、雲端網路與正式環境可靠性的實務經驗，可應用於 AI/ML 基礎架構維運。',
  focusHeading: '專長領域',
  focusAreas: [
    '以 Kubernetes 與 Helm 交付正式環境的基礎架構與應用程式',
    '以 Terraform 與 Ansible 實踐基礎架構即程式碼（Infrastructure as Code）與部署自動化',
    '橫跨 AWS、Microsoft Azure 與 Oracle Cloud Infrastructure 的多雲維運',
    '以 Ray 與 vLLM 建構 AI 模型服務基礎架構',
    'Prometheus 可觀測性、告警與正式環境事件應變',
    '雲端網路、WireGuard VPN 與跨區域可靠性工程',
    '透過 PySpring 專案開發開源框架'
  ]
};

export const ABOUT_MESSAGES: Localized<AboutMessages> = { en, 'zh-TW': zhTW };

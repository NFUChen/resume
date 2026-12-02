import { Localized } from '../i18n/language';

const en = {
  badge: 'AVAILABLE FOR INFRASTRUCTURE & SRE ROLES',
  availability: 'Open to Taipei (Hybrid)',
  summaryHeading: 'Professional Summary',
  summary: 'Cloud Infrastructure Engineer with 4+ years of experience building and automating production infrastructure across AWS, Azure, Oracle Cloud, and Kubernetes environments. Supports AI infrastructure at Trend Micro through vLLM model-serving delivery, Helm-based CI/CD, and Prometheus observability for inference services. Brings hands-on Infrastructure-as-Code, deployment automation, cloud networking, and production reliability experience to AI/ML infrastructure operations.',
  focusHeading: 'Focus Areas',
  focusAreas: [
    'Production Kubernetes infrastructure and Helm-based application delivery',
    'Infrastructure as Code and deployment automation with Terraform and Ansible',
    'Multi-cloud operations across AWS, Microsoft Azure, and Oracle Cloud Infrastructure',
    'AI model-serving infrastructure with vLLM',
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
  summary: '雲端基礎架構工程師，4 年以上經驗，主要在 AWS、Azure、OCI 與 Kubernetes 上建置和維運正式環境。在 Trend Micro 維運 AI 推論服務：用 vLLM 部署模型、用 Helm 建 CI/CD 流程、用 Prometheus 做監控。熟悉 Terraform、Ansible 與雲端網路。',
  focusHeading: '專長領域',
  focusAreas: [
    'Kubernetes、Helm：正式環境的服務部署與維運',
    'IaC 與部署自動化：Terraform、Ansible',
    '多雲維運：AWS、Azure、OCI',
    'AI 模型服務：vLLM',
    '監控與事故處理：Prometheus、告警',
    '網路：雲端網路、WireGuard VPN、PoP 故障偵測與多可用區上線',
    '開源：PySpring 作者與維護者'
  ]
};

export const ABOUT_MESSAGES: Localized<AboutMessages> = { en, 'zh-TW': zhTW };

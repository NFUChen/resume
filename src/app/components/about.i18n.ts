import { Localized } from '../i18n/language';
import { pendingTranslation } from '../i18n/pending-translation';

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
const zhTW: AboutMessages = pendingTranslation(en);

export const ABOUT_MESSAGES: Localized<AboutMessages> = { en, 'zh-TW': zhTW };

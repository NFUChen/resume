import { ResumeContent } from './resume.types';

export const RESUME_ZH_TW: ResumeContent = {
  profile: {
    name: 'William Chen',
    headline: '基礎架構 / SRE 工程師',
    focus: ['Kubernetes', 'Terraform', 'AI 基礎架構'],
    location: '台灣嘉義縣',
    availability: '開放台北混合辦公職缺',
    yearsOfExperience: '4+',
    linkedin: 'https://linkedin.com/in/william-chen-3258a6199',
    github: 'https://github.com/NFUChen',
    summary: '雲端基礎架構工程師，具備 4 年以上經驗，專長於跨 AWS、Azure、Oracle Cloud 與 Kubernetes 環境建置並自動化正式環境基礎架構。將 VPN 接入點（PoP）故障偵測時間的觀測上限縮短約 70%，並以可在 1 分鐘內完成的流程取代需耗時半天的人工多雲憑證輪替。在兩個月期限內為主權雲產品交付地端 Kubernetes 上的 LLM 推論服務，為 AI 模型部署建立各團隊、各模型的每日 GPU 成本報表，並曾建置涵蓋 60 條產線的工廠生產平台，每個作業日省下預估 63 人時的人工對帳工作。'
  },
  coreSkills: [
    { id: 'containers', title: '容器與編排', items: ['Kubernetes', 'Helm', 'Karpenter', 'Docker', 'Docker Compose'] },
    { id: 'infrastructure', title: '基礎架構與自動化', items: ['Terraform', 'Ansible', 'GitHub Actions', 'CI/CD', 'Linux'] },
    { id: 'cloud', title: '雲端平台', items: ['AWS', 'Microsoft Azure', 'Oracle Cloud Infrastructure'] },
    { id: 'ai', title: 'AI / ML 基礎架構', items: ['vLLM 模型服務', 'NVIDIA GPU Operator', 'Run:ai'] },
    { id: 'observability', title: '可觀測性', items: ['Prometheus', 'Grafana', 'OpenTelemetry'] },
    { id: 'networking', title: '網路與資安', items: ['WireGuard', 'VPN 技術'] },
    { id: 'programming', title: '程式語言', items: ['Python', 'Go', 'Java (Spring Boot)', 'TypeScript (Angular)'] }
  ],
  experience: [
    {
      period: '2024/09 - 至今',
      title: 'Trend Micro',
      role: '雲端基礎架構工程師',
      summary: '橫跨兩個團隊建置並自動化正式環境基礎架構：零信任網路存取 / 資安 SaaS 平台，以及支援 Trend AI 的 AI 基礎架構（vLLM 模型服務）。',
      teams: [
        {
          name: 'AI 基礎架構 / Trend AI',
          summary: '涵蓋 Kubernetes、Helm、容器映像檔、可觀測性與部署自動化的 AI 基礎架構交付流程。',
          achievementGroups: [
            { category: '地端 AI 交付', items: ['在 **兩個月期限** 內，於地端 Kubernetes 上交付 LLM 與 embedding 推論服務，支援 Sovereign and Private Cloud（SPC，主權與私有雲）產品，讓政府應用情境能在客戶自主控管的基礎架構中進行自代管推論'], techStack: ['Kubernetes', 'Helm', 'vLLM'] },
            { category: 'AI基礎設施CICD管線建置', items: ['整合 Helm chart CI/CD，並將具版本的 OCI Artifact 發布至 JFrog Artifactory，讓下游模型服務部署具備可追溯的建置版本與拉取參照'], techStack: ['Helm', 'GitHub Actions', 'JFrog Artifactory', 'OCI artifacts'] },
            { category: 'AI觀測站建置', items: ['開發以 Helm 為基礎的 vLLM 推論可觀測性與告警設計，將服務可用性、延遲劣化、GPU 故障與容量壓力訊號對應到依嚴重程度分級的升級路徑'], techStack: ['Prometheus', 'Alertmanager', 'Grafana', 'Helm', 'vLLM'] },
            { category: 'GPU 成本報表ETL管線建置', items: ['建置每日自動執行的 ETL 管線，整合叢集 GPU 使用量與 AWS 帳單，產出各團隊、各模型的 GPU 成本報表並發布至共用儀表板', '將原本合併在單一雲端帳單的 GPU 費用拆分到各團隊與各模型，讓管理層與產品團隊清楚掌握 **AI 模型部署** 的實際支出', '並列各模型的 **每 1M tokens 成本** 與商用 LLM API 的同量報價，作為自建或外購的決策依據', '從 GPU 使用量整理出容量規劃依據：評估 Savings Plan 承諾額度所需的常駐用量、可整併的閒置資源，以及因 GPU 不足而排隊等待的團隊'], techStack: ['Python', 'Kubernetes CronJob', 'Prometheus', 'AWS Cost Explorer', 'Amazon S3', 'Amazon Athena', 'Grafana', 'Terraform', 'Helm'] },
            { category: 'GPU 節點平台', items: ['將 AWS EKS 上的 Karpenter GPU node class 從 AL2023 預先內建 driver 的 AMI，重新規劃為由 NVIDIA GPU Operator 管理的 Ubuntu 24.04，以支援 Run:ai GPU 管理平台，使 driver 與 toolkit 升級不再需要重新製作 AMI', '將 Karpenter NodePool 與 EC2NodeClass 的 Helm chart 重構為以 map 驅動的通用模板，取代 dev、staging 與 production overlay 中各 pool 專屬的模板'], techStack: ['Karpenter', 'AWS EKS', 'Ubuntu 24.04', 'NVIDIA GPU Operator', 'Run:ai', 'Helm'] }
          ]
        },
        {
          name: '零信任網路存取 / 資安 SaaS 平台',
          summary: '為正式環境的資安 SaaS 服務進行雲原生基礎架構自動化、提升部署可靠性，並持續改善日常維運。',
          glossary: [
            {
              term: 'PoP 網路節點',
              definition: '接入點（PoP，Point of Presence）就像網路訊息附近的轉運站。當你在公司以外的地方工作時，它會在你的裝置與公司內部的應用程式之間安全地傳遞訊息，再把回應帶回來。'
            }
          ],
          achievementGroups: [
            { category: '可靠性工程', items: ['以 Azure Traffic Manager 端點健康監控與 Redis 協調機制取代過時的心跳檢查，將 [[PoP 網路節點]] 故障偵測時間的觀測上限縮短 **約 70%**，從 **約 5 分鐘** 降至 **約 90 秒**；視探測時間點而定，偵測往往更快', '將 [[PoP 網路節點]] 健康檢查與 IoT Hub 心跳傳遞解耦，消除因 IoT Hub 中斷而反覆觸發的一類誤報容錯移轉'], techStack: ['Azure Traffic Manager', 'Redis', 'Azure IoT Hub'] },
            { category: '資安自動化', items: ['自動化每季的 API 金鑰與憑證輪替，涵蓋 AWS、Azure 與 Oracle Cloud，以可在 **1 分鐘內** 完成的流程取代原本 **約 4 小時** 的人工更新與驗證作業'], techStack: ['AWS', 'Microsoft Azure', 'Oracle Cloud Infrastructure'] },
            { category: '基礎架構交付', items: ['主導泰國地區 [[PoP 網路節點]] 從 staging 到 production環境的上線，以本地路由取代經新加坡的跨境路由，在泰國區客戶環境連線測試中將實測往返時間縮短 **逾 80%**'] }
          ]
        }
      ]
    },
    {
      period: '2022/09 - 2024/08',
      title: 'SRAM',
      role: '後端 / DevOps 工程師 / 工業製造 MES 與工廠數位化平台',
      summary: '端到端建置橫跨 **兩座廠區** **60 條產線** 的工廠生產監控平台，涵蓋從 Raspberry Pi 邊緣用戶端、後端服務到即時產線儀表板。',
      achievementGroups: [
        { category: '業務成效', items: ['自動化班別層級的生產對帳，每個作業日省下 **預估 63 人時的人工對帳工作**；原流程為每位作業員每條產線每個班別耗時 30 分鐘，涵蓋 60 條產線、三個班別，長期平均開線率約 70%'] },
        { category: '端到端系統設計', items: ['端到端設計並建置整個平台，包含透過 MQTT 發布生產資料的 Raspberry Pi 邊緣用戶端、Spring Boot / Javalin 微服務，以及 PostgreSQL / MongoDB / Redis 資料儲存'], techStack: ['Raspberry Pi', 'MQTT', 'Spring Boot', 'Javalin', 'PostgreSQL', 'MongoDB', 'Redis'] },
        { category: '維運與自動化', items: ['以即時儀表板與現場聲響警報取代走到產線查看停機的做法，讓停線狀況無須人工巡線即可掌握', '將節拍時間（takt time）追蹤內建於儀表板，持續提供作業員生產節奏回饋', '使用 Ansible 與 Docker Compose 自動化 **60 個生產站點** 的佈建與部署'], techStack: ['Ansible', 'Docker Compose'] }
      ]
    },
    {
      period: '2020/09 - 2022/06',
      title: '國立虎尾科技大學',
      role: '工業工程與管理碩士',
      summary: '奠定工程管理的紮實學術基礎，培養系統性思考與問題解決能力。'
    },
    {
      period: '2015 - 2020',
      title: '國立虎尾科技大學',
      role: '工業工程與管理學士',
      summary: '完成工業工程與管理的大學部學業。'
    }
  ],
  projects: [
    {
      id: 'pyspring', title: 'PySpring 框架', period: '2023/10 - 至今', tooltip: '開源專案',
      overview: '受 Spring Boot 啟發的 Python Web 框架，著重開發者體驗與框架層級的設計。',
      architecture: '類別掃描 → IoC 容器 → FastAPI 路由與中介軟體 → 佇列化的行程內事件',
      technologies: ['Python', 'FastAPI', 'Pydantic', 'Uvicorn', 'OpenAPI', '依賴注入', '發布／訂閱'],
      features: ['以註解驅動的 IoC 容器，支援 singleton 與 prototype 範圍、限定詞與抽象型別解析', '宣告式 REST 控制器與請求對應，並由 FastAPI 產生 OpenAPI 文件', '行程內的發布／訂閱事件，以佇列搭配背景執行緒分派', '跨元件、工廠 Bean 與 Pydantic 驗證屬性的型別註解欄位注入', '可擴充的核心，具備生命週期掛鉤、有序中介軟體，以及透過 entry point 自動發現的 starter 模組'],
      description: '一項長期進行的框架層級設計實驗，驗證更好的抽象是否能具體改善團隊的開發體驗。',
      projectLink: 'https://pythonspring.github.io/pyspring-docs', buttonText: '檢視文件', githubUrl: 'https://github.com/PythonSpring/pyspring-core',
      architectureSummary: '掃描應用程式類別並註冊至 IoC 容器，由容器依型別註解解析元件、工廠 Bean 與經 Pydantic 驗證的屬性。控制器綁定至 FastAPI 路由，已發布的事件則由佇列交給背景工作執行緒分派。'
    },
    {
      id: 'talos-aws', title: 'AWS 上的 Talos Kubernetes 叢集', period: '2025/01 - 2025/03', tooltip: '雲原生基礎架構',
      overview: '以 Terraform 與 Talos Linux 在 AWS 上建置接近正式環境水準的 Kubernetes 叢集（VPC、運算與工作節點皆以程式碼管理）。',
      technologies: ['Terraform', 'Talos Linux', 'Kubernetes', 'AWS', 'WireGuard', 'Traefik'],
      architecture: '由 Terraform 驅動的 AWS Talos 叢集，搭配 WireGuard 站對站 VPN 與 ALB + Traefik 入口',
      features: ['以 Terraform 在 AWS EC2 上建置 Talos 控制平面（VPC、運算與工作節點皆以程式碼管理）', '以 Auto Scaling Group 中的 Spot Instances 作為工作節點，降低運算成本', '以 WireGuard 站對站 VPN 連接地端環境與 AWS VPC', '以 Application Load Balancer（ALB）搭配 Traefik Ingress Controller 作為叢集流量入口'],
      architectureSummary: '由 Terraform 建置的 AWS 基礎架構：公有 ALB 將工作負載流量導向 Traefik NodePort，專用 NLB 提供 Kubernetes API，工作節點以 Spot 執行個體支撐，並由 WireGuard 閘道串接地端與遠端網路。'
    },
    {
      id: 'wg-control-plane', title: 'WireGuard 控制平面', period: '2025/04 - 2025/06', tooltip: '個人副專案',
      overview: '建置集中式 WireGuard VPN 管理平台，統一伺服器佈建、設定部署與日常維運。',
      architecture: 'Angular SPA → Spring Boot API → PostgreSQL → Ansible 作業引擎 → 以 SSH 管理的 WireGuard 主機',
      features: ['WireGuard 伺服器與用戶端的生命週期管理（CRUD + 狀態監控）', '可動態產生 Ansible inventory 的自動化部署引擎', '追蹤受管 Linux 主機上的 Ansible 部署作業，包含狀態、輸出、取消與重試', '簡化的站對站 VPN 設定流程'],
      description: '集中式 WireGuard VPN 管理平台，負責產生設定、透過 SSH 執行 Ansible playbook，並追蹤受管 Linux 主機上的部署。',
      technologies: ['Kotlin', 'Spring Boot', 'Spring Security', 'Angular', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'WireGuard'],
      githubUrl: 'https://github.com/NFUChen/wg-control-plane',
      architectureSummary: '期望的 VPN 狀態儲存於 PostgreSQL，轉譯為 WireGuard 設定與每次部署專用的 Ansible inventory，再透過 SSH 套用至受管 Linux 主機。每次執行都會保存為一筆作業，包含狀態、輸出、取消與重試。'
    },
    {
      id: 'pgconsole-migration', title: 'pgconsole 結構遷移', period: '2026/05', tooltip: '開源 fork',
      overview: '擴充 pgconsole，加入由 pgschema 驅動、以 Git 為基礎的端到端 PostgreSQL 結構遷移流程，涵蓋遷移規劃、DDL 審閱、需權限的套用，以及執行期設定。',
      architecture: 'Git 結構儲存庫 → 遷移服務 → pgschema plan/apply → PostgreSQL，搭配 React 差異與進度介面',
      technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'pgschema', 'Docker', 'Helm', 'GitHub Actions'],
      features: ['建置遷移服務：從 Git 同步期望的 SQL 結構、呼叫 pgschema 與線上資料庫比對、將計畫儲存並設定 30 分鐘 TTL，且將套用進度與錯誤串流至介面', '實作 React 遷移面板，提供分組的結構差異、DDL 預覽、確認，以及需權限的套用操作', '以選用的 _pgconsole JSONB 中繼資料表與受權限控管的執行期結構來源管理，取代需重啟才生效的設定', '將整合容器化並支援 amd64/arm64、發布映像檔至 GHCR，並建立 Helm chart，具備由 ConfigMap 驅動的設定、Ingress、HPA，以及設定變更時自動滾動更新'],
      description: '整合 pgschema 至瀏覽器端 PostgreSQL 工作區的 pgconsole fork，將儲存於 Git 的結構檔轉為可審閱、可執行的資料庫遷移計畫。',
      githubUrl: 'https://github.com/NFUChen/pgconsole'
    },
    {
      id: 'pgschema', title: 'pgschema — 開源貢獻者', period: '2026/05', tooltip: '開源貢獻',
      overview: '貢獻於 PostgreSQL 的 Terraform 風格宣告式結構遷移 CLI，可依期望的 SQL 結構狀態產生並安全套用遷移計畫。',
      architecture: '期望的 SQL 結構 → 具 PostgreSQL 感知能力的差異引擎 → 審閱後的遷移計畫 → 安全套用',
      technologies: ['Go', 'PostgreSQL', 'Cobra CLI', 'GitHub Actions', 'CI/CD'],
      features: ['新增 apply 指令的副檔名驗證與完整的測試覆蓋，避免不支援的計畫輸入進入遷移執行（已合併 PR #434）', '將發布 CI 重構為 GitHub Actions matrix，同時測試 PostgreSQL 14–18，減少重複並提升失敗可見度（已合併 PR #432）', '透過上游 PR 探索並提出對 TOML 設定、多結構遷移、欄位更名偵測與 PostgreSQL 擴充套件的支援'],
      description: '對 pgschema 的開源貢獻。pgschema 是專注於 PostgreSQL 的 CLI，以宣告式的 dump、plan、apply 流程取代手寫的循序遷移檔。',
      githubUrl: 'https://github.com/pgplex/pgschema'
    }
  ]
};

export type PillarId =
  | 'data-engineering'
  | 'ai-governance'
  | 'lakebase'
  | 'enterprise-architecture';

export type CredentialType =
  | 'Academy Accreditation'
  | 'Knowledge Badge'
  | 'Partner Training';

export interface PillarMeta {
  id: PillarId;
  /** Architectural tier number: Layer 1 (Foundation) -> Layer 4 (Enterprise Architecture) */
  layerNumber: 1 | 2 | 3 | 4;
  code: 'L1' | 'L2' | 'L3' | 'L4';
  title: string;
  shortTitle: string;
  subtitle: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  coreTopics: string[];
}

export interface Credential {
  /** Stable identifier used for display ordering and search */
  id: string;
  /** Exact credential title from Databricks Partner Academy / Accredible */
  title: string;
  /** Compact label for concise display */
  shortLabel: string;
  pillarId: PillarId;
  /** Exact credential classification from Accredible */
  type: CredentialType;
  /** 1-2 crisp lines summarizing the technical takeaway */
  takeaway: string;
  /** Searchable technical keywords / capabilities */
  tags: string[];
  /** Individual unique Accredible verification URL */
  verifyUrl: string;
  /** Optional issue year or month (e.g. "2026") */
  issued?: string;
}

/**
 * Main Accredible wallet URL — used ONLY on the "Verify Wallet" button in the sidebar footer.
 */
export const ACCREDIBLE_WALLET_URL =
  'https://credentials.databricks.com/profile/vijayaragavangovindaraju675992/wallet';

/**
 * 4 Architectural Pillars ordered from Layer 1 (Foundation) to Layer 4 (Enterprise Architecture).
 */
export const PILLARS: PillarMeta[] = [
  {
    id: 'data-engineering',
    layerNumber: 1,
    code: 'L1',
    title: 'Data Engineering & Lakeflow',
    shortTitle: 'Data Engineering',
    subtitle: 'Spark Declarative Pipelines, Lakeflow Connect & Jobs, DABs, UC Metric Views, Optimization',
    accent: '#FF3621',
    accentSoft: 'rgba(255, 54, 33, 0.08)',
    accentBorder: 'rgba(255, 54, 33, 0.28)',
    accentText: '#C82514',
    coreTopics: ['Spark Declarative Pipelines', 'Lakeflow', 'DABs', 'Optimization'],
  },
  {
    id: 'ai-governance',
    layerNumber: 2,
    code: 'L2',
    title: 'AI & Governance',
    shortTitle: 'AI & Governance',
    subtitle: 'Unity Gateway, Data Governance, Privacy, Generative AI, Agent Bricks, MLOps',
    accent: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.08)',
    accentBorder: 'rgba(37, 99, 235, 0.28)',
    accentText: '#1D4ED8',
    coreTopics: ['Unity Gateway', 'Data Governance', 'AI Agents', 'MLOps'],
  },
  {
    id: 'lakebase',
    layerNumber: 3,
    code: 'L3',
    title: 'Lakebase & Operational DBs',
    shortTitle: 'Lakebase & Ops DBs',
    subtitle: 'Lakebase Foundations, App Integration, Agent Persistent Memory, Enterprise Architecture',
    accent: '#0D9488',
    accentSoft: 'rgba(13, 148, 136, 0.08)',
    accentBorder: 'rgba(13, 148, 136, 0.28)',
    accentText: '#0F766E',
    coreTopics: ['Lakebase', 'App Integration', 'Agent Memory', 'Operational DBs'],
  },
  {
    id: 'enterprise-architecture',
    layerNumber: 4,
    code: 'L4',
    title: 'Enterprise Architecture & Migration',
    shortTitle: 'Architecture & Migration',
    subtitle: 'Azure Databricks, EDW Expansion, Genie & Genie One, AI/BI, Partner Enablement',
    accent: '#4F46E5',
    accentSoft: 'rgba(79, 70, 229, 0.08)',
    accentBorder: 'rgba(79, 70, 229, 0.28)',
    accentText: '#4338CA',
    coreTopics: ['Azure Databricks', 'EDW Expansion', 'Genie', 'AI/BI'],
  },
];

export const PILLAR_MAP: Record<PillarId, PillarMeta> = PILLARS.reduce(
  (acc, pillar) => {
    acc[pillar.id] = pillar;
    return acc;
  },
  {} as Record<PillarId, PillarMeta>,
);

/**
 * ---------------------------------------------------------------------------
 * 50 Verified Databricks Partner Academy Credentials
 * ---------------------------------------------------------------------------
 * Every item carries its exact individual Accredible verification URL.
 *
 * Distribution: L1 (13) + L2 (17) + L3 (7) + L4 (13) = 50 credentials.
 */
export const CREDENTIALS: Credential[] = [
  // =========================================================================
  // LAYER 1: Data Engineering & Lakeflow (13)
  // =========================================================================
  {
    id: 'DE-01',
    title: 'Build Data Pipelines with Apache Spark Declarative Pipelines',
    shortLabel: 'Spark Declarative Pipelines',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Authored declarative batch and streaming SQL/Python pipelines with automated dependency resolution, checkpointing, and infrastructure orchestration.',
    tags: ['SDP', 'Lakeflow'],
    verifyUrl: 'https://credentials.databricks.com/0f530d18-3ccc-45b1-81fd-96e82bc87872',
  },
  {
    id: 'DE-02',
    title: 'Advanced Techniques with Apache Spark Declarative Pipelines',
    shortLabel: 'Advanced SDP',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Applied advanced declarative pipeline patterns including CDC handling, data quality expectations, parameterization, and production tuning.',
    tags: ['SDP', 'CDC & Expectations'],
    verifyUrl: 'https://credentials.databricks.com/04d8c129-2086-4e70-a204-17805468cb59',
  },
  {
    id: 'DE-03',
    title: 'Data Ingestion with Lakeflow Connect',
    shortLabel: 'Lakeflow Connect',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Configured managed ingestion connectors for enterprise SaaS and operational databases with incremental schema evolution into Delta tables.',
    tags: ['Lakeflow', 'Ingestion'],
    verifyUrl: 'https://credentials.databricks.com/8ea3d841-05ff-4a12-8db5-70dd7f3f1f74',
  },
  {
    id: 'DE-04',
    title: 'Deploy Workloads with Lakeflow Jobs',
    shortLabel: 'Lakeflow Jobs',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Orchestrated multi-task DAGs combining notebooks, SQL tasks, declarative pipelines, and conditional branching with automated retry and SLA alerting.',
    tags: ['Lakeflow', 'Orchestration'],
    verifyUrl: 'https://credentials.databricks.com/08421e15-82db-4be8-b9fc-9cd3431b8b02',
  },
  {
    id: 'DE-05',
    title: 'Building ETL Pipelines with SQL',
    shortLabel: 'SQL ETL Pipelines',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Designed repeatable Bronze-Silver-Gold SQL transformations using Delta Lake tables, materialized views, and incremental merge strategies.',
    tags: ['SQL', 'ETL'],
    verifyUrl: 'https://credentials.databricks.com/654cd1fc-09c7-4822-95df-da7af0f7dffc',
  },
  {
    id: 'DE-06',
    title: 'Data Modeling Strategies',
    shortLabel: 'Data Modeling',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Evaluated dimensional star schemas, Data Vault, and medallion modeling patterns tailored for analytical performance and lakehouse governance.',
    tags: ['Data Modeling', 'Medallion'],
    verifyUrl: 'https://credentials.databricks.com/8bf9e2e5-e63f-493e-b285-de0a2ba1658c',
  },
  {
    id: 'DE-07',
    title: 'Building Semantic Models in Databricks with UC Metric Views',
    shortLabel: 'UC Metric Views',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Centralized governed business KPIs and reusable metric definitions directly inside Unity Catalog using semantic metric views for BI and Genie.',
    tags: ['UC Metric Views', 'Semantic Layer'],
    verifyUrl: 'https://credentials.databricks.com/e59d7e1f-b072-410e-9ad9-55edd803b34b',
  },
  {
    id: 'DE-08',
    title: 'Automated Deployment with Declarative Automation Bundles',
    shortLabel: 'Automation Bundles',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Packaged Lakeflow jobs, pipelines, and SQL assets as version-controlled Declarative Automation Bundles deployed consistently across environments.',
    tags: ['DABs', 'CI/CD'],
    verifyUrl: 'https://credentials.databricks.com/6af2cd81-f678-406e-bef8-008b71b625c0',
  },
  {
    id: 'DE-09',
    title: 'DevOps Essentials for Data Engineering',
    shortLabel: 'DE DevOps',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Implemented Git workflows, automated testing, environment promotion, and infrastructure-as-code practices for reliable data engineering releases.',
    tags: ['DevOps', 'Git & CI/CD'],
    verifyUrl: 'https://credentials.databricks.com/f2cdf849-43ae-4d91-9ad9-6f3091684aac',
  },
  {
    id: 'DE-10',
    title: 'Databricks Performance Optimization',
    shortLabel: 'Performance Opt.',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Diagnosed shuffle spill, data skew, and query bottlenecks using the Query Profile, Photon, Liquid Clustering, and Predictive Optimization.',
    tags: ['Optimization', 'Photon'],
    verifyUrl: 'https://credentials.databricks.com/8f244a18-b5df-41f4-986f-26fcd139f02a',
  },
  {
    id: 'DE-11',
    title: 'SQL Analytics on Databricks',
    shortLabel: 'SQL Analytics',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Executed high-concurrency analytical queries, window aggregations, and dashboard datasets on serverless Databricks SQL Warehouses.',
    tags: ['Databricks SQL', 'Analytics'],
    verifyUrl: 'https://credentials.databricks.com/bd0c8fe0-1dc8-4538-ad25-e943c390b2cb',
  },
  {
    id: 'DE-12',
    title: 'Analytics Fundamentals',
    shortLabel: 'Analytics Fund.',
    pillarId: 'data-engineering',
    type: 'Academy Accreditation',
    takeaway:
      'Demonstrated foundational proficiency in lakehouse SQL analytics, BI querying, data exploration, and governed analytical workflows.',
    tags: ['Analytics', 'SQL'],
    verifyUrl: 'https://credentials.databricks.com/2e605371-a4f9-44e5-a476-39b44ffd827b',
  },
  {
    id: 'DE-13',
    title: 'Data Preparation for Machine Learning',
    shortLabel: 'Data Prep for ML',
    pillarId: 'data-engineering',
    type: 'Knowledge Badge',
    takeaway:
      'Built reproducible feature engineering, imputation, encoding, and data validation pipelines preparing lakehouse tables for model training.',
    tags: ['Feature Engineering', 'Data Prep'],
    verifyUrl: 'https://credentials.databricks.com/e97ddbf2-d5d8-410b-b551-a3e6d766ca9f',
  },

  // =========================================================================
  // LAYER 2: AI & Governance (17)
  // =========================================================================
  {
    id: 'GV-01',
    title: 'Unity Gateway: AI Governance Workshop',
    shortLabel: 'Unity Gateway',
    pillarId: 'ai-governance',
    type: 'Partner Training',
    takeaway:
      'Hands-on workshop covering centralized LLM governance, routing policies, rate limits, usage budgets, and payload auditing with Unity Gateway.',
    tags: ['Unity Gateway', 'AI Governance'],
    verifyUrl: 'https://credentials.databricks.com/15a58361-68be-4c83-b348-06c128caaefa',
  },
  {
    id: 'GV-02',
    title: 'Data Governance Fundamentals',
    shortLabel: 'Data Governance',
    pillarId: 'ai-governance',
    type: 'Academy Accreditation',
    takeaway:
      'Validated mastery of Unity Catalog architecture, three-level namespaces, centralized access controls, auditing, and end-to-end data lineage.',
    tags: ['Unity Catalog', 'Governance'],
    verifyUrl: 'https://credentials.databricks.com/2eb6c814-4940-41b7-8ad3-6f42b5b4cf0d',
  },
  {
    id: 'GV-03',
    title: 'Get Started with Data Governance on Databricks',
    shortLabel: 'Governance Start',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Configured Unity Catalog privileges, managed vs. external locations, discovery metadata, and workspace governance guardrails from scratch.',
    tags: ['Unity Catalog', 'Access Control'],
    verifyUrl: 'https://credentials.databricks.com/69b2f380-6d2a-4b83-8cd7-9d067914fc64',
  },
  {
    id: 'GV-04',
    title: 'AI Governance Foundations',
    shortLabel: 'AI Governance',
    pillarId: 'ai-governance',
    type: 'Partner Training',
    takeaway:
      'Established enterprise guardrails spanning model lineage, responsible AI controls, access policies, and regulatory compliance for Gen AI workloads.',
    tags: ['AI Governance', 'Compliance'],
    verifyUrl: 'https://credentials.databricks.com/ff811e93-7271-4914-b86d-0e7a974f29c2',
  },
  {
    id: 'GV-05',
    title: 'Databricks Data Privacy',
    shortLabel: 'Data Privacy',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Implemented row filters, dynamic column masking, PII tagging, and anonymization patterns to satisfy enterprise privacy and regulatory requirements.',
    tags: ['Privacy', 'PII Protection'],
    verifyUrl: 'https://credentials.databricks.com/7fcda7bd-5f8c-493a-947e-355b54cbfed0',
  },
  {
    id: 'GV-06',
    title: 'Generative AI Fundamentals',
    shortLabel: 'Gen AI Fund.',
    pillarId: 'ai-governance',
    type: 'Academy Accreditation',
    takeaway:
      'Covered core generative AI concepts, foundation model lifecycles, RAG grounding, evaluation criteria, and enterprise risk mitigation on Databricks.',
    tags: ['Generative AI', 'LLMs'],
    verifyUrl: 'https://credentials.databricks.com/e53189a1-664b-415e-bc8b-4e68362f94cb',
  },
  {
    id: 'GV-07',
    title: 'AI Agent Fundamentals',
    shortLabel: 'AI Agent Fund.',
    pillarId: 'ai-governance',
    type: 'Academy Accreditation',
    takeaway:
      'Mastered architectural fundamentals of compound AI systems, tool calling, reasoning loops, evaluation harnesses, and governed agent deployment.',
    tags: ['AI Agents', 'Mosaic AI'],
    verifyUrl: 'https://credentials.databricks.com/2cd4aca0-17ad-4e4e-a1ba-5c2067a93eb7',
  },
  {
    id: 'GV-08',
    title: 'Prompt Engineering Fundamentals',
    shortLabel: 'Prompt Eng.',
    pillarId: 'ai-governance',
    type: 'Academy Accreditation',
    takeaway:
      'Applied structured prompting techniques, few-shot examples, chain-of-thought reasoning, and systematic output evaluation for enterprise LLMs.',
    tags: ['Prompt Engineering', 'LLMs'],
    verifyUrl: 'https://credentials.databricks.com/c38d94d8-81d8-4aa3-8e53-262c98c49fe6',
  },
  {
    id: 'GV-09',
    title: 'Get Started with AI Agents on Databricks',
    shortLabel: 'AI Agents Start',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Built, traced, and tested tool-calling AI agents integrated with Unity Catalog functions, foundation model endpoints, and MLflow evaluation.',
    tags: ['AI Agents', 'MLflow'],
    verifyUrl: 'https://credentials.databricks.com/6319be29-ae65-464a-8ca5-22875e689383',
  },
  {
    id: 'GV-10',
    title: 'Building RAG Agents with Agent Bricks',
    shortLabel: 'Agent Bricks RAG',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Constructed grounded Retrieval-Augmented Generation agents using Agent Bricks, Vector Search indexes, and automated quality evaluation.',
    tags: ['Agent Bricks', 'RAG'],
    verifyUrl: 'https://credentials.databricks.com/cf476996-3979-4d40-a39e-4b38ddf270ba',
  },
  {
    id: 'GV-11',
    title: 'Building Agentic Applications on Databricks',
    shortLabel: 'Agentic Apps',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Designed multi-step agentic workflows combining retrieval tools, structured outputs, orchestration logic, and governed data access.',
    tags: ['Agentic AI', 'Orchestration'],
    verifyUrl: 'https://credentials.databricks.com/6d934db1-c271-4153-9d20-e5c9ab1e19fb',
  },
  {
    id: 'GV-12',
    title: 'Deploying and Monitoring Agent Applications on Databricks',
    shortLabel: 'Agent Ops',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Operationalized production AI agents with Model Serving endpoints, MLflow tracing, latency/cost telemetry, and automated quality monitoring.',
    tags: ['AgentOps', 'Monitoring'],
    verifyUrl: 'https://credentials.databricks.com/9989c2b4-5b85-43b7-94b5-39e434b8043e',
  },
  {
    id: 'GV-13',
    title: 'Machine Learning Model Development',
    shortLabel: 'ML Model Dev',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Trained, tuned, and tracked supervised machine learning models using MLflow experiments, cross-validation, and Unity Catalog lineage.',
    tags: ['Machine Learning', 'MLflow'],
    verifyUrl: 'https://credentials.databricks.com/9285e187-2db8-4dd1-8ce8-4c00cb3e2e3b',
  },
  {
    id: 'GV-14',
    title: 'Machine Learning Model Deployment',
    shortLabel: 'ML Deployment',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Deployed governed models from Unity Catalog Model Registry into batch scoring jobs and low-latency real-time serving endpoints.',
    tags: ['Model Serving', 'ML'],
    verifyUrl: 'https://credentials.databricks.com/0ea0801a-d944-4f6b-993b-d911fef15a72',
  },
  {
    id: 'GV-15',
    title: 'Machine Learning at Scale',
    shortLabel: 'ML at Scale',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Distributed feature computation, hyperparameter tuning, and parallelized model training across Spark clusters for large enterprise datasets.',
    tags: ['Distributed ML', 'Spark'],
    verifyUrl: 'https://credentials.databricks.com/4b2b1b91-2528-4fc2-858b-5eb05e437df2',
  },
  {
    id: 'GV-16',
    title: 'Machine Learning Operations',
    shortLabel: 'MLOps',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Standardized end-to-end ML lifecycles with reproducible pipelines, model versioning, alias promotions, and production health checks.',
    tags: ['MLOps', 'Model Registry'],
    verifyUrl: 'https://credentials.databricks.com/31a06091-b1ac-4ff1-ba64-9c0add4cf4fa',
  },
  {
    id: 'GV-17',
    title: 'Advanced Machine Learning Operations',
    shortLabel: 'Advanced MLOps',
    pillarId: 'ai-governance',
    type: 'Knowledge Badge',
    takeaway:
      'Implemented automated CI/CD model promotion, drift monitoring, retraining triggers, and multi-environment MLOps governance patterns.',
    tags: ['Advanced MLOps', 'Drift Detection'],
    verifyUrl: 'https://credentials.databricks.com/f02711fa-4c15-47eb-9baf-01cc0f84e670',
  },

  // =========================================================================
  // LAYER 3: Lakebase & Operational DBs (7)
  // =========================================================================
  {
    id: 'LB-01',
    title: 'Get Started with Lakebase',
    shortLabel: 'Lakebase Start',
    pillarId: 'lakebase',
    type: 'Knowledge Badge',
    takeaway:
      'Provisioned serverless Postgres-compatible OLTP Lakebase instances natively integrated with the Lakehouse and governed via Unity Catalog.',
    tags: ['Lakebase', 'Postgres'],
    verifyUrl: 'https://credentials.databricks.com/76588d8a-a7fc-480a-8a9a-3fac870dd0ec',
  },
  {
    id: 'LB-02',
    title: 'Lakebase App Integration and Management',
    shortLabel: 'Lakebase Apps',
    pillarId: 'lakebase',
    type: 'Knowledge Badge',
    takeaway:
      'Connected transactional applications and Databricks Apps to Lakebase with managed branching, synced tables, and operational lifecycle controls.',
    tags: ['Lakebase', 'App Integration'],
    verifyUrl: 'https://credentials.databricks.com/3173a8a1-815e-4924-a8d4-da1ab086509e',
  },
  {
    id: 'LB-03',
    title: 'Lakebase for Enterprise Architects',
    shortLabel: 'Lakebase Arch.',
    pillarId: 'lakebase',
    type: 'Partner Training',
    takeaway:
      'Evaluated decoupled OLTP storage, zero-copy branching, scale-to-zero sizing, security posture, and lakehouse sync patterns for enterprise designs.',
    tags: ['Lakebase', 'Architecture'],
    verifyUrl: 'https://credentials.databricks.com/65ef1cfe-a22b-4785-bdbe-086ffba9ed87',
  },
  {
    id: 'LB-04',
    title: 'Building Persistent Memory for AI Agents with Lakebase on Databricks',
    shortLabel: 'Agent Memory DB',
    pillarId: 'lakebase',
    type: 'Knowledge Badge',
    takeaway:
      'Persisted multi-turn AI agent conversation state, checkpoints, and long-term semantic memory reliably inside transactional Lakebase stores.',
    tags: ['Agent Memory', 'Lakebase'],
    verifyUrl: 'https://credentials.databricks.com/f98593e0-fede-4760-84be-67dc6b749a28',
  },
  {
    id: 'LB-05',
    title: 'Lakebase at Partner Tech Summit FY27',
    shortLabel: 'Lakebase Summit',
    pillarId: 'lakebase',
    type: 'Partner Training',
    takeaway:
      'Completed technical deep-dive enablement on Lakebase roadmap capabilities, operational-analytical convergence, and customer architecture patterns.',
    tags: ['Lakebase', 'Tech Summit FY27'],
    verifyUrl: 'https://credentials.databricks.com/1413167f-a6b0-4aea-8925-15204c198be5',
  },
  {
    id: 'LB-06',
    title: 'Lakebase & Apps: Go-to-Market Badge',
    shortLabel: 'Lakebase GTM',
    pillarId: 'lakebase',
    type: 'Partner Training',
    takeaway:
      'Aligned technical value propositions pairing Lakebase operational databases with Databricks Apps for modern data-intensive enterprise workloads.',
    tags: ['Lakebase', 'Databricks Apps'],
    verifyUrl: 'https://credentials.databricks.com/4ccbd8dd-b3a1-4aab-928a-6d32c6ee55ea',
  },
  {
    id: 'LB-07',
    title: 'Selling Lakebase',
    shortLabel: 'Selling Lakebase',
    pillarId: 'lakebase',
    type: 'Partner Training',
    takeaway:
      'Framed business outcomes, OLTP modernization use cases, and competitive differentiation for adopting Lakebase in enterprise accounts.',
    tags: ['Lakebase', 'Partner GTM'],
    verifyUrl: 'https://credentials.databricks.com/a1cc2a32-78f6-44ed-b429-532d4ae538b8',
  },

  // =========================================================================
  // LAYER 4: Enterprise Architecture & Migration (13)
  // =========================================================================
  {
    id: 'EA-01',
    title: 'Azure Databricks Foundations',
    shortLabel: 'Azure Databricks',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Established architectural foundations for Azure Databricks workspaces spanning Entra ID, ADLS Gen2, networking, security, and platform services.',
    tags: ['Azure Databricks', 'Foundations'],
    verifyUrl: 'https://credentials.databricks.com/6fb0daef-605a-413d-90de-f74bec55c18c',
  },
  {
    id: 'EA-02',
    title: 'Advantages of Expanding EDW with Data Intelligence',
    shortLabel: 'EDW Modernization',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Articulated architectural and TCO advantages of extending legacy enterprise data warehouses with the Databricks Data Intelligence Platform.',
    tags: ['EDW Migration', 'Data Intelligence'],
    verifyUrl: 'https://credentials.databricks.com/4365aa00-7505-42d3-bb98-0e41182ab791',
  },
  {
    id: 'EA-03',
    title: '2026 Data + AI Summit Product Announcement Enablement for Partners',
    shortLabel: 'DAIS 2026 Enablement',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Completed partner enablement covering the 2026 Data + AI Summit platform announcements, architecture implications, and enterprise adoption paths.',
    tags: ['Data + AI Summit', '2026 Roadmap'],
    verifyUrl: 'https://credentials.databricks.com/f02fa8f5-29c0-437d-a4f0-c64c0f7a8599',
    issued: '2026',
  },
  {
    id: 'EA-04',
    title: 'Selling & Winning for Partners: Gen AI & Agents',
    shortLabel: 'Gen AI & Agents GTM',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Equipped partner solution framing for enterprise Gen AI and agentic architectures, tying technical differentiation to measurable business ROI.',
    tags: ['Gen AI GTM', 'Partner Enablement'],
    verifyUrl: 'https://credentials.databricks.com/947e08c8-ce26-4a66-a242-446309600680',
  },
  {
    id: 'EA-05',
    title: 'Deal Ready',
    shortLabel: 'Deal Ready',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Completed Databricks partner readiness training covering discovery qualification, architecture positioning, and collaborative delivery alignment.',
    tags: ['Partner Readiness', 'Strategy'],
    verifyUrl: 'https://credentials.databricks.com/c0590493-8fb5-4323-9fcf-89c0f8d59b6a',
  },
  {
    id: 'EA-06',
    title: 'AI/BI for Data Analysts',
    shortLabel: 'AI/BI Analysts',
    pillarId: 'enterprise-architecture',
    type: 'Knowledge Badge',
    takeaway:
      'Built governed self-service AI/BI dashboards, semantic visualizations, and natural-language exploration workflows for enterprise stakeholders.',
    tags: ['AI/BI', 'Dashboards'],
    verifyUrl: 'https://credentials.databricks.com/3368dbae-c8ca-4bcc-b382-b81f82255c58',
  },
  {
    id: 'EA-07',
    title: 'Genie at Partner Tech Summit FY27',
    shortLabel: 'Genie Tech Summit',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Reviewed next-generation Genie architectural capabilities, enterprise grounding strategies, and deployment patterns from Partner Tech Summit FY27.',
    tags: ['Genie', 'Tech Summit FY27'],
    verifyUrl: 'https://credentials.databricks.com/4c418fbe-ea50-47cd-91d1-ae0cc8373b59',
  },
  {
    id: 'EA-08',
    title: 'Building Reliable Conversational Agents with Genie',
    shortLabel: 'Conversational Genie',
    pillarId: 'enterprise-architecture',
    type: 'Knowledge Badge',
    takeaway:
      'Engineered trustworthy Genie spaces using curated SQL instructions, certified metrics, and benchmark evaluations for accurate natural-language BI.',
    tags: ['Genie', 'Conversational AI'],
    verifyUrl: 'https://credentials.databricks.com/aa7933bc-60fd-4da4-8910-78d5a430e626',
  },
  {
    id: 'EA-09',
    title: 'Answering Business Questions with Databricks Genie',
    shortLabel: 'Genie Analytics',
    pillarId: 'enterprise-architecture',
    type: 'Knowledge Badge',
    takeaway:
      'Enabled business users to query governed lakehouse datasets with natural language, accelerating ad-hoc insight discovery and executive reporting.',
    tags: ['Genie', 'Self-Service BI'],
    verifyUrl: 'https://credentials.databricks.com/8592a024-7baf-4108-bddc-0efb5815738f',
  },
  {
    id: 'EA-10',
    title: 'Genie Code Foundations',
    shortLabel: 'Genie Code',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Mastered foundational patterns for Genie Code workflows accelerating SQL authoring, analytics development, and enterprise productivity.',
    tags: ['Genie Code', 'AI/BI'],
    verifyUrl: 'https://credentials.databricks.com/d01092f0-fad5-429b-888f-d439506ddf45',
  },
  {
    id: 'EA-11',
    title: 'Genie Ontology: From Fundamentals to Jumpstart',
    shortLabel: 'Genie Ontology',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Structured business ontologies and semantic metadata linking domain concepts to governed tables so Genie delivers consistent, context-aware answers.',
    tags: ['Genie Ontology', 'Semantics'],
    verifyUrl: 'https://credentials.databricks.com/0cc625e8-7c01-4921-8a94-6644c4604c49',
  },
  {
    id: 'EA-12',
    title: 'Genie One & Genie Agents Foundations',
    shortLabel: 'Genie One & Agents',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Explored unified business intelligence experiences combining Genie One portals with governed, multi-step Genie Agents across enterprise domains.',
    tags: ['Genie One', 'Genie Agents'],
    verifyUrl: 'https://credentials.databricks.com/c254458a-7a94-46b8-a6da-96612d882652',
  },
  {
    id: 'EA-13',
    title: 'Selling Genie',
    shortLabel: 'Selling Genie',
    pillarId: 'enterprise-architecture',
    type: 'Partner Training',
    takeaway:
      'Positioned Databricks Genie enterprise value, semantic governance differentiators, and adoption roadmaps for executive analytics modernization.',
    tags: ['Genie', 'Partner GTM'],
    verifyUrl: 'https://credentials.databricks.com/5c342c4a-2424-48c4-b91c-3383a4b340b5',
  },
];

export const TOTAL_CREDENTIALS_COUNT = CREDENTIALS.length;

import type { LogoKey } from './logos'

export const profile = {
  name: 'Durai Shanmugaraj',
  fullName: 'R Durai Shanmugaraj',
  role: 'Data Engineer III',
  company: 'Walmart Global Tech',
  location: 'Chennai, India',
  email: 'duraishanmugaraj.r@gmail.com',
  linkedin: 'https://www.linkedin.com/in/duraishanmugaraj/',
  github: 'https://github.com/duraishanmugaraj',
  leetcode: 'https://leetcode.com/u/durai1705/',
  resume: `${import.meta.env.BASE_URL}R_Durai_Shanmugaraj_Resume.pdf`,
  avatar: `${import.meta.env.BASE_URL}avatar.jpg`,
}

export type LedgerEntry = {
  what: string
  how: string
  where: 'Walmart' | 'Citi'
  result: string
  direction: 'down' | 'up'
}

export const ledger: LedgerEntry[] = [
  { what: 'Payment gaps found', how: 'Cross-system earnings reconciliation with end-to-end lineage', where: 'Walmart', result: '$2M+', direction: 'up' },
  { what: 'Cloud spend recovered', how: 'Cost-forensics agent on Google ADK that traces spend to query, Spark config and owner', where: 'Walmart', result: '$20K+', direction: 'up' },
  { what: 'Dataproc compute cost', how: 'Executor sizing and autoscaling on Serverless Spark batches', where: 'Walmart', result: '−50%', direction: 'down' },
  { what: 'BigQuery query latency', how: 'Partitioned models, external tables, materialized views over GCS', where: 'Walmart', result: '−35%', direction: 'down' },
  { what: 'Manual intervention', how: '10+ Airflow DAGs, legacy scheduler jobs migrated', where: 'Walmart', result: '−60%', direction: 'down' },
  { what: 'Legacy licensing', how: 'Oracle warehouse moved to AWS EMR for AML monitoring', where: 'Citi', result: '$50K / yr', direction: 'up' },
  { what: 'AML false positives', how: 'PySpark, Hive, Presto and S3 over 10M+ transactions a day, 5+ regions', where: 'Citi', result: '−15%', direction: 'down' },
  { what: 'Spark runtime, 1 TB / 3B rows', how: 'Spark job tuning on the AML batch workload', where: 'Citi', result: '−20%', direction: 'down' },
]

export type Role = {
  company: string
  logo: LogoKey
  title: string
  client?: string
  clientLogo?: LogoKey
  start: string
  end: string
  place: string
  points: string[]
  tools: LogoKey[]
}

export const roles: Role[] = [
  {
    company: 'Walmart Global Tech India',
    logo: 'walmart',
    title: 'Data Engineer III',
    start: 'May 2025',
    end: 'Present',
    place: 'Chennai, on-site',
    points: [
      'Built an AI cost-forensics agent on Google ADK that traces weekly GCP spend to the offending query, Spark config and owner. It feeds org-level cost dashboards and has driven $20K+ in savings. It won 1st place at the Data Org hackathon.',
      'Designed a cross-system earnings reconciliation framework with end-to-end lineage for Last Mile Delivery. It surfaced $2M+ in payment gaps and corrected driver payouts.',
      'Run 10+ Scala Spark pipelines at 500 GB a day with typed case-class models, including Kafka ingestion of 500K+ JSON events a day into Cloud Storage.',
      'Cut Dataproc Serverless compute cost in half with executor sizing and autoscaling, and BigQuery latency by 35% with partitioned models and materialized views.',
      'Built config-driven incremental ingestion from relational sources into BigQuery with backfill, MERGE-based dedup and SLA monitoring.',
    ],
    tools: ['scala', 'spark', 'kafka', 'bigquery', 'gcs', 'gcp', 'airflow', 'adk'],
  },
  {
    company: 'LTIMindtree',
    logo: 'ltimindtree',
    title: 'Data Engineer',
    client: 'Citi',
    clientLogo: 'citi',
    start: 'Oct 2022',
    end: 'May 2025',
    place: 'Chennai, hybrid',
    points: [
      'Migrated an Oracle data warehouse to AWS EMR for anti-money-laundering monitoring. Queries got 20% faster and Citi saved $50K a year in licensing.',
      'Built a risk-detection pipeline on PySpark, Hive, Presto and S3 that analyses 10M+ transactions a day across 5+ regions, cutting false positives by 15%.',
      'Wrote PySpark AML rules that flag 2K+ fraudulent transactions a month and publish structured JSON to S3 for the investigations team.',
      'Tuned Spark jobs over a 1 TB, 3-billion-row dataset to run 20% faster.',
    ],
    tools: ['pyspark', 'aws', 'hive', 'trino', 'hadoop', 'python', 'bash'],
  },
  {
    company: 'LTIMindtree',
    logo: 'ltimindtree',
    title: 'Graduate Engineering Trainee',
    start: 'Jun 2022',
    end: 'Sep 2022',
    place: 'Chennai',
    points: [
      'Trained on PySpark, Hive, Hadoop and HDFS, plus Shell scripting and Python for data processing. Part of the Best Project Team in the cohort.',
    ],
    tools: ['pyspark', 'hive', 'hadoop', 'bash'],
  },
]

export type StackGroup = { name: string; note: string; items: { key: LogoKey; label: string }[] }

export const stack: StackGroup[] = [
  {
    name: 'Languages',
    note: 'Scala for typed production pipelines, Python for everything around them.',
    items: [
      { key: 'python', label: 'Python' },
      { key: 'scala', label: 'Scala' },
      { key: 'sql', label: 'SQL' },
      { key: 'bash', label: 'Shell / Bash' },
      { key: 'linux', label: 'Linux' },
    ],
  },
  {
    name: 'Processing',
    note: 'Batch and streaming at hundreds of gigabytes a day.',
    items: [
      { key: 'spark', label: 'Apache Spark' },
      { key: 'pyspark', label: 'PySpark' },
      { key: 'kafka', label: 'Apache Kafka' },
      { key: 'hive', label: 'Apache Hive' },
      { key: 'trino', label: 'Presto / Trino' },
      { key: 'hadoop', label: 'Hadoop / HDFS' },
    ],
  },
  {
    name: 'Cloud',
    note: 'GCP day to day at Walmart, AWS for three years at Citi.',
    items: [
      { key: 'gcp', label: 'Google Cloud' },
      { key: 'bigquery', label: 'BigQuery' },
      { key: 'dataproc', label: 'Dataproc Serverless' },
      { key: 'gcs', label: 'Cloud Storage' },
      { key: 'aws', label: 'AWS S3 and EMR' },
      { key: 'databricks', label: 'Databricks' },
      { key: 'azure', label: 'Azure' },
    ],
  },
  {
    name: 'Orchestration and storage',
    note: 'Scheduling, lineage, and the databases pipelines start from.',
    items: [
      { key: 'airflow', label: 'Apache Airflow' },
      { key: 'postgres', label: 'PostgreSQL' },
      { key: 'sqlserver', label: 'SQL Server' },
      { key: 'git', label: 'Git' },
      { key: 'github', label: 'GitHub' },
      { key: 'jenkins', label: 'Jenkins' },
    ],
  },
  {
    name: 'AI',
    note: 'Agents that run on the data platform itself.',
    items: [
      { key: 'adk', label: 'Google ADK' },
      { key: 'gemini', label: 'Generative AI' },
      { key: 'agent', label: 'Agentic workflows' },
    ],
  },
]

export type Project = { name: string; summary: string; tools: LogoKey[]; href?: string }

export const projects: Project[] = [
  {
    name: 'SCD types 1–\u20603 in PySpark',
    summary: 'Slowly Changing Dimensions Type\u00a01, 2 and 3 in PySpark, with a salting module for skewed joins and a synthetic data generator.',
    tools: ['pyspark', 'python'],
    href: 'https://github.com/duraishanmugaraj/pyspark-scd',
  },
  {
    name: 'IPL analysis on Azure Databricks',
    summary: 'IPL match data through Azure Data Factory into Databricks, with profiling, processing and presentation layers.',
    tools: ['databricks', 'azure', 'pyspark'],
    href: 'https://github.com/duraishanmugaraj/ipl-analysis-azure-databricks',
  },
  {
    name: 'Olympics analytics on Azure',
    summary: 'Olympics dataset loaded with Data Factory, transformed in Databricks and served from Synapse.',
    tools: ['azure', 'databricks', 'pyspark'],
    href: 'https://github.com/duraishanmugaraj/azure-olympics-analytics',
  },
  {
    name: 'Job search agent',
    summary: 'Scrapes Tier-1 company career sites and job boards, scores each role against my résumé, and compiles a one-page LaTeX résumé tailored to the JD. Private.',
    tools: ['python', 'agent'],
  },
]

export type Credential = { title: string; issuer: string; logo: LogoKey; issued: string; expires?: string; id: string; href: string }

export const credentials: Credential[] = [
  {
    title: 'Databricks Certified Associate Developer for Apache Spark 3.0',
    issuer: 'Databricks',
    logo: 'databricks',
    issued: 'Aug 2022',
    id: '88b2c74b-cb79-42c5-addc-7c600be784b7',
    href: 'https://credentials.databricks.com/88b2c74b-cb79-42c5-addc-7c600be784b7',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    logo: 'aws',
    issued: 'Feb 2024',
    expires: 'Feb 2027',
    id: '42f289043a28493ea07f0f2eea396646',
    href: 'https://cp.certmetrics.com/amazon/en/public/verify/credential/42f289043a28493ea07f0f2eea396646',
  },
  {
    title: 'SQL (Advanced)',
    issuer: 'HackerRank',
    logo: 'hackerrank',
    issued: 'skills certification',
    id: '6d84e73322c6',
    href: 'https://www.hackerrank.com/certificates/6d84e73322c6',
  },
]

export type Award = { title: string; issuer: string; logo: LogoKey; date: string; why: string; href?: string }

export const awards: Award[] = [
  {
    title: 'Bravo Award, 1st place',
    issuer: 'Walmart Global Tech',
    logo: 'walmart',
    date: '2026',
    why: 'Data Org hackathon winner for the GCP cost-forensics AI agent.',
  },
  {
    title: 'Shooting Star (Team Contributor)',
    issuer: 'LTIMindtree',
    logo: 'ltimindtree',
    date: 'Mar 2024',
    why: 'Spark tuning that cut cluster cost by 30% and pipeline latency by 20%.',
    href: 'https://www.linkedin.com/in/duraishanmugaraj/details/honors/',
  },
  {
    title: 'Super Crew Spot Award',
    issuer: 'LTIMindtree',
    logo: 'ltimindtree',
    date: 'Feb 2024',
    why: 'Picked up AWS fast and moved 10+ legacy pipelines to EMR in three months.',
    href: 'https://www.linkedin.com/in/duraishanmugaraj/details/honors/',
  },
]

export const education = [
  { school: 'Panimalar Engineering College', degree: 'B.E., Computer Science and Engineering', years: '2019 – 2022', place: 'Chennai' },
  { school: 'Panimalar Polytechnic College', degree: 'Diploma, Computer Science and Engineering', years: '2016 – 2019', place: 'Chennai' },
]

export const leetcode = { solved: 210, easy: 152, medium: 55, hard: 3 }

export const logoName: Record<LogoKey, string> = {
  python: 'Python',
  scala: 'Scala',
  bash: 'Bash',
  linux: 'Linux',
  spark: 'Spark',
  pyspark: 'PySpark',
  kafka: 'Kafka',
  hive: 'Hive',
  trino: 'Presto',
  hadoop: 'Hadoop',
  gcp: 'GCP',
  bigquery: 'BigQuery',
  gcs: 'GCS',
  dataproc: 'Dataproc',
  aws: 'AWS',
  databricks: 'Databricks',
  azure: 'Azure',
  airflow: 'Airflow',
  postgres: 'PostgreSQL',
  sqlserver: 'SQL Server',
  git: 'Git',
  github: 'GitHub',
  jenkins: 'Jenkins',
  linkedin: 'LinkedIn',
  hackerrank: 'HackerRank',
  leetcode: 'LeetCode',
  gemini: 'GenAI',
  sql: 'SQL',
  adk: 'Google ADK',
  agent: 'Agents',
  walmart: 'Walmart',
  ltimindtree: 'LTIMindtree',
  citi: 'Citi',
  panimalar: 'Panimalar',
}

import type { SimpleIcon } from 'simple-icons'
import {
  siApachehive,
  siDatabricks,
  siGooglebigquery,
  siGooglecloudstorage,
  siGooglegemini,
  siHackerrank,
  siLeetcode,
  siLinux,
  siTrino,
} from 'simple-icons'
import airflow from 'devicon/icons/apacheairflow/apacheairflow-original.svg'
import aws from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg'
import azure from 'devicon/icons/azure/azure-original.svg'
import bash from 'devicon/icons/bash/bash-original.svg'
import git from 'devicon/icons/git/git-original.svg'
import github from 'devicon/icons/github/github-original.svg'
import gcp from 'devicon/icons/googlecloud/googlecloud-original.svg'
import hadoop from 'devicon/icons/hadoop/hadoop-original.svg'
import jenkins from 'devicon/icons/jenkins/jenkins-original.svg'
import kafka from 'devicon/icons/apachekafka/apachekafka-original.svg'
import linkedin from 'devicon/icons/linkedin/linkedin-original.svg'
import postgres from 'devicon/icons/postgresql/postgresql-original.svg'
import python from 'devicon/icons/python/python-original.svg'
import scala from 'devicon/icons/scala/scala-original.svg'
import spark from 'devicon/icons/apachespark/apachespark-original.svg'
import sqlserver from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg'

const PLATE = '#F3F5F9'

type Def = { plate?: string; body: React.ReactNode }

const img = (href: string, inset = 3): Def => ({
  body: <image href={href} x={inset} y={inset} width={24 - inset * 2} height={24 - inset * 2} />,
})

const si = (icon: SimpleIcon, fill = `#${icon.hex}`, plate?: string): Def => ({
  plate,
  body: (
    <g transform="translate(4.5 4.5) scale(0.625)">
      <path d={icon.path} fill={fill} />
    </g>
  ),
})

const walmartSpark = (
  <g transform="translate(12 12)" fill="#FFC220">
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <rect key={a} x={-1.35} y={-8.6} width={2.7} height={5.6} rx={1.35} transform={`rotate(${a})`} />
    ))}
  </g>
)

const defs = {
  python: img(python),
  scala: img(scala, 4),
  bash: img(bash),
  linux: si(siLinux, '#1B1B1B'),
  spark: img(spark),
  pyspark: {
    body: (
      <>
        <image href={spark} x={2} y={2} width={16} height={16} />
        <image href={python} x={12} y={12} width={10} height={10} />
      </>
    ),
  },
  kafka: img(kafka, 4),
  hive: si(siApachehive, '#1B1B1B'),
  trino: si(siTrino),
  hadoop: img(hadoop, 2),
  gcp: img(gcp),
  bigquery: si(siGooglebigquery),
  gcs: si(siGooglecloudstorage),
  dataproc: {
    body: (
      <g transform="translate(12 12)">
        <path d="M0 -8.5 L7.4 -4.25 L7.4 4.25 L0 8.5 L-7.4 4.25 L-7.4 -4.25 Z" fill="#4285F4" />
        <circle r={2.1} fill="#fff" />
        {[30, 150, 270].map((a) => (
          <rect key={a} x={-0.8} y={-6} width={1.6} height={3.2} rx={0.8} fill="#fff" transform={`rotate(${a})`} />
        ))}
      </g>
    ),
  },
  aws: img(aws, 2.5),
  databricks: si(siDatabricks, '#fff', '#FF3621'),
  azure: img(azure),
  airflow: img(airflow),
  postgres: img(postgres),
  sqlserver: img(sqlserver),
  git: img(git),
  github: img(github),
  jenkins: img(jenkins),
  linkedin: img(linkedin),
  hackerrank: si(siHackerrank, '#00EA64', '#0E141E'),
  leetcode: si(siLeetcode),
  gemini: si(siGooglegemini),
  sql: {
    body: (
      <g fill="none" stroke="#336791" strokeWidth={1.6}>
        <ellipse cx={12} cy={6.5} rx={6.5} ry={2.4} />
        <path d="M5.5 6.5v11c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4v-11" />
        <path d="M5.5 12c0 1.3 2.9 2.4 6.5 2.4s6.5-1.1 6.5-2.4" />
      </g>
    ),
  },
  adk: {
    body: (
      <g>
        <circle cx={12} cy={6.2} r={2.6} fill="#4285F4" />
        <circle cx={6} cy={16.8} r={2.6} fill="#EA4335" />
        <circle cx={18} cy={16.8} r={2.6} fill="#34A853" />
        <path d="M12 8.8 L6.9 14.6 M12 8.8 L17.1 14.6 M8.6 16.8 H15.4" stroke="#FBBC04" strokeWidth={1.5} />
      </g>
    ),
  },
  agent: {
    body: (
      <g fill="none" stroke="#0F1724" strokeWidth={1.5} strokeLinecap="round">
        <rect x={5} y={7.5} width={14} height={10.5} rx={3} />
        <path d="M12 7.5V4.5" />
        <circle cx={12} cy={3.8} r={1} fill="#0F1724" />
        <circle cx={9.3} cy={12.6} r={1.1} fill="#0F1724" stroke="none" />
        <circle cx={14.7} cy={12.6} r={1.1} fill="#0F1724" stroke="none" />
        <path d="M3 11.5v3M21 11.5v3" />
      </g>
    ),
  },
  walmart: { plate: '#0053E2', body: walmartSpark },
  ltimindtree: {
    plate: '#000',
    body: (
      <g fontFamily="'IBM Plex Sans', sans-serif" fontWeight={700} fill="#fff" textAnchor="middle">
        <text x={12} y={11.6} fontSize={7}>LTI</text>
        <text x={12} y={18} fontSize={4.6} fontWeight={500}>Mindtree</text>
      </g>
    ),
  },
  citi: {
    plate: '#fff',
    body: (
      <g>
        <path d="M10.2 9.6 Q15.2 4.6 21 9.4" fill="none" stroke="#E8292C" strokeWidth={1.3} strokeLinecap="round" />
        <text x={12} y={16.8} textAnchor="middle" fontFamily="'IBM Plex Sans', sans-serif" fontWeight={700} fontSize={9.5} fill="#056DAE">
          citi
        </text>
      </g>
    ),
  },
  panimalar: {
    plate: '#1B2F5E',
    body: (
      <g textAnchor="middle" fontFamily="'IBM Plex Sans', sans-serif">
        <circle cx={12} cy={12} r={8.2} fill="none" stroke="#E2B54A" strokeWidth={1} />
        <text x={12} y={15.2} fontSize={8.5} fontWeight={700} fill="#E2B54A">P</text>
      </g>
    ),
  },
} satisfies Record<string, Def>

export type LogoKey = keyof typeof defs

type Props = { k: LogoKey; size?: number; x?: number; y?: number; title?: string; radius?: number }

export function Logo({ k, size = 40, x, y, title, radius = 5 }: Props) {
  const def: Def = defs[k]
  return (
    <svg
      className="logo"
      width={size}
      height={size}
      x={x}
      y={y}
      viewBox="0 0 24 24"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width={24} height={24} rx={radius} fill={def.plate ?? PLATE} stroke="rgb(255 255 255 / 0.1)" strokeWidth={0.5} />
      {def.body}
    </svg>
  )
}

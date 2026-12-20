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
      <g fill="none" stroke="#0F1724" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.4 8.6A7 7 0 1 0 19 12" />
        <path d="M15.6 8.6h2.9V5.7" />
        <circle cx={12} cy={12} r={2.2} fill="#0F766E" stroke="none" />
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
      // Official Citi wordmark (Wikimedia Commons File:Citi.svg), fitted to the 24-unit plate.
      <g transform="translate(2.18 5.55) scale(0.159)">
        <g fill="#003B70">
          <path d="m38.400442,64.214842-0.213828,0.206921c-3.446638,3.511502-7.435859,5.372563-11.546423,5.372563-8.580217,0-14.808582-6.436766-14.808582-15.318118,0-8.86532,6.228365-15.311212,14.808582-15.311212,4.110564,0,8.099785,1.868707,11.546423,5.38958l0.213828,0.213088,5.518073-6.672297-0.147484-0.181026c-4.589023-5.422875-10.095258-8.06279-16.86448-8.06279-6.792652,0-13.002027,2.286003-17.4771072,6.408651-4.8622878,4.464475-7.4294475,10.760663-7.4294475,18.216006,0,7.451645,2.5671597,13.76337,7.4294475,18.229079,4.4750802,4.141638,10.6844552,6.415063,17.4771072,6.415063,6.769222,0,12.275457-2.638436,16.86448-8.063531l0.147484-0.168447-5.518073-6.67353z" />
          <path d="m49.494547,78.212262,9.748252,0,0-47.58753-9.748252,0,0,47.58753z" />
          <path d="m97.427357,67.864702c-2.600701,1.583604-5.021116,2.379722-7.194656,2.379722-3.149451,0-4.572746-1.662278-4.572746-5.364917v-25.250109h9.928044v-8.961259h-9.928044v-14.807103l-9.554648,5.113356v9.693747h-8.242583v8.961259h8.242583v26.860842c0,7.318218,4.334995,12.317631,10.806043,12.447604,4.393939,0.08607,7.042733-1.222785,8.651493-2.179705l0.09421-0.07004,2.346921-9.17558-0.576619,0.352186z" />
          <path d="m105.50125,78.212262,9.75466,0,0-47.58753-9.75466,0,0,47.58753z" />
        </g>
        <path
          d="M121.09485,22.1809c-8.92353-12.6397281-23.742961-20.1808984-38.820616-20.1808984-15.071489,0-29.893883,7.5411703-38.80261,20.1808984l-0.457003,0.650361h11.235917l0.124547-0.134906c7.647468-7.89311,17.63051-12.067303,27.899149-12.067303,10.269872,0,20.250946,4.174193,27.913206,12.067303l0.1243,0.134906h11.23247l-0.44936-0.650361z"
          fill="#D9261C"
        />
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
      <rect className="plate" width={24} height={24} rx={radius} fill={def.plate ?? PLATE} strokeWidth={0.5} />
      {def.body}
    </svg>
  )
}

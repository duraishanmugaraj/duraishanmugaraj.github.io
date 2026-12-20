import { Logo, type LogoKey } from "./logos";

const W = 160;
const H = 58;

type NodeId = "kafka" | "gcs" | "spark" | "bq" | "rdbms" | "agent" | "recon";

const nodes: { id: NodeId; logo: LogoKey; title: string; sub: string; out?: boolean }[] = [
  { id: "kafka", logo: "kafka", title: "Kafka", sub: "500K events/day" },
  { id: "gcs", logo: "gcs", title: "Cloud Storage", sub: "100 GB/day raw" },
  { id: "spark", logo: "spark", title: "Scala Spark", sub: "500 GB/day" },
  { id: "bq", logo: "bigquery", title: "BigQuery", sub: "partitioned, MVs" },
  { id: "rdbms", logo: "sql", title: "Relational DBs", sub: "incremental loads" },
  { id: "agent", logo: "adk", title: "Cost agent", sub: "$20K+ saved", out: true },
  { id: "recon", logo: "walmart", title: "Reconciliation", sub: "$2M+ gaps found", out: true },
];

type Layout = {
  key: string;
  width: number;
  height: number;
  at: Record<NodeId, [number, number]>;
  main: string;
  rdbms: string;
  toAgent: string;
  toRecon: string;
  control: string[];
  airflow: { x: number; w: number; text: string };
};

const wide: Layout = {
  key: "wide",
  width: 760,
  height: 380,
  at: {
    kafka: [90, 150],
    gcs: [283, 150],
    spark: [477, 150],
    bq: [670, 150],
    rdbms: [90, 320],
    agent: [477, 320],
    recon: [670, 320],
  },
  main: "M90 150 H670",
  rdbms: "M170 320 C 320 320 320 240 400 240 C 442 240 442 210 442 179",
  toAgent: "M630 179 C 630 245 532 240 532 291",
  toRecon: "M705 179 V291",
  control: ["M283 58 V121", "M477 58 V121", "M670 58 V121"],
  airflow: { x: 190, w: 560, text: "Airflow schedules every hop across 10+ DAGs" },
};

const tall: Layout = {
  key: "tall",
  width: 360,
  height: 530,
  at: {
    kafka: [90, 110],
    gcs: [90, 200],
    spark: [90, 290],
    bq: [90, 380],
    rdbms: [270, 200],
    agent: [90, 490],
    recon: [270, 490],
  },
  main: "M90 110 V380",
  rdbms: "M270 229 C 270 270 230 290 170 290",
  toAgent: "M90 409 V461",
  toRecon: "M170 380 C 240 380 270 400 270 461",
  control: [],
  airflow: { x: 10, w: 340, text: "Airflow schedules every hop, 10+ DAGs" },
};

function Packets({ path, n, dur, cls, delay }: { path: string; n: number; dur: number; cls: string; delay: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const begin = `${delay + (dur / n) * i}s`;
        return (
          <circle key={i} r={3.2} className={`packet ${cls}`} opacity={0}>
            <animateMotion dur={`${dur}s`} begin={begin} repeatCount="indefinite" path={path} />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.12;0.88;1"
              dur={`${dur}s`}
              begin={begin}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}
    </>
  );
}

function Graph({ l }: { l: Layout }) {
  return (
    <svg
      className={`dag-${l.key}`}
      viewBox={`0 0 ${l.width} ${l.height}`}
      role="img"
      aria-labelledby={`dag-title-${l.key} dag-desc-${l.key}`}
    >
      <title id={`dag-title-${l.key}`}>The Walmart earnings data platform I work on</title>
      <desc id={`dag-desc-${l.key}`}>
        Events arrive from Kafka into Cloud Storage, Scala Spark jobs on Dataproc process 500 GB a day into BigQuery,
        relational sources load incrementally, and two consumers read from BigQuery: a cost-forensics agent and the
        earnings reconciliation framework. Airflow schedules each step.
      </desc>

      <g className="ctl">
        {l.control.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g className="edges">
        <path d={l.main} pathLength={1} style={{ animationDelay: "0.3s" }} />
        <path d={l.rdbms} pathLength={1} style={{ animationDelay: "0.6s" }} />
        <path d={l.toAgent} pathLength={1} className="out" style={{ animationDelay: "1s" }} />
        <path d={l.toRecon} pathLength={1} className="out" style={{ animationDelay: "1s" }} />
      </g>

      <g aria-hidden="true">
        <Packets path={l.main} n={3} dur={5} cls="in" delay={1.6} />
        <Packets path={l.rdbms} n={1} dur={3.4} cls="in" delay={2} />
        <Packets path={l.toAgent} n={1} dur={2.4} cls="out" delay={2.4} />
        <Packets path={l.toRecon} n={1} dur={2.4} cls="out" delay={3.2} />
      </g>

      <g className="airflow" style={{ animationDelay: "0.1s" }}>
        <rect x={l.airflow.x} y={20} width={l.airflow.w} height={36} rx={8} />
        <Logo k="airflow" size={24} x={l.airflow.x + 8} y={26} radius={6} />
        <text x={l.airflow.x + 42} y={43}>
          {l.airflow.text}
        </text>
      </g>

      {nodes.map((n, i) => {
        const [x, y] = l.at[n.id];
        return (
          <g
            key={n.id}
            className={`node${n.out ? " node-out" : ""}`}
            transform={`translate(${x - W / 2} ${y - H / 2})`}
            style={{ animationDelay: `${0.15 + i * 0.08}s` }}
          >
            <rect width={W} height={H} rx={10} />
            <Logo k={n.logo} size={30} x={10} y={14} />
            <text className="t" x={48} y={25}>
              {n.title}
            </text>
            <text className="s" x={48} y={43}>
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function PipelineHero() {
  return (
    <figure className="dag">
      <Graph l={wide} />
      <Graph l={tall} />
      <figcaption>
        A typical week at Walmart: events in from Kafka, Scala Spark on Dataproc, models in BigQuery, and the two
        things that read from them.
      </figcaption>
    </figure>
  );
}

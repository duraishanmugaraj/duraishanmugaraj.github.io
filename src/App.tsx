import type { ReactNode } from 'react'
import { awards, credentials, education, ledger, leetcode, logoName, profile, projects, roles, stack } from './data'
import { Logo } from './logos'
import { CountUp } from './CountUp'
import { usePointerEffects, useScrollEffects, useSeenOnce } from './motion'
import { PipelineHero } from './PipelineHero'
import { ThemeToggle } from './ThemeToggle'

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-h`}>
      <div className="section-aside">
        <h2 id={`${id}-h`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
      <span className="nowrap">
        {'\u2060'}
        <svg className="ext" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M4.5 2.5h5v5M9.5 2.5 3 9" />
        </svg>
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const nav = [
  ['impact', 'Impact'],
  ['work', 'Work'],
  ['stack', 'Stack'],
  ['projects', 'Projects'],
  ['credentials', 'Credentials'],
  ['contact', 'Contact'],
]

const tools = [...new Set(roles.flatMap((r) => r.tools))]

function Marquee() {
  const row = (
    <ul>
      {tools.map((t) => (
        <li key={t}>
          <Logo k={t} size={28} />
          {logoName[t]}
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  )
}

const employers = [...new Set(ledger.map((e) => e.where))]

function Ledger() {
  const [ref, seen] = useSeenOnce<HTMLTableElement>()
  return (
    <table className="ledger" ref={ref}>
      <thead>
        <tr>
          <th scope="col">Entry</th>
          <th scope="col" className="num">
            Result
          </th>
        </tr>
      </thead>
      {employers.map((where) => (
        <tbody key={where}>
          <tr className="group">
            <th colSpan={2} scope="rowgroup">
              <Logo k={where === 'Walmart' ? 'walmart' : 'citi'} size={22} />
              {where}
            </th>
          </tr>
          {ledger.map((e, i) =>
            e.where === where ? (
              <tr key={e.what}>
                <th scope="row">
                  <span className="what">{e.what}</span>
                  <span className="how">{e.how}</span>
                </th>
                <td className={`num ${e.direction}`}>
                  <CountUp value={e.result} run={seen} delay={i * 70} />
                </td>
              </tr>
            ) : null,
          )}
        </tbody>
      ))}
    </table>
  )
}

export default function App() {
  useScrollEffects()
  usePointerEffects()
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="top">
        <a href="#main" className="mark" aria-label="Durai Shanmugaraj, back to top">
          DS
        </a>
        <nav aria-label="Sections">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <a className="btn btn-quiet" href={profile.resume} download>
          Résumé
        </a>
      </header>

      <main id="main">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true" />
          <h1>
            <span className="name">
              <span className="given">Durai</span> <span className="sur">Shanmugaraj</span>
            </span>
            <span className="sr-only">, </span>
            <span className="title-tag">Data Engineer</span>
          </h1>
          <div className="hero-copy">
            <p className="lead">
              Four and a half years building Spark and Kafka pipelines on GCP and AWS, out of Chennai. I reconcile
              money across systems and write agents that find where the cloud bill goes.
            </p>
            <p className="now">
              <Logo k="walmart" size={22} title="Walmart" />
              <span>
                {profile.role} at {profile.company} <span className="nowrap">since {roles[0].start}</span>
              </span>
            </p>
            <div className="cta">
              <a className="btn" href={`mailto:${profile.email}`}>
                Email me
              </a>
              <External href={profile.linkedin} className="btn btn-ghost">
                LinkedIn
              </External>
            </div>
          </div>
          <PipelineHero />
        </section>

        <div className="employers">
          <p>Shipped production pipelines for</p>
          <ul>
            <li>
              <Logo k="walmart" size={36} />
              <span>
                Walmart <small>Global Tech</small>
              </span>
            </li>
            <li>
              <Logo k="citi" size={36} />
              <span>
                Citi <small>via LTIMindtree</small>
              </span>
            </li>
          </ul>
        </div>

        <Marquee />

        <Section
          id="impact"
          title="Impact, reconciled"
          intro="Reconciliation is half my job, so here is my own ledger. Every line is a production change with a measured result."
        >
          <Ledger />
        </Section>

        <Section id="work" title="Where I’ve worked" intro="Four and a half years, two companies, one bank as a client. Newest first.">
          <ol className="timeline">
            {roles.map((r) => (
              <li key={r.title} className="role">
                <div className="role-head">
                  <Logo k={r.logo} size={48} title={r.company} />
                  <div>
                    <h3>{r.title}</h3>
                    <p className="org">
                      {r.company}
                      {r.client && (
                        <>
                          {' '}
                          for <Logo k={r.clientLogo!} size={20} /> {r.client}
                        </>
                      )}
                    </p>
                    <p className="when">
                      <time>{r.start}</time> to <time>{r.end}</time>, {r.place}
                    </p>
                  </div>
                </div>
                <ul className="points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <ul className="tools" aria-label="Tools used">
                  {r.tools.map((t) => (
                    <li key={t}>
                      <Logo k={t} size={20} />
                      {logoName[t]}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="stack" title="What I build with" intro="The tools I reach for, grouped by the job they do in a pipeline.">
          <div className="stack">
            {stack.map((g) => (
              <div key={g.name} className="stack-group">
                <div className="stack-label">
                  <h3>{g.name}</h3>
                  <p>{g.note}</p>
                </div>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.label}>
                      <Logo k={it.key} size={40} />
                      <span>{it.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Side projects" intro="Things I built to learn a pattern properly before needing it at work.">
          <ul className="projects">
            {projects.map((p) => (
              <li key={p.name} data-tilt={p.href ? '2' : undefined}>
                <div className="proj-tools">
                  {p.tools.map((t) => (
                    <Logo key={t} k={t} size={28} title={logoName[t]} />
                  ))}
                </div>
                <h3>{p.href ? <External href={p.href}>{p.name}</External> : p.name}</h3>
                <p>{p.summary}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="credentials" title="Credentials" intro="Each certification links to the issuer’s own verification page.">
          <ul className="certs">
            {credentials.map((c) => (
              <li key={c.id}>
                <Logo k={c.logo} size={52} title={c.issuer} />
                <div>
                  <h3>{c.title}</h3>
                  <p className="meta">
                    {c.issuer}, {c.issued}
                    {c.expires && <>, valid until {c.expires}</>}
                  </p>
                  <p className="cred-id">
                    <span className="sr-only">Credential ID </span>
                    <code>{c.id}</code>
                  </p>
                  <External href={c.href} className="verify">
                    Verify credential
                  </External>
                </div>
              </li>
            ))}
          </ul>

          <p className="lc">
            <Logo k="leetcode" size={28} />
            <span>
              <External href={profile.leetcode}>{leetcode.solved} problems solved on LeetCode</External>
              <span className="lc-split">
                {leetcode.easy} easy, {leetcode.medium} medium, {leetcode.hard} hard
              </span>
            </span>
          </p>
        </Section>

        <Section id="recognition" title="Awards and education">
          <ul className="awards">
            {awards.map((a) => (
              <li key={a.title}>
                <Logo k={a.logo} size={36} title={a.issuer} />
                <div>
                  <p className="award-title">
                    {a.href ? <External href={a.href}>{a.title}</External> : a.title}
                  </p>
                  <p className="meta">
                    {a.issuer}, {a.date}
                  </p>
                  <p>{a.why}</p>
                </div>
              </li>
            ))}
          </ul>

          <h3 className="sub-h">Education</h3>
          <ul className="edu">
            {education.map((e) => (
              <li key={e.school}>
                <Logo k="panimalar" size={36} />
                <div>
                  <p className="award-title">{e.degree}</p>
                  <p className="meta">
                    {e.school}, {e.place}, {e.years}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <section id="contact" className="contact" aria-labelledby="contact-h">
          <img src={profile.avatar} alt="Portrait of Durai Shanmugaraj" width={168} height={168} />
          <div>
            <h2 id="contact-h">Let’s talk data platforms</h2>
            <p>
              I’m open to senior data engineering conversations with product teams, especially work that mixes
              pipelines with agents. Email is the fastest way to reach me.
            </p>
            <a className="email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-links">
              <External href={profile.linkedin}>LinkedIn</External>
              <External href={profile.github}>GitHub</External>
              <External href={profile.leetcode}>LeetCode</External>
              <a href={profile.resume} download>
                Résumé (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>
          {profile.fullName}, {profile.location}
        </p>
      </footer>
    </>
  )
}

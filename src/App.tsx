import React, { useEffect, useState } from "react"

const C = {
  ink: "#172033",
  navy: "#24314D",
  blue: "#2356D8",
  purple: "#6C4AD0",
  teal: "#0E8C83",
  orange: "#E06B2D",
  muted: "#657086",
  pale: "#F3F6FA",
  line: "#DCE2EA",
  white: "#FFFFFF",
}

const TOTAL = 10

const sources = {
  fs: "https://media-003-ca.cdn.govstack.com/cornwall-ca/media/1hlkwzoe/2024-financial-statements.pdf",
  budget:
    "https://media-003-ca.cdn.govstack.com/cornwall-ca/media/pi0phm4c/2026-general-taxation-budget-book.pdf",
  needs:
    "https://media-003-ca.cdn.govstack.com/cornwall-ca/media/hwilj0vo/city-of-cornwall-housing-needs-assessment-june-16-2025.pdf",
  enumeration:
    "https://media-003-ca.cdn.govstack.com/cornwall-ca/media/gjohsyoh/enumeration-results-2021.pdf",
  report:
    "https://media-003-ca.cdn.govstack.com/cornwall-ca/media/txbenoib/2023-annual-housing-report-final.pdf",
  plans:
    "https://www.cornwall.ca/en/recreation-community-supports/housing-and-rental-supports/homelessness/housing-plans-and-studies/",
}

type IconName = "home" | "people" | "chart" | "shield" | "clock" | "check" | "arrow" | "wallet" | "building" | "heart" | "document" | "target"

function Icon({ name, size = 20 }: { name: IconName size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v11h14V9M9 20v-7h6v7" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21c.5-5 3-7 7-7s6.5 2 7 7M16 4c3 0 5 2 5 5s-2 5-5 5M18 15c2.5.8 3.8 2.8 4 6" />
      </>
    ),
    chart: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
      </>
    ),
    shield: (
      <>
        <path d="M12 2 4 5v6c0 5.5 3.5 9 8 11 4.5-2 8-5.5 8-11V5l-8-3Z" />
        <path d="m8.5 12 2.3 2.3 4.8-5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: <path d="m4 12 5 5L20 6" />,
    arrow: (
      <>
        <path d="M4 12h16M14 6l6 6-6 6" />
      </>
    ),
    wallet: (
      <>
        <path d="M3 6h16v13H3zM3 8V5c0-1 1-2 2-2h12" />
        <path d="M15 12h6v4h-6z" />
      </>
    ),
    building: (
      <>
        <path d="M4 21V5l8-3 8 3v16M8 8h2M14 8h2M8 12h2M14 12h2M9 21v-5h6v5" />
      </>
    ),
    heart: (
      <path d="M20.8 5.7c-2-2-5.2-2-7.2 0L12 7.3l-1.6-1.6a5.1 5.1 0 0 0-7.2 7.2L12 21l8.8-8.1c2-2 2-5.2 0-7.2Z" />
    ),
    document: (
      <>
        <path d="M6 2h9l4 4v16H6zM15 2v5h5M9 12h7M9 16h7" />
      </>
    ),
    target: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function Page({
  number,
  title,
  kicker,
  children,
  dark = false,
}: {
  number: number
  title?: string
  kicker?: string
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <section
      className={`page ${dark ? "page-dark" : ""}`}
      id={`page-${number - 1}`}
    >
      {number > 1 && (
        <header className="page-header">
          <div className="brand-mini">
            <span className="brand-mark">P</span>
            <span>Parisien Manor</span>
          </div>
          <span>Feasibility & implementation proposal</span>
        </header>
      )}
      {(title || kicker) && (
        <div className="title-block">
          {kicker && <div className="kicker">{kicker}</div>}
          {title && <h2>{title}</h2>}
        </div>
      )}
      {children}
      <footer className="page-footer">
        <span>
          Prepared for the City of Cornwall & Cornwall–SDG Human Services
        </span>
        <span>
          {String(number).padStart(2, "0")} / {TOTAL}
        </span>
      </footer>
    </section>
  )
}

function Stat({
  value,
  label,
  note,
  color = C.blue,
  icon,
}: {
  value: string
  label: string
  note?: string
  color?: string
  icon: IconName
}) {
  return (
    <article className="stat">
      <div className="icon-box" style={{ color, background: `${color}12` }}>
        <Icon name={icon} />
      </div>
      <strong style={{ color }}>{value}</strong>
      <b>{label}</b>
      {note && <small>{note}</small>}
    </article>
  )
}

function Card({
  title,
  children,
  icon,
  accent = C.blue,
}: {
  title: string
  children: React.ReactNode
  icon?: IconName
  accent?: string
}) {
  return (
    <article className="card" style={{ borderTopColor: accent }}>
      {icon && (
        <div
          className="icon-box"
          style={{ color: accent, background: `${accent}12` }}
        >
          <Icon name={icon} />
        </div>
      )}
      <h3>{title}</h3>
      <div className="card-copy">{children}</div>
    </article>
  )
}

function Source({
  n,
  children,
  href,
}: {
  n: number
  children: React.ReactNode
  href: string
}) {
  return (
    <li>
      <a href={href} target="_blank" rel="noreferrer">
        <sup>{n}</sup> {children}
      </a>
    </li>
  )
}

function Cover() {
  return (
    <Page number={1} dark>
      <div className="cover-grid" />
      <div className="cover-orb orb-a" />
      <div className="cover-orb orb-b" />
      <div className="cover-top">
        <div className="brand-lockup">
          <span className="brand-mark large">P</span>
          <div>
            <b>PARISIEN MANOR</b>
            <small>Housing stability initiative</small>
          </div>
        </div>
        <span className="confidential">DISCUSSION DRAFT</span>
      </div>
      <div className="cover-content">
        <div className="kicker">
          Council feasibility proposal · Cornwall, Ontario
        </div>
        <h1>
          A front door.
          <br />A pathway.
          <br />
          <span>A home that lasts.</span>
        </h1>
        <p>
          Three-step shelter, transition and housing-stability program using an
          existing community asset to move people from homelessness toward
          permanent housing.
        </p>
      </div>
      <div className="cover-ask">
        <div>
          <small>Decision requested</small>
          <b>Authorize a 30-day feasibility and validation phase</b>
        </div>
        <Icon name="arrow" size={28} />
      </div>
      <div className="cover-meta">
        <div>
          <small>Prepared for</small>
          <b>Mayor, Council, CAO & Human Services</b>
        </div>
        <div>
          <small>Prepared by</small>
          <b>Bruno Grenon · Resident proposal</b>
        </div>
        <div>
          <small>Issue date</small>
          <b>08 November 2026 · Draft for review</b>
        </div>
      </div>
    </Page>
  )
}

function Executive() {
  return (
    <Page
      number={2}
      kicker="Executive brief"
      title="One property. Three steps. One measurable outcome."
    >
      <div className="lead">
        Cornwall has a documented shortage of deeply affordable and supportive
        housing. Parisien Manor can be tested as a practical bridge between
        crisis response and permanent housing—without presenting an unvalidated
        concept as a finished municipal program.
      </div>
      <div className="three-cols">
        <Card title="The need" icon="people" accent={C.orange}>
          <p>
            By 2024, Cornwall’s By-Name List had identified <b>228 people</b>,
            including <b>77 experiencing chronic homelessness</b>.<sup>1</sup>
          </p>
        </Card>
        <Card title="The intervention" icon="home" accent={C.blue}>
          <p>
            A staged model: immediate welcome space, private transition rooms,
            then permanent or supported housing with 12 months of aftercare.
          </p>
        </Card>
        <Card title="The decision" icon="target" accent={C.teal}>
          <p>
            Direct staff to validate life safety, legal structure, operating
            costs, partnerships and funding, then return with a costed
            implementation report.
          </p>
        </Card>
      </div>
      <div className="decision-strip">
        <div className="decision-num">30</div>
        <div>
          <b>days to validate the model</b>
          <p>
            No beds open until Fire, Building, Legal, Finance and Human Services
            sign-offs are complete.
          </p>
        </div>
        <div className="decision-tags">
          <span>Safety first</span>
          <span>Evidence-led</span>
          <span>Resident-informed</span>
        </div>
      </div>
      <div className="two-cols split">
        <div>
          <h3 className="section-label">What this proposal is</h3>
          <ul className="check-list">
            {[
              "A structured pathway out of homelessness",
              "A feasibility case grounded in official public records",
              "A platform for municipal and community co-design",
              "A measurable pilot with explicit stop/go gates",
            ].map((x) => (
              <li key={x}>
                <Icon name="check" size={15} />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="section-label">What it is not</h3>
          <ul className="plain-list">
            <li>Not a building-code or fire-capacity determination</li>
            <li>Not legal advice or a final occupancy agreement</li>
            <li>Not a claim that all operating costs are incremental</li>
            <li>Not a substitute for permanent housing investment</li>
          </ul>
        </div>
      </div>
      <ol className="source-inline">
        <Source n={1} href={sources.needs}>
          City of Cornwall Housing Needs Assessment, 16 June 2025, p. 11.
        </Source>
      </ol>
    </Page>
  )
}

function Evidence() {
  return (
    <Page
      number={3}
      kicker="The local case for action"
      title="Cornwall’s housing pressure is documented—not anecdotal."
    >
      <div className="stat-grid">
        <Stat
          value="228"
          label="people identified on the By-Name List"
          note="Cumulative identification as of 2024"
          icon="people"
          color={C.orange}
        />
        <Stat
          value="77"
          label="classified as chronically homeless"
          note="2024 By-Name List"
          icon="clock"
          color={C.purple}
        />
        <Stat
          value="2,530"
          label="households in core housing need"
          note="12% of Cornwall households, 2021"
          icon="home"
          color={C.blue}
        />
        <Stat
          value="82%+"
          label="of core-need households were renters"
          note="Disproportionate tenure impact"
          icon="chart"
          color={C.teal}
        />
      </div>
      <div className="two-cols evidence-row">
        <div className="chart-card">
          <div className="chart-head">
            <div>
              <small>Housing system pressure</small>
              <h3>From affordability stress to homelessness</h3>
            </div>
            <span>Official records</span>
          </div>
          {[
            ["Renters spending >30% on shelter", 34.7, "34.7%"],
            ["Core need concentrated in 1-person households", 91.5, "91.5%"],
            ["2024 rental vacancy rate", 2.7, "2.7%"],
          ].map(([label, width, val], i) => (
            <div className="bar-row" key={String(label)}>
              <div>
                <span>{label}</span>
                <b>{val}</b>
              </div>
              <div className="bar-track">
                <span
                  style={{
                    width: `${width}%`,
                    background: [C.blue, C.purple, C.orange][i],
                  }}
                />
              </div>
            </div>
          ))}
          <p className="fine">
            The first two percentages describe different populations and should
            not be added together. Vacancy is shown on the same visual scale
            only for context.
          </p>
        </div>
        <div className="callout-stack">
          <div className="quote-card">
            <b>“Limited availability of interim or ‘bridge’ housing”</b>
            <p>
              was identified by participants as a major gap in Cornwall’s
              housing system.<sup>2</sup>
            </p>
          </div>
          <div className="mini-fact">
            <span>$1,000</span>
            <div>
              <b>median rent</b>
              <small>reported for 2024 in the 2025 needs assessment</small>
            </div>
          </div>
          <div className="mini-fact">
            <span>446</span>
            <div>
              <b>households on the community-housing waitlist</b>
              <small>
                April 2023; a single adult waited 4.3 years on average
              </small>
            </div>
          </div>
        </div>
      </div>
      <div className="historical-note">
        <Icon name="document" />
        <p>
          <b>Historical baseline:</b> the 2021 enumeration counted 77 people; 39
          of 55 surveyed on count day were added to the By-Name List.
          Enumeration is a point-in-time snapshot, while the BNL is a dynamic
          system list—these figures are not directly comparable.<sup>3</sup>
        </p>
      </div>
      <ol className="source-inline">
        <Source n={2} href={sources.needs}>
          Housing Needs Assessment, pp. 10–12.
        </Source>
        <Source n={3} href={sources.enumeration}>
          Cornwall–SDG Homelessness Enumeration Results, 2021.
        </Source>
      </ol>
    </Page>
  )
}

function Model() {
  const steps = [
    {
      n: "01",
      title: "Welcome",
      duration: "Up to 6 months",
      color: C.blue,
      desc: "Low-barrier entry, safe sleeping, meals, storage and intensive case planning.",
      list: [
        "ID and income stabilization",
        "Health and service connections",
        "Individual participation plan",
      ],
    },
    {
      n: "02",
      title: "Practice living",
      duration: "3–6 months",
      color: C.purple,
      desc: "Private rooms where residents build the routines needed to sustain a tenancy.",
      list: [
        "Budget and household skills",
        "Active housing search",
        "Graduation reviews",
      ],
    },
    {
      n: "03",
      title: "Move-on",
      duration: "12-month aftercare",
      color: C.teal,
      desc: "Warm hand-off to independent, rent-geared-to-income or supportive housing.",
      list: ["Landlord liaison", "Move-in assistance", "Retention check-ins"],
    },
  ]
  return (
    <Page
      number={4}
      kicker="Proposed service model"
      title="A staged pathway, not a permanent shelter."
    >
      <div className="pathway">
        {steps.map((s, i) => (
          <React.Fragment key={s.n}>
            <article
              className="step-card"
              style={{ "--accent": s.color } as React.CSSProperties}
            >
              <div className="step-num">{s.n}</div>
              <span className="step-duration">{s.duration}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.list.map((x) => (
                  <li key={x}>
                    <Icon name="check" size={14} />
                    {x}
                  </li>
                ))}
              </ul>
            </article>
            {i < steps.length - 1 && (
              <div className="path-arrow">
                <Icon name="arrow" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="design-principles">
        <h3>Six design principles</h3>
        <div className="principle-grid">
          {[
            [
              "Housing-focused",
              "Every activity advances a documented move-on plan.",
            ],
            [
              "Trauma-informed",
              "Predictable routines, dignity, privacy and choice.",
            ],
            [
              "Harm reduction",
              "Unsafe conduct is addressed; health status is not punished.",
            ],
            [
              "Time-defined",
              "Clear review dates prevent drift and institutionalization.",
            ],
            [
              "Resident-informed",
              "Structured input without access to confidential files.",
            ],
            [
              "Data-accountable",
              "Outcomes reported quarterly, with equity safeguards.",
            ],
          ].map(([a, b], i) => (
            <div key={a}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <p>
                <b>{a}</b>
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="risk-banner">
        <Icon name="shield" />
        <div>
          <b>Critical precondition</b>
          <p>
            Proposed bed counts are planning scenarios only. Occupancy, egress,
            fire separation, alarms, sprinklers, washrooms and accessibility
            must be determined by the authorities having jurisdiction.
          </p>
        </div>
      </div>
    </Page>
  )
}

function Service() {
  return (
    <Page
      number={5}
      kicker="Resident journey"
      title="Structure creates momentum; choice preserves dignity."
    >
      <div className="journey">
        {[
          [
            "Day 1",
            "Welcome & safety",
            "Immediate needs, consent, belongings, safety screening and first-night plan.",
          ],
          [
            "72 hours",
            "Stabilize",
            "Case manager assigned; ID, income, health and urgent legal needs mapped.",
          ],
          [
            "30 days",
            "Build the plan",
            "Participation plan active; housing barriers and accommodation needs documented.",
          ],
          [
            "Month 3",
            "Readiness review",
            "Progress reviewed against observable tenancy-sustaining behaviours.",
          ],
          [
            "Month 6–12",
            "Move and retain",
            "Housing placement, warm hand-off and scheduled aftercare.",
          ],
        ].map((x, i) => (
          <div className="journey-row" key={x[0]}>
            <div className="journey-time">{x[0]}</div>
            <div
              className="journey-dot"
              style={{
                background: [C.blue, C.blue, C.purple, C.purple, C.teal][i],
              }}
            />
            <div>
              <b>{x[1]}</b>
              <p>{x[2]}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="two-cols">
        <Card title="Weekly service cadence" icon="clock" accent={C.blue}>
          <div className="schedule">
            <span>Case management</span>
            <b>1:1 weekly</b>
            <span>Life skills</span>
            <b>2 sessions</b>
            <span>Housing preparation</span>
            <b>1 session</b>
            <span>Employment / income</span>
            <b>1 session</b>
            <span>Peer circle</span>
            <b>Optional weekly</b>
          </div>
        </Card>
        <Card title="Fair graduation test" icon="target" accent={C.teal}>
          <p className="large-copy">
            Can the person sustain an ordinary tenancy—or is supported housing
            the safer, more durable next step?
          </p>
          <p>
            Assessment focuses on conduct, safety, budgeting, household care,
            conflict management and use of supports—not diagnosis, disability or
            substance use itself.
          </p>
        </Card>
      </div>
      <div className="consent-strip">
        <b>Resident rights stay visible</b>
        <span>Plain-language agreement</span>
        <span>Accommodation process</span>
        <span>Written reasons</span>
        <span>Independent review</span>
        <span>Privacy controls</span>
      </div>
    </Page>
  )
}

function Operations() {
  const roles = [
    [
      "Program leadership",
      "1.0 FTE",
      "Accountability, partnerships, quality and incident oversight",
    ],
    [
      "Housing / case management",
      "2.0 FTE",
      "Plans, coordinated access, housing search and aftercare",
    ],
    [
      "Residential support",
      "6.0 FTE",
      "24/7 coverage; final model subject to scheduling review",
    ],
    [
      "Life skills & employment",
      "1.0 FTE",
      "Curriculum, income and community connection",
    ],
    [
      "Food, cleaning & maintenance",
      "2.0 FTE",
      "Daily operations, hygiene and building readiness",
    ],
    [
      "Administration & data",
      "0.5 FTE",
      "Records, consent, dashboards and funder reporting",
    ],
  ]
  return (
    <Page
      number={6}
      kicker="Operating model"
      title="Clear ownership, 24/7 safety and controlled information flow."
    >
      <div className="org-grid">
        <div className="org-lead">
          <span>ACCOUNTABLE EXECUTIVE</span>
          <b>Director, Housing Services</b>
        </div>
        <div className="org-line" />
        <div className="org-lead secondary">
          <span>PROGRAM OWNER</span>
          <b>Program Director</b>
        </div>
      </div>
      <div className="role-table">
        {roles.map(([role, fte, mandate]) => (
          <div className="role-row" key={role}>
            <b>{role}</b>
            <span>{fte}</span>
            <p>{mandate}</p>
          </div>
        ))}
      </div>
      <div className="two-cols">
        <Card title="Governance safeguards" icon="shield" accent={C.purple}>
          <ul className="compact-list">
            <li>
              Resident advisory body has a defined, non-disciplinary mandate
            </li>
            <li>
              No resident representative sees health, income or case notes
            </li>
            <li>Discharge review is completed outside the program line</li>
            <li>Quarterly dashboard to Human Services and Council</li>
          </ul>
        </Card>
        <Card title="Core partner table" icon="people" accent={C.orange}>
          <div className="partner-tags">
            {[
              "Primary care",
              "Mental health",
              "Addiction services",
              "Employment Ontario",
              "Legal clinic",
              "Public health",
              "Landlords",
              "Police / hospital diversion",
            ].map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        </Card>
      </div>
      <p className="fine bottom-note">
        The 12.5 FTE baseline and salaries in the source draft are planning
        assumptions, not City-approved classifications or quotes. A workforce
        plan, job evaluation and union/labour-relations review are required.
      </p>
    </Page>
  )
}

function Implementation() {
  const phases = [
    [
      "0",
      "Authorize",
      "Day 0",
      "Council direction; name executive sponsor and project lead.",
      C.navy,
    ],
    [
      "1",
      "Validate",
      "Days 1–30",
      "Fire, Building, Accessibility, Legal, Finance and program due diligence.",
      C.blue,
    ],
    [
      "2",
      "Design",
      "Days 31–75",
      "Operating model, partner MOUs, procurement and resident co-design.",
      C.purple,
    ],
    [
      "3",
      "Prepare",
      "Days 76–120",
      "Works, recruitment, training, policies and readiness exercise.",
      C.orange,
    ],
    [
      "4",
      "Pilot",
      "Months 5–10",
      "Open limited capacity; monthly quality and safety gates.",
      C.teal,
    ],
    [
      "5",
      "Evaluate",
      "Month 12",
      "Independent review and scale, redesign or stop decision.",
      C.navy,
    ],
  ]
  return (
    <Page
      number={7}
      kicker="Implementation roadmap"
      title="Proceed through gates—not promises."
    >
      <div className="roadmap">
        {phases.map(([n, t, time, desc, color]) => (
          <div
            className="phase"
            key={n}
            style={{ "--accent": color } as React.CSSProperties}
          >
            <span>{n}</span>
            <small>{time}</small>
            <b>{t}</b>
            <p>{desc}</p>
          </div>
        ))}
      </div>
      <div className="gate-panel">
        <h3>30-day feasibility deliverables</h3>
        <div className="gate-grid">
          {[
            [
              "Life safety memo",
              "Measured plans, legal occupancy and upgrade scope",
            ],
            [
              "Legal memo",
              "RTA position, procedural fairness, privacy and human rights",
            ],
            [
              "Financial baseline",
              "Current building cost, incremental cost and eligible funding",
            ],
            [
              "Service design",
              "Capacity, referrals, staffing, food and aftercare",
            ],
            [
              "Partner readiness",
              "Named services, service levels and escalation routes",
            ],
            [
              "Implementation recommendation",
              "Go / redesign / stop, with schedule and risks",
            ],
          ].map(([a, b]) => (
            <div key={a}>
              <Icon name="check" />
              <p>
                <b>{a}</b>
                {b}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="stop-go">
        <div>
          <b>GO</b>
          <p>
            Safety, legal, funding and operating requirements are achievable.
          </p>
        </div>
        <div>
          <b>REDESIGN</b>
          <p>
            Concept is viable, but capacity, space or service mix must change.
          </p>
        </div>
        <div>
          <b>STOP</b>
          <p>Life-safety, legal or value-for-money thresholds cannot be met.</p>
        </div>
      </div>
    </Page>
  )
}

function Budget() {
  const costs = [
    ["Staffing baseline", "$852,500"],
    ["Food & resident essentials", "$153,600"],
    ["Building operations & maintenance", "$138,000"],
    ["Programs, health partners, IT & training", "$115,000"],
    ["5% contingency", "$60,455"],
  ]
  return (
    <Page
      number={8}
      kicker="Financial framework"
      title="Test the incremental cost against the City’s real baseline."
    >
      <div className="finance-hero">
        <div>
          <small>Draft operating model</small>
          <strong>$1.270M</strong>
          <span>annual gross cost · 40-resident planning case</span>
        </div>
        <div>
          <small>Illustrative resident revenue</small>
          <strong>$130K</strong>
          <span>before collection sensitivity</span>
        </div>
        <div>
          <small>Draft start-up allowance</small>
          <strong>$185K</strong>
          <span>excludes major structural work</span>
        </div>
      </div>
      <div className="two-cols finance-body">
        <div className="cost-list">
          <h3>Source-draft operating estimate</h3>
          {costs.map(([a, b]) => (
            <div key={a}>
              <span>{a}</span>
              <b>{b}</b>
            </div>
          ))}
          <div className="total">
            <span>Annual gross cost</span>
            <b>$1,269,555</b>
          </div>
          <p className="fine">
            Planning estimate only. Wages, utilities, insurance, food and
            capital require current quotes and City costing.
          </p>
        </div>
        <div className="municipal-context">
          <h3>Municipal financial context</h3>
          <div className="context-stat">
            <span>$23.53M</span>
            <p>
              <b>2024 audited social-housing expense</b>City-wide consolidated
              financial statements<sup>4</sup>
            </p>
          </div>
          <div className="context-stat">
            <span>$26.78M</span>
            <p>
              <b>2026 Housing operating expenditures</b>Budget submission;
              $20.17M offset by revenues<sup>5</sup>
            </p>
          </div>
          <div className="context-stat">
            <span>$6.60M</span>
            <p>
              <b>2026 net Housing operating cost</b>Taxation-supported
              submission<sup>5</sup>
            </p>
          </div>
        </div>
      </div>
      <div className="formula">
        <span>True incremental ask</span>
        <b>=</b>
        <span>validated program cost</span>
        <b>−</b>
        <span>current Parisien Manor cost</span>
        <b>−</b>
        <span>committed funding / avoided costs</span>
      </div>
      <div className="funding-row">
        {[
          "Homelessness Prevention Program",
          "Provincial / federal housing funds",
          "Existing program envelope",
          "Resident charges",
          "Capital grants & donations",
        ].map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <ol className="source-inline">
        <Source n={4} href={sources.fs}>
          City of Cornwall 2024 Audited Consolidated Financial Statements, p. 2.
        </Source>
        <Source n={5} href={sources.budget}>
          City of Cornwall 2026 General Taxation Budget, Housing Services, pp.
          90–93.
        </Source>
      </ol>
    </Page>
  )
}

function Outcomes() {
  const metrics = [
    ["Access", "Admissions; declined referrals; days waiting"],
    ["Flow", "Median days to Step 2 and permanent housing"],
    ["Housing", "% moved to permanent / supported housing"],
    ["Retention", "Housed at 6 and 12 months"],
    ["Safety", "Critical incidents, emergency services and reviews"],
    [
      "Equity",
      "Outcomes by age, gender, Indigenous identity and disability—with consent",
    ],
    ["Experience", "Resident-reported safety, respect and program usefulness"],
    ["Value", "Cost per resident and per sustained housing outcome"],
  ]
  return (
    <Page
      number={9}
      kicker="Accountability & risk"
      title="Success means housing that holds."
    >
      <div className="north-star">
        <Icon name="target" size={34} />
        <div>
          <small>NORTH-STAR OUTCOME</small>
          <b>Permanent housing retained at 12 months</b>
          <p>Not bed occupancy. Not program completion alone.</p>
        </div>
      </div>
      <div className="metric-grid">
        {metrics.map(([a, b], i) => (
          <div key={a}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <p>
              <b>{a}</b>
              {b}
            </p>
          </div>
        ))}
      </div>
      <div className="risk-table">
        <div className="risk-head">
          <span>Risk</span>
          <span>Control</span>
          <span>Owner</span>
        </div>
        {[
          [
            "Life safety / capacity",
            "No occupancy before AHJ approvals and documented readiness",
            "Project lead",
          ],
          [
            "Rights and discharge",
            "Counsel-approved agreement; accommodation and independent review",
            "Legal / Housing",
          ],
          [
            "Funding volatility",
            "Stage-gated pilot; multi-source plan; monthly forecast",
            "Finance",
          ],
          [
            "Community confidence",
            "Public factsheet, complaints route and quarterly outcomes",
            "Executive sponsor",
          ],
          [
            "Program drift",
            "Time-defined plans, case conferencing and external evaluation",
            "Program Director",
          ],
        ].map((r) => (
          <div className="risk-row" key={r[0]}>
            <b>{r[0]}</b>
            <span>{r[1]}</span>
            <small>{r[2]}</small>
          </div>
        ))}
      </div>
      <div className="reporting-strip">
        <b>Reporting rhythm</b>
        <span>Monthly operational dashboard</span>
        <span>Quarterly Council update</span>
        <span>12-month independent evaluation</span>
      </div>
    </Page>
  )
}

function Decision() {
  return (
    <Page number={10} dark>
      <div className="final-title">
        <div className="kicker">Recommended Council direction</div>
        <h2>
          Validate the opportunity.
          <br />
          Protect the public interest.
          <br />
          <span>Build a pathway home.</span>
        </h2>
      </div>
      <div className="motion">
        <small>PROPOSED MOTION FOR DISCUSSION</small>
        <p>
          That Council direct Administration to complete a 30-day feasibility
          assessment of a staged shelter and transition program at Parisien
          Manor, including life-safety, legal, financial, operational and
          partnership analysis, and return to Council with a costed
          recommendation and implementation options.
        </p>
      </div>
      <div className="asks">
        {[
          [
            "01",
            "Name an executive sponsor",
            "Accountable for cross-department coordination.",
          ],
          [
            "02",
            "Release the five baseline facts",
            "Current cost, room count, occupancy findings, program costs and funding plan.",
          ],
          [
            "03",
            "Convene the design table",
            "Human Services, residents, health, legal, safety and housing partners.",
          ],
          [
            "04",
            "Return with a decision package",
            "Go, redesign or stop—with evidence.",
          ],
        ].map((x) => (
          <div key={x[0]}>
            <span>{x[0]}</span>
            <p>
              <b>{x[1]}</b>
              {x[2]}
            </p>
          </div>
        ))}
      </div>
      <div className="sources-panel">
        <h3>Primary public records used</h3>
        <ol>
          <Source n={1} href={sources.needs}>
            City of Cornwall Housing Needs Assessment, 16 June 2025.
          </Source>
          <Source n={2} href={sources.fs}>
            City of Cornwall 2024 Audited Consolidated Financial Statements.
          </Source>
          <Source n={3} href={sources.budget}>
            City of Cornwall 2026 General Taxation Budget.
          </Source>
          <Source n={4} href={sources.enumeration}>
            Cornwall–SDG Homelessness Enumeration Results, 2021.
          </Source>
          <Source n={5} href={sources.report}>
            2023 Annual Housing & Homelessness Update.
          </Source>
          <Source n={6} href={sources.plans}>
            City of Cornwall Housing Plans and Studies portal.
          </Source>
        </ol>
      </div>
      <p className="disclaimer">
        Prepared from the submitted concept and publicly available records.
        Planning estimates are not quotes. Legal and life-safety sections
        require professional review. All figures should be refreshed at the time
        of Council consideration.
      </p>
    </Page>
  )
}

const labels = [
  "Cover",
  "Brief",
  "Evidence",
  "Model",
  "Journey",
  "Operations",
  "Roadmap",
  "Finance",
  "Outcomes",
  "Decision",
]

export default function App() {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(Number(visible.target.id.replace("page-", "")))
      },
      { threshold: [0.25, 0.55] },
    )
    document.querySelectorAll(".page").forEach((p) => observer.observe(p))
    return () => observer.disconnect()
  }, [])
  const go = (i: number) =>
    document
      .getElementById(`page-${i}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  return (
    <>
      <nav className="top-nav">
        <div className="nav-brand">
          <span className="brand-mark">P</span>
          <b>Parisien Manor</b>
          <small>Proposal · Cornwall, ON</small>
        </div>
        <div className="nav-links">
          {labels.map((x, i) => (
            <button
              key={x}
              className={active === i ? "active" : ""}
              onClick={() => go(i)}
            >
              {x}
            </button>
          ))}
        </div>
        <button className="print-button" onClick={() => window.print()}>
          <Icon name="document" size={15} />
          Export PDF
        </button>
      </nav>
      <main>
        <Cover />
        <Executive />
        <Evidence />
        <Model />
        <Service />
        <Operations />
        <Implementation />
        <Budget />
        <Outcomes />
        <Decision />
      </main>
      <aside className="dots">
        {labels.map((x, i) => (
          <button
            key={x}
            title={x}
            aria-label={`Go to ${x}`}
            className={active === i ? "active" : ""}
            onClick={() => go(i)}
          />
        ))}
      </aside>
    </>
  )
}

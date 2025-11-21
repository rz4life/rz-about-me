import { useEffect, useState } from 'react';

const timeline = [
  {
    title: 'University of Texas at San Antonio — B.S. Computer Science',
    blurb: 'Grounded in algorithms and software engineering fundamentals.',
    location: 'San Antonio, TX',
  },
  {
    title: 'General Assembly — Software Engineering Immersive',
    blurb: '12+ projects in rapid sprints; sharpened full-stack instincts and the bias to ship.',
    location: 'Austin / Remote',
  },
  {
    title: 'Multiverse Apprenticeship',
    blurb:
      'Hands-on training plus shadowing Box teams; shipped React and Handlebars projects that secured a full-time offer early.',
    location: 'Multiverse',
  },
  {
    title: 'Box — Software Engineer (May 2022 – June 2025)',
    blurb:
      'Built and modernized internal tooling with PHP, Scala, and React. Led UI redesigns to decommission legacy systems and save over $500k annually. Owned health checks, cleanup tools, and alerting that kept high-volume APIs resilient. Ran weekly releases with Jenkins, Chronosphere, Wavefront, and Jira.',
    location: 'Redwood City / Remote',
  },
  {
    title: 'Founder — Turnover Manager + Turo Operator',
    blurb:
      'Operating an 8-car Turo fleet with over 500 trips and 500+ five-star reviews. Built Turnover Manager after scaling past 10 vehicles and feeling the gaps between cleaners, guests, and quality. Over $200k earned since 2023 — now turning those playbooks into software.',
    location: 'Austin · Open to roles',
  },
];

const experiences = [
  {
    company: 'Box',
    role: 'Software Engineer',
    dates: 'May 2022 – June 2025',
    bullets: [
      'Rebuilt internal tools with PHP, Scala, and React to optimize database performance for admin users.',
      'Redesigned Smarty/PHP UIs to retire legacy systems, saving $500k+ annually.',
      'Built cleanup tools, health checks, and monitoring that protected load management and reliability.',
      'Enhanced APIs for high-volume database requests with security, throttling, and alerting.',
      'Managed weekly releases with Jenkins, Wavefront, Chronosphere, and Jira for low-downtime deployments.',
    ],
  },
  {
    company: 'Multiverse / Box',
    role: 'Software Engineering Apprentice',
    dates: 'Dec 2021 – May 2022',
    bullets: [
      'Completed an intensive 6-week full-stack program; delivered 5+ projects including a React/Handlebars capstone.',
      'Participated in Box team ceremonies while shipping training projects, earning an early full-time offer.',
    ],
  },
  {
    company: 'Turnover Manager · Turo',
    role: 'Founder / Operator',
    dates: '2023 – Present',
    bullets: [
      'Built and operate an 8-car Turo fleet (10+ total over time) with 500+ trips and 500+ five-star reviews; $200k+ earned since 2023.',
      'Designed and built the Turnover Manager app end-to-end (with AI as a copilot), bringing Turo ops needs into product, UX, and engineering decisions.',
      'Integrated the features I rely on as a host: CSV ingestion, analytics, expenses, maintenance, incidents, co-host controls, and AI pricing/forecasts.',
      'Documented architecture, integration, and security to make onboarding faster for partners and contributors.',
    ],
  },
];

const skills = [
  {
    title: 'Languages & Frameworks',
    desc: 'JavaScript, TypeScript, PHP, Scala, Python, Java, CSS, HTML, React, Node.js, Express, GraphQL, Sequelize.',
  },
  {
    title: 'Cloud & Data',
    desc: 'PostgreSQL, MongoDB, Kubernetes, Heroku, observability with Chronosphere, Wavefront, Google Cloud Logging.',
  },
  {
    title: 'Delivery',
    desc: 'Jenkins release trains, Jira/Agile, health checks, alerting, on-call calm, and graceful decommissioning.',
  },
  {
    title: 'Operator',
    desc: 'Turo host operations, turnover playbooks, customer quality standards, revenue protection through process.',
  },
];

const productCards = [
  {
    title: 'Data in, insight out — without spreadsheets.',
    subtitle: 'CSV Upload & Auto-Import',
    points: [
      'Drop your Turo earnings CSV and get structured trips, revenue, expenses, and ROI instantly.',
      'Advanced filtering by date, vehicle, status, and co-host; export any slice with one click.',
      'Beautiful reports for co-hosts with granular access — share without exposing sensitive info.',
    ],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Operator OS bred from 500+ five-star trips.',
    subtitle: 'Everything You Need to Succeed',
    body:
      'Comprehensive analytics, expense tracking, maintenance schedules with reminders, incident history, AI-powered earnings forecasts and pricing suggestions — all tuned for hosts scaling past a handful of cars.',
    pills: ['Analytics', 'Maintenance', 'Co-hosts', 'AI Predictions'],
    image:
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1600&q=80',
  },
];

const featureList = [
  {
    title: 'Comprehensive Analytics',
    desc: 'Deep fleet insights with intuitive charts, revenue breakdowns, and per-vehicle profitability.',
  },
  {
    title: 'Expense Tracking',
    desc: 'Log fuel, insurance, maintenance, and cleaning. Net profit and ROI auto-calculated.',
  },
  {
    title: 'Maintenance Management',
    desc: 'Scheduled tasks, automated reminders, and health scores for every vehicle.',
  },
  {
    title: 'Co-Host Management',
    desc: 'Assign vehicles, set commissions, share scoped data, and generate detailed reporting.',
  },
  {
    title: 'Data Sharing & Reports',
    desc: 'Create beautiful, shareable reports; export to Excel/PDF for accounting and taxes.',
  },
  {
    title: 'Incident Tracking',
    desc: 'Document accidents and claims with photos, notes, resolution status, and full history.',
  },
  {
    title: 'AI-Powered Predictions',
    desc: 'Forecast earnings, suggest pricing, and predict maintenance windows from historicals.',
  },
  {
    title: 'Advanced Filtering',
    desc: 'Slice trips by date, vehicle, status, or co-host. Search thousands of records instantly.',
  },
];

function App() {
  const heroStats = [
    { value: '$200k+ earned', label: 'Since launching the fleet in 2023' },
    { value: '500+ five-star trips', label: 'Proof of operator-grade standards' },
    { value: 'Turo host since 2023', label: 'Built Turnover Manager from lived ops' },
  ];

  const [photoSrc] = useState('/profile.jpg');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      <div className="hero-backdrop"></div>

      <header className="nav">
        <div className="brand">
          <div className="brand-mark">RZ</div>
          <div className="brand-copy">
            <p className="muted">Engineer · Founder</p>
            <p className="strong">Abdulrazaq Alagbada</p>
          </div>
        </div>
        <nav>
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#story">Story</a>
          <a href="#experience">Track Record</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <span className="chip">Austin · Open to roles</span>
          <a className="primary" href="/Abdulrazaq_Alagbada_resume_Engineering.pdf" download>
            Download Resume
          </a>
        </div>
      </header>

      <main>
        <section className="hero reveal">
          <div className="hero-text">
            <p className="eyebrow">Builder with an operator’s grit · 500+ five-star Turo host</p>
            <h1>
              Turnover Manager, built by a Turo host with $200k+ earned and 500+ five-star trips.
            </h1>
            <p className="lede">
              I’m Abdulrazaq “RZ” Alagbada — Box-trained engineer, Multiverse alum, and Turo operator
              with 500+ trips and 500 five-star reviews. I built{' '}
              <span className="highlight">Turnover Manager</span> after scaling a profitable fleet,
              so operators can coordinate crews, hit quality bars, and grow without chaos.
            </p>
            <div className="cta-row">
              <a className="primary" href="https://www.turnover-manager.com/" target="_blank" rel="noreferrer">
                See Turnover Manager →
              </a>
              <a className="ghost" href="#features">
                Explore features
              </a>
              <a className="ghost" href="#story">
                Read my story
              </a>
              <a className="ghost" href="https://turo.com/us/en/drivers/27496296" target="_blank" rel="noreferrer">
                Turo profile
              </a>
            </div>
            <div className="stats">
              {heroStats.map(stat => (
                <div className="stat-card" key={stat.value}>
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="photo-stack">
              <div className="photo-glow"></div>
              <div className="photo-frame">
                <img src={photoSrc} alt="Abdulrazaq Alagbada portrait" />
              </div>
            </div>
            <div className="floating-card">
              <p className="muted">Turnover Manager</p>
              <h3>Born from real fleet operations.</h3>
              <p>
                CSV ingest, analytics, maintenance tracking, incident history, co-host controls, and
                AI predictions — everything I wished existed while scaling my Turo business.
              </p>
              <div className="pill-row">
                <span className="pill">CSV import</span>
                <span className="pill">Analytics</span>
                <span className="pill">Maintenance</span>
                <span className="pill">AI pricing</span>
              </div>
            </div>
          </div>
        </section>

        <section id="product" className="panel product reveal">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Founder in action</p>
              <h2>Turnover Manager — control built for Turo hosts.</h2>
              <p className="muted">
                Built to tame the chaos between guests, cleaners, and vehicles. Forged from live ops:
                CSV ingest, analytics, expenses, maintenance, co-hosts, incidents, and AI that
                respects how hosts actually work.
              </p>
            </div>
            <div className="badges">
              <span className="chip">Car &amp; property turnovers</span>
              <span className="chip">Analytics &amp; ROI</span>
              <span className="chip">AI predictions</span>
            </div>
          </div>
          <div className="product-grid">
            {productCards.map(card => (
              <article className="product-card" key={card.title}>
                <div className="backdrop" style={{ backgroundImage: `url('${card.image}')` }}></div>
                <div className="content">
                  <p className="muted">{card.subtitle}</p>
                  <h3>{card.title}</h3>
                  {card.points && (
                    <ul>
                      {card.points.map(point => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {card.pills && (
                    <div className="pill-row">
                      {card.pills.map(pill => (
                        <span key={pill} className="pill">
                          {pill}
                        </span>
                      ))}
                    </div>
                  )}
                  {card.body && <p>{card.body}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="panel reveal">
          <p className="eyebrow">Everything You Need to Succeed</p>
          <h2>Powerful features designed specifically for Turo hosts.</h2>
          <div className="feature-grid">
            {featureList.map(feature => (
              <div className="feature-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p className="muted">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="story" className="panel reveal">
          <p className="eyebrow">Origin story</p>
          <h2>From UTSA to Box to founder — a path built on delivery.</h2>
          <div className="timeline">
            {timeline.map(item => (
              <div className="time-item" key={item.title}>
                <div className="dot"></div>
                <div>
                  <p className="muted">{item.location}</p>
                  <h3>{item.title}</h3>
                  <p>{item.blurb}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="panel reveal">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Proof of work</p>
              <h2>Track record of building dependable systems.</h2>
              <p className="muted">
                From enterprise stability at Box to a profitable Turo fleet, I bring calm execution
                and measurable wins.
              </p>
            </div>
            <a className="ghost" href="mailto:razaqalagbada@gmail.com">
              Let’s talk delivery →
            </a>
          </div>
          <div className="experience-grid">
            {experiences.map(exp => (
              <article className="exp-card" key={exp.company}>
                <header>
                  <div>
                    <p className="muted">{exp.company}</p>
                    <h3>{exp.role}</h3>
                  </div>
                  <span className="pill">{exp.dates}</span>
                </header>
                <ul>
                  {exp.bullets.map(bullet => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="panel skills reveal">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Capabilities</p>
              <h2>Full-stack range with an operator’s mindset.</h2>
              <p className="muted">
                From backend scale to frontend polish, with business context baked in.
              </p>
            </div>
          </div>
          <div className="skill-grid">
            {skills.map(skill => (
              <div className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>
                <p className="muted">{skill.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="panel callout reveal">
          <div>
            <p className="eyebrow">Let’s build</p>
            <h2>Hiring? Investing? Let’s talk about resilient products and real-world ops.</h2>
            <p className="muted">
              I’m open to impactful engineering roles and to partnerships that accelerate Turnover
              Manager. Based in Austin, shipping globally.
            </p>
            <div className="cta-row">
              <a className="primary" href="mailto:razaqalagbada@gmail.com">
                razaqalagbada@gmail.com
              </a>
              <a className="ghost" href="tel:+15122871166">
                Contact me
              </a>
              <a className="ghost" href="https://www.turnover-manager.com/" target="_blank" rel="noreferrer">
                turnover-manager.com
              </a>
            </div>
          </div>
          <div className="summary-card">
            <p className="muted">Snapshot</p>
            <ul>
              <li>Box engineer who modernized systems and saved $500k+ annually.</li>
              <li>Founder/operator with 8 active Turo cars, 500+ trips, 500 five-star reviews, $200k+ earned.</li>
              <li>Built the entire Turnover Manager app myself with AI assistance: design, product decisions, and features rooted in my Turo/Box experience.</li>
              <li>Grounded via UTSA CS + General Assembly + Multiverse apprenticeship.</li>
            </ul>
            <a className="primary block" href="/Abdulrazaq_Alagbada_resume_Engineering.pdf" download>
              Download resume
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

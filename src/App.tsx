import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Download,
  FileText,
  GraduationCap,
  Headphones,
  Languages,
  Mail,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';

type FocusArea = 'all' | 'operations' | 'support' | 'trust';

type ExperienceMetric = {
  value: string;
  label: string;
};

type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  category: Exclude<FocusArea, 'all'>;
  index: string;
  summary: string;
  context: string;
  metrics: ExperienceMetric[];
  highlights: string[];
  tools: string[];
};

const experiences: Experience[] = [
  {
    period: 'Oct 2022 — Dec 2026',
    role: 'Virtual Assistant',
    company: 'DSV Digital · Client: ZOOP',
    location: 'Remote',
    category: 'operations',
    index: '01',
    summary: 'The connective tissue between customers, creators, compliance, and product teams.',
    context: 'In a remote general VA role, Axl supported a creator and live-events platform where customer experience, moderation, compliance, and launch readiness met in the same workflow.',
    metrics: [
      { value: '2022–26', label: 'remote support tenure' },
      { value: '2', label: 'platform programs supported' },
      { value: '4', label: 'core support areas' },
    ],
    highlights: [
      'Handled Zendesk support for ticketing, refunds, voting, and account access across ZOOP and Eurovision Song Contest Asia 2026.',
      'Moderated posts, comments, and Creator Shop listings while monitoring Onfido and ZOOP Admin compliance dashboards.',
      'Compiled dispute evidence, wrote reply templates, reviewed product requirements, and tested payment and voting flows before launch.',
    ],
    tools: ['Zendesk', 'Onfido', 'ZOOP Admin', 'Product requirements', 'Daily reporting'],
  },
  {
    period: 'Jan 2020 — Jul 2022',
    role: 'Team Leader, Video Moderation',
    company: 'Datamatics',
    location: 'Clark, Pampanga',
    category: 'trust',
    index: '02',
    summary: 'A people-first lead who made accuracy repeatable across a 20-person moderation team.',
    context: 'Promoted from Video Moderator after building a record of dependable policy judgment, Axl led a team through the high-attention work of reviewing, coaching, and escalating content decisions.',
    metrics: [
      { value: '20', label: 'moderators supervised' },
      { value: '100%', label: 'team quality score' },
      { value: '4 mo.', label: 'to early promotion' },
    ],
    highlights: [
      'Supervised 20 video moderators while maintaining a 100% team-wide quality and compliance score against SLA targets.',
      'Reviewed escalated and borderline cases, then coached agents on policy accuracy and sound judgment.',
      'Reached 100% accuracy as a moderator within four months and earned an early promotion to Team Leader.',
    ],
    tools: ['Policy review', 'SLA management', 'Escalation handling', 'Team coaching', 'Quality assurance'],
  },
  {
    period: 'May 2018 — Sep 2019',
    role: 'Customer Service Representative III',
    company: 'Majorel · Arvato Bertelsmann',
    location: 'Clark, Pampanga',
    category: 'support',
    index: '03',
    summary: 'A calm, high-volume B2B support partner trusted with complex product and account issues.',
    context: 'On a B2B account, Axl became a reliable point of reference for customers and teammates alike—balancing speed, accuracy, and the right escalation path on every shift.',
    metrics: [
      { value: '90%', label: 'customer satisfaction' },
      { value: 'B2B', label: 'account experience' },
      { value: 'III', label: 'support level' },
    ],
    highlights: [
      'Resolved a high volume of business-to-business inquiries per shift with a 90% customer satisfaction rating.',
      "Acted as the team's go-to resource on product and account issues, escalating complex cases within SLA.",
    ],
    tools: ['B2B support', 'Account troubleshooting', 'SLA escalation', 'Customer advocacy'],
  },
  {
    period: 'Jun 2015 — Dec 2017',
    role: 'College Instructor, Information Technology',
    company: 'Pampanga State Agricultural University · Tarlac State University',
    location: 'Philippines',
    category: 'operations',
    index: '04',
    summary: 'An early foundation in translating complex technical ideas into practical next steps.',
    context: 'Teaching shaped Axl’s habit of making complex systems understandable. Across two universities, the work combined technical instruction with mentorship and hands-on problem solving.',
    metrics: [
      { value: '2', label: 'universities taught at' },
      { value: 'IT', label: 'discipline' },
      { value: '2015–17', label: 'teaching years' },
    ],
    highlights: [
      'Taught IT courses through lectures and lab sessions across two universities.',
      'Mentored students through hands-on technical projects and guided them toward confident problem solving.',
    ],
    tools: ['IT instruction', 'Lab facilitation', 'Technical mentoring', 'Project guidance'],
  },
];

const focusAreas: { id: Exclude<FocusArea, 'all'>; label: string; description: string; icon: typeof BriefcaseBusiness }[] = [
  {
    id: 'operations',
    label: 'Operations',
    description: 'Make the moving parts make sense.',
    icon: BriefcaseBusiness,
  },
  {
    id: 'support',
    label: 'Customer experience',
    description: 'Turn friction into clarity.',
    icon: Headphones,
  },
  {
    id: 'trust',
    label: 'Trust & safety',
    description: 'Protect the space people share.',
    icon: ShieldCheck,
  },
];

const tools = ['Zendesk', 'Microsoft 365', 'Google Workspace', 'Onfido', 'ZOOP Admin', 'PHP', 'HTML5 / CSS', 'JavaScript', 'Photoshop', 'Premiere'];

function App() {
  const [activeFocus, setActiveFocus] = useState<FocusArea>('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<Experience | null>(null);

  const visibleExperiences = activeFocus === 'all'
    ? experiences
    : experiences.filter((experience) => experience.category === activeFocus);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const printResume = () => {
    window.print();
  };

  const closeExperience = () => setSelectedExperience(null);

  useEffect(() => {
    if (!selectedExperience) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeExperience();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedExperience]);

  const handleExperienceKeyDown = (event: React.KeyboardEvent<HTMLElement>, experience: Experience) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedExperience(experience);
    }
  };

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <button className="wordmark" onClick={() => scrollTo('top')} aria-label="Back to the top">
          <span className="wordmark-mark"><CircleDot size={15} strokeWidth={2.5} /></span>
          <span>AXL / OPERATIONS</span>
        </button>
        <nav className={menuOpen ? 'desktop-nav is-open' : 'desktop-nav'} aria-label="Main navigation">
          <button onClick={() => scrollTo('approach')}>Approach</button>
          <button onClick={() => scrollTo('experience')}>Experience</button>
          <button onClick={() => scrollTo('contact')}>Contact</button>
          <button className="nav-cta" onClick={printResume}><Download size={15} /> Print CV</button>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <main id="top">
        <section className="hero section-frame">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Available for the next right role</p>
            <h1>The calm<br /><em>inside</em> the work.</h1>
            <p className="hero-lede">Operations, customer experience, and trust &amp; safety support for teams building things that matter.</p>
            <div className="hero-actions">
              <button className="button button-dark" onClick={() => scrollTo('experience')}>See the experience <ArrowDownRight size={17} /></button>
              <button className="text-link" onClick={() => scrollTo('contact')}>Start a conversation <ArrowUpRight size={16} /></button>
            </div>
          </div>
          <div className="hero-visual" aria-label="A summary of Axl's professional profile">
            <div className="signal-orbit orbit-one" />
            <div className="signal-orbit orbit-two" />
            <div className="signal-orbit orbit-three" />
            <div className="orbit-core">
              <Sparkles size={19} />
              <span>10+ years</span>
              <small>making work<br />flow better</small>
            </div>
            <span className="orbit-label label-top">SUPPORT / 01</span>
            <span className="orbit-label label-right">TRUST / 02</span>
            <span className="orbit-label label-bottom">PEOPLE / 03</span>
            <div className="hero-note"><span>Based in</span><strong>Magalang, PH</strong><MapPin size={14} /></div>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </section>

        <section className="metrics-strip section-frame" aria-label="Career highlights">
          <div className="metric"><strong>100<span>%</span></strong><span>team quality score</span></div>
          <div className="metric"><strong>20<span>+</span></strong><span>people led</span></div>
          <div className="metric"><strong>90<span>%</span></strong><span>B2B CSAT</span></div>
          <div className="metric"><strong>4<span>mo.</span></strong><span>to early promotion</span></div>
        </section>

        <section className="statement section-frame" id="approach">
          <div className="section-kicker"><span>02</span><span>What I bring</span></div>
          <div className="statement-content">
            <h2>Good operations feel <em>quiet.</em></h2>
            <p>They make the customer feel heard, the team feel supported, and the details stay where they belong. I bring structure to busy environments without losing the human side of the work.</p>
          </div>
        </section>

        <section className="focus-section section-frame">
          <div className="section-kicker"><span>03</span><span>Three ways I help</span></div>
          <div className="focus-grid">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              const isActive = activeFocus === area.id;
              return (
                <button className={isActive ? 'focus-card active' : 'focus-card'} key={area.id} onClick={() => setActiveFocus(isActive ? 'all' : area.id)}>
                  <div className="focus-card-top"><Icon size={21} /><span>0{focusAreas.indexOf(area) + 1}</span></div>
                  <h3>{area.label}</h3>
                  <p>{area.description}</p>
                  <span className="focus-arrow">{isActive ? <Check size={17} /> : <ChevronRight size={17} />}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="experience-section section-frame" id="experience">
          <div className="section-heading-row">
            <div className="section-kicker"><span>04</span><span>Selected experience</span></div>
            <div className="filter-note"><span className="filter-pulse" /> {activeFocus === 'all' ? 'All chapters' : `Showing ${focusAreas.find((area) => area.id === activeFocus)?.label}`}</div>
          </div>
          <div className="experience-list">
            {visibleExperiences.map((experience) => (
              <article
                className="experience-item"
                key={experience.index}
                role="button"
                tabIndex={0}
                aria-label={`View details for ${experience.role} at ${experience.company}`}
                onClick={() => setSelectedExperience(experience)}
                onKeyDown={(event) => handleExperienceKeyDown(event, experience)}
              >
                <div className="experience-index">{experience.index}</div>
                <div className="experience-main">
                  <div className="experience-meta"><span>{experience.period}</span><span>{experience.location}</span></div>
                  <h3>{experience.role}</h3>
                  <p className="company">{experience.company}</p>
                  <p className="experience-summary">{experience.summary}</p>
                  <ul>
                    {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                </div>
                <div className="experience-tag">{experience.category === 'trust' ? 'Trust & safety' : experience.category === 'support' ? 'Customer support' : 'Operations'} <ArrowUpRight size={12} /></div>
              </article>
            ))}
          </div>
          {activeFocus !== 'all' && <button className="reset-filter" onClick={() => setActiveFocus('all')}>View all experience <ArrowUpRight size={15} /></button>}
        </section>

        <section className="toolkit-section section-frame">
          <div className="toolkit-copy">
            <div className="section-kicker"><span>05</span><span>Working toolkit</span></div>
            <h2>Comfortable in<br /><em>the details.</em></h2>
            <p>From support queues and compliance dashboards to documentation and creative tools, I learn the system and help it run more clearly.</p>
          </div>
          <div className="toolkit-list">
            {tools.map((tool, index) => <span key={tool}><i>0{index + 1}</i>{tool}</span>)}
          </div>
        </section>

        <section className="education-section section-frame">
          <div className="education-icon"><GraduationCap size={23} /></div>
          <div><span className="mini-label">Education</span><h3>Bachelor of Science in Information Technology</h3><p>Systems Plus College Foundation <span>·</span> Angeles City, Philippines <span>·</span> 2011—2015</p></div>
          <Code2 className="education-code" size={52} strokeWidth={1} />
        </section>

        <section className="contact-section section-frame" id="contact">
          <div className="contact-left">
            <div className="section-kicker light"><span>06</span><span>Let’s work well</span></div>
            <h2>Have a good<br /><em>problem?</em></h2>
          </div>
          <div className="contact-right">
            <p>For supervisory, operations, customer support, or virtual assistant opportunities, I’m ready to bring a clear head and a steady hand.</p>
            <a className="contact-email" href="mailto:axlrose.aquino@gmail.com">axlrose.aquino@gmail.com <ArrowUpRight size={17} /></a>
            <div className="contact-details"><span><MapPin size={15} /> Magalang, Pampanga, Philippines</span><span><Languages size={15} /> English · Filipino</span></div>
            <div className="contact-actions"><a href="mailto:axlrose.aquino@gmail.com" className="button button-light"><Mail size={16} /> Email Axl</a><button onClick={printResume} className="button button-outline"><FileText size={16} /> Print CV</button></div>
          </div>
        </section>
      </main>

      {selectedExperience && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeExperience();
        }}>
          <section className="experience-modal" role="dialog" aria-modal="true" aria-labelledby="experience-modal-title">
            <button className="modal-close" onClick={closeExperience} aria-label="Close experience details"><X size={19} /></button>
            <div className="modal-topline"><span>{selectedExperience.index} / 04</span><span>{selectedExperience.category === 'trust' ? 'Trust & safety' : selectedExperience.category === 'support' ? 'Customer support' : 'Operations'}</span></div>
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">{selectedExperience.period} <span>·</span> {selectedExperience.location}</p>
                <h2 id="experience-modal-title">{selectedExperience.role}</h2>
                <p className="modal-company">{selectedExperience.company}</p>
              </div>
              <div className="modal-signal"><CircleDot size={23} /><span>FIELD<br />NOTES</span></div>
            </div>
            <p className="modal-context">{selectedExperience.context}</p>
            <div className="modal-metrics">
              {selectedExperience.metrics.map((metric) => <div className="modal-metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
            </div>
            <div className="modal-details">
              <div>
                <p className="modal-label">What I worked on</p>
                <ul>{selectedExperience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              </div>
              <div>
                <p className="modal-label">Tools &amp; practices</p>
                <div className="modal-tools">{selectedExperience.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
              </div>
            </div>
          </section>
        </div>
      )}

      <footer className="site-footer section-frame">
        <span>© 2026 Axl Rose Perez Aquino</span>
        <span className="footer-center"><Star size={13} fill="currentColor" /> Built for thoughtful work</span>
        <a href="mailto:axlrose.aquino@gmail.com">Get in touch <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  );
}

export default App;

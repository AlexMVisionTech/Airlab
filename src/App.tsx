import { FormEvent, Fragment, useEffect, useRef, useState } from "react";

type PageInfo = { eyebrow: string; title: string; intro: string };

const pageInfo: Record<string, PageInfo> = {
  "/about": {
    eyebrow: "About AIRLAB",
    title: "African intelligence. Global responsibility.",
    intro:
      "AIRLAB is a multidisciplinary research hub advancing the science, security and responsible application of artificial intelligence across Africa.",
  },
  "/who-we-are": {
    eyebrow: "Who we are",
    title: "A research institution built for Africa’s AI future.",
    intro:
      "Based at the Kenya School of Government in Nairobi, we unite academia, government, industry and researchers around trusted AI adoption.",
  },
  "/leadership": {
    eyebrow: "Leadership & governance",
    title: "Directed by purpose. Accountable by design.",
    intro:
      "AIRLAB’s institutional model aligns research leadership, public responsibility and multidisciplinary expertise.",
  },
  "/ai-research": {
    eyebrow: "AI research",
    title: "Transforming rigorous research into real-world impact.",
    intro:
      "We conduct multidisciplinary research spanning foundational AI science and applied solutions, contributing to knowledge creation and measurable impact.",
  },
  "/ai-innovation": {
    eyebrow: "AI innovation",
    title: "From discovery to responsible deployment.",
    intro:
      "Our innovation programmes translate advanced research into practical, scalable and responsible solutions for Africa’s most consequential challenges.",
  },
  "/ai-security": {
    eyebrow: "AI security",
    title: "Securing intelligent systems across their lifecycle.",
    intro:
      "We research the safety, robustness and resilience of AI systems so organisations can adopt intelligence with confidence.",
  },
  "/projects": {
    eyebrow: "Projects",
    title: "Research in action.",
    intro:
      "AIRLAB programmes connect technical inquiry, policy insight and deployment expertise to create trusted AI outcomes.",
  },
  "/reports": {
    eyebrow: "Reports & resources",
    title: "Knowledge for responsible AI leadership.",
    intro:
      "Explore AIRLAB frameworks, responsibility models, research outputs and practical resources.",
  },
  "/news": {
    eyebrow: "News & insights",
    title: "Ideas shaping Africa’s AI future.",
    intro: "Analysis, institutional updates and research perspectives from the AIRLAB community.",
  },
  "/careers": {
    eyebrow: "Careers",
    title: "Build the future of artificial intelligence.",
    intro:
      "Join an open, supportive research culture where ideas are encouraged, experimentation is valued and learning never stops.",
  },
  "/network": {
    eyebrow: "The AIRLAB network",
    title: "Progress happens when disciplines meet.",
    intro:
      "Connect with researchers, institutions, public agencies and technology leaders advancing secure and responsible AI.",
  },
  "/opportunities": {
    eyebrow: "Opportunities",
    title: "Do research that matters. With AIRLAB.",
    intro:
      "Fellowships, doctoral scholarships, innovation calls and internships — join the AIRLAB network working on Africa’s most pressing AI security questions.",
  },
  "/events": {
    eyebrow: "Events & convenings",
    title: "Convening Africa’s AI security community.",
    intro:
      "Roundtables, workshops and symposia that connect researchers, policymakers and industry around secure, responsible AI.",
  },
  "/contact": {
    eyebrow: "Contact AIRLAB",
    title: "Let’s advance trusted AI together.",
    intro:
      "Whether you are seeking collaboration, have a research question or want to learn more about our work, we are here to connect.",
  },
};

const partnerLogos = [
  { src: "/images/partners/ksg.png", alt: "Kenya School of Government" },
  {
    src: "/images/partners/micde.png",
    alt: "Ministry of Information, Communications and the Digital Economy",
  },
  { src: "/images/partners/uon.png", alt: "University of Nairobi" },
  { src: "/images/partners/nc4.png", alt: "National Computer and Cybercrimes Coordination Committee" },
  { src: "/images/partners/partner-black.png", alt: "AIRLAB partner" },
];

const pillars = [
  {
    title: "Academia",
    text: "Academic research forms the foundation of AIRLAB. Universities and research groups help surface emerging questions, deepen understanding and identify novel solutions.",
  },
  {
    title: "Industry",
    text: "Large and small organisations bring real-world experience of developing, deploying and securing AI — revealing pressures, threats and gaps that guide research focus and new capabilities.",
  },
  {
    title: "Government",
    text: "Public institutions collaborate with partners to translate AI security insight into tools, techniques and capabilities that strengthen national resilience.",
  },
];

const opportunityAreas = [
  {
    title: "AI supply chain security",
    text: "Pre-trained models and complex dependencies can introduce hidden risks. Strengthening supply chains supports safer, more trustworthy AI.",
  },
  {
    title: "Agentic AI security",
    text: "As AI systems gain more agency, they face greater exposure to misuse or attack. Strong security foundations help maintain trust in real-world use.",
  },
  {
    title: "Secure compute & infrastructure",
    text: "AI depends on secure compute, networks and access controls. Protecting these layers helps ensure AI systems operate safely, reliably and at scale.",
  },
];

const insights = [
  {
    date: "12 Jan 2026",
    category: "Responsible AI",
    title: "Building Trust in Artificial Intelligence Through Explainability and Transparency",
    text: "Why openness, accountability and clarity are foundational to responsible AI deployment.",
    href: "https://www.airlab.africa/building-trust-in-artificial-intelligence-through-explainability-and-transparency/",
  },
  {
    date: "12 Jan 2026",
    category: "Applied Research",
    title: "From Data to Decisions: Advancing AI Research Through Real-World Applications",
    text: "Bridging the gap between laboratory research and practical, high-value applications.",
    href: "https://www.airlab.africa/from-data-to-decisions-advancing-ai-research-through-real-world-applications/",
  },
  {
    date: "12 Apr 2025",
    category: "Governance",
    title: "The Role of Responsible AI in Shaping the Future of Intelligence",
    text: "How ethical, transparent and accountable systems enable sustainable innovation.",
    href: "https://www.airlab.africa/the-role-of-responsible-ai-in-shaping-the-future-of-intelligence/",
  },
];

const researchInsights = [
  {
    source: "AIRLAB & Kenya School of Government",
    title: "Securing AI in Public Administration",
    text: "Guidance for public institutions on governing AI risk across procurement, deployment and oversight.",
    href: "/reports",
  },
  {
    source: "University of Nairobi",
    title: "Adversarial Robustness in African-Language Models",
    text: "Findings on the failure modes and attack surfaces of language models built for African contexts.",
    href: "/reports",
  },
  {
    source: "NC4 Kenya",
    title: "Threat Landscape for National AI Infrastructure",
    text: "An assessment of emerging threats to the compute, data and network layers underpinning national AI systems.",
    href: "/reports",
  },
  {
    source: "Ministry of ICT & Digital Economy",
    title: "AI Readiness for the Digital Economy",
    text: "How Kenya's digital economy can adopt AI with confidence — readiness, capability and policy foundations.",
    href: "/reports",
  },
  {
    source: "AIRLAB & University of Nairobi",
    title: "Towards a Systematic Approach to AI Supply Chain Security",
    text: "Securing the AI supply chain is foundational to organisational and societal resilience.",
    href: "/reports",
  },
  {
    source: "AIRLAB",
    title: "Attacks to Resilience: AI in Critical Infrastructure",
    text: "Exploring security risks from adversarial AI and AI adoption in critical national infrastructure.",
    href: "/reports",
  },
];

const opportunities = [
  {
    status: "Live",
    logo: "/images/airlab-logo.png",
    logoAlt: "AIRLAB",
    posted: "12 January 2026",
    deadline: "28 February 2027",
    title: "AI Security Research Fellowship",
    text: "A 12-month programme for early-career researchers to pursue threat-informed AI security research within AIRLAB, with mentorship and publication support.",
    href: "/opportunities",
  },
  {
    status: "Live",
    logo: "/images/partners/uon.png",
    logoAlt: "University of Nairobi",
    posted: "12 January 2026",
    deadline: "15 March 2027",
    title: "PhD Scholarships: Secure & Responsible AI",
    text: "Fully funded doctoral positions with the University of Nairobi researching robustness, assurance and governance of AI systems in African settings.",
    href: "/opportunities",
  },
  {
    status: "Live",
    logo: "/images/partners/ksg.png",
    logoAlt: "Kenya School of Government",
    posted: "2 February 2026",
    deadline: "30 April 2027",
    title: "Innovation Call: Securing Public-Sector AI",
    text: "Grants and mentorship for teams building secure, responsible AI deployments across African public institutions.",
    href: "/opportunities",
  },
  {
    status: "Live",
    logo: "/images/airlab-logo.png",
    logoAlt: "AIRLAB",
    posted: "2 February 2026",
    deadline: "Rolling applications",
    title: "Research Internship Programme",
    text: "Three to six month placements giving students and recent graduates hands-on experience across AIRLAB research programmes.",
    href: "/opportunities",
  },
  {
    status: "Live",
    logo: "/images/partners/micde.png",
    logoAlt: "Ministry of Information, Communications and the Digital Economy",
    posted: "2 February 2026",
    deadline: "Rolling applications",
    title: "Visiting Researcher Programme",
    text: "Sabbatical and exchange placements for established researchers working on questions aligned with AIRLAB’s strategic focus areas.",
    href: "/opportunities",
  },
  {
    status: "Past",
    logo: "/images/partners/nc4.png",
    logoAlt: "National Computer and Cybercrimes Coordination Committee",
    posted: "10 January 2026",
    deadline: "31 May 2026",
    title: "Community AI Security Literacy Grant",
    text: "Funding for organisations raising awareness and capability in AI security among underserved communities across the region.",
    href: "/opportunities",
  },
];

const events = [
  {
    fullDate: "26 February 2026",
    location: "Nairobi, Kenya",
    status: "Past",
    title: "Nairobi AI Security Roundtable",
    text: "A closed-door roundtable bringing together government, industry and academia to examine emerging AI security risks.",
    href: "/events",
  },
  {
    fullDate: "14 March 2026",
    location: "Lower Kabete, Kenya",
    status: "Past",
    title: "Responsible AI East Africa Workshop",
    text: "A hands-on workshop on embedding fairness, transparency and accountability into public-sector AI deployment.",
    href: "/events",
  },
  {
    fullDate: "22 April 2026",
    location: "Kigali, Rwanda",
    status: "Past",
    title: "AIRLAB at the Africa Cybersecurity Forum",
    text: "AIRLAB convenes a session on securing national AI infrastructure with partners from across the continent.",
    href: "/events",
  },
  {
    fullDate: "9 June 2026",
    location: "Nairobi, Kenya",
    status: "Past",
    title: "AI Security Research Symposium",
    text: "Our annual symposium showcases research outputs, doctoral work and collaboration outcomes from the AIRLAB network.",
    href: "/events",
  },
  {
    fullDate: "25 February 2027",
    location: "Nairobi, Kenya",
    status: "Upcoming",
    title: "Nairobi AI Security Roundtable 2027",
    text: "The 2027 edition of our closed-door roundtable on emerging AI security risks, hosted with government and industry partners.",
    href: "/events",
  },
  {
    fullDate: "12 March 2027",
    location: "Lower Kabete, Kenya",
    status: "Upcoming",
    title: "Responsible AI East Africa Workshop 2027",
    text: "A hands-on workshop on embedding fairness, transparency and accountability into public-sector AI deployment.",
    href: "/events",
  },
];

const homeOpps = [
  {
    logo: "/images/partners/uon.png",
    logoAlt: "University of Nairobi",
    title: "PhD Opportunities",
    text: "Fully funded doctoral positions researching robustness, assurance and governance of AI systems in African settings.",
    href: "/opportunities",
  },
  {
    logo: "/images/partners/ksg.png",
    logoAlt: "Kenya School of Government",
    title: "Research Fellowships",
    text: "A 12-month residential fellowship for early-career researchers pursuing threat-informed AI security research.",
    href: "/opportunities",
  },
  {
    logo: "/images/partners/nc4.png",
    logoAlt: "National Computer and Cybercrimes Coordination Committee",
    title: "Innovation Calls",
    text: "Grants and mentorship for teams building secure, responsible AI deployments across public institutions.",
    href: "/opportunities",
  },
];

function Chevron() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="lm-chevron">
      <path d="M10.976 9.999 6.852 5.874 8.03 4.695 13.333 10 8.03 15.302l-1.178-1.179L10.976 10Z" />
    </svg>
  );
}

function LearnMore({
  light = false,
  onClick,
  children = "Learn More",
}: {
  light?: boolean;
  onClick: () => void;
  children?: string;
}) {
  return (
    <button className={`lm-link ${light ? "lm-link--light" : ""}`} onClick={onClick}>
      <span className="lm-copy">
        {children}
        <i className="lm-underline" />
      </span>
      <Chevron />
    </button>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return down ? (
    <svg viewBox="0 0 12 8" aria-hidden="true">
      <path d="m1 1 5 5 5-5" />
    </svg>
  ) : (
    <svg viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 15 15 3M6 3h9v9" />
    </svg>
  );
}

function go(path: string) {
  if (path.startsWith("http")) {
    window.open(path, "_blank", "noopener,noreferrer");
    return;
  }
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

type SortField = "date" | "name";

function sortItems<T extends { title: string }>(
  items: T[],
  field: SortField,
  asc: boolean,
  getDate: (item: T) => number,
) {
  return [...items].sort((a, b) => {
    if (field === "date") {
      const da = getDate(a);
      const db = getDate(b);
      return asc ? da - db : db - da;
    }
    return asc ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
  });
}

function SortDropdown({
  field,
  asc,
  onSort,
}: {
  field: SortField;
  asc: boolean;
  onSort: (field: SortField, asc: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const options: [string, SortField, boolean][] = [
    ["Oldest to Newest", "date", true],
    ["Newest to Oldest", "date", false],
    ["A to Z", "name", true],
    ["Z to A", "name", false],
  ];
  return (
    <div className={`sort ${open ? "is-open" : ""}`}>
      <button
        className="sort-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        Sort by: {field === "date" ? "Date" : "Name"}
        <svg viewBox="0 0 20 20" aria-hidden="true" className="sort-chevron">
          <path d="M9.99992 12.4992 6.46436 8.9637 7.64287 7.78516 9.99992 10.1422 12.3569 7.78516 13.5354 8.9637 9.99992 12.4992Z" />
        </svg>
      </button>
      {open && (
        <>
          <button
            className="sort-backdrop"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="sort-menu">
            {options.map(([label, optField, optAsc]) => (
              <button
                key={label}
                className={`sort-option ${
                  field === optField && asc === optAsc ? "is-sorted" : ""
                }`}
                onClick={() => {
                  onSort(optField, optAsc);
                  setOpen(false);
                }}
              >
                <span className="sort-check" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <rect x="0.75" y="0.75" width="18.5" height="18.5" />
                    <path d="M6 10.5 8.5 13 14 7" />
                  </svg>
                </span>
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <button
      className={`brand ${light ? "brand-light" : ""}`}
      onClick={() => go("/")}
      aria-label="AIRLAB home"
    >
      <img className="brand-logo" src="/images/airlab-logo.png" alt="AIRLAB" />
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const nav: [string, string][] = [
    ["Research", "/ai-research"],
    ["Opportunities", "/opportunities"],
    ["News", "/news"],
    ["Events", "/events"],
    ["About", "/about"],
  ];
  const navigate = (href: string) => {
    setOpen(false);
    go(href);
  };
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <button className="nav-link" key={href} onClick={() => navigate(href)}>
              {label}
            </button>
          ))}
          <button className="nav-cta" onClick={() => navigate("/contact")}>
            Contact Us
          </button>
        </nav>
        <button
          className={`menu-toggle ${open ? "active" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function HeroTitle() {
  const words = "Advancing AI security for a resilient digital Africa.".split(" ");
  const accent = new Set(["resilient", "digital", "Africa."]);
  return (
    <h1>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="hw">
            <span
              className={`hw-inner${accent.has(w) ? " is-accent" : ""}`}
              style={{ animationDelay: `${(0.3 + i * 0.07).toFixed(2)}s` }}
            >
              {w}
            </span>
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}

function Home() {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [openArea, setOpenArea] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onScroll = () => {
      const el = heroRef.current;
      if (el) el.style.setProperty("--hero-scroll", String(Math.min(window.scrollY, 900)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const sortedNews = sortItems(insights, sortField, sortAsc, (item) =>
    new Date(item.date).getTime(),
  );
  const sliderStep = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / researchInsights.length : 0;
  };
  const moveSlider = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollLeft + dir * sliderStep(), behavior: "smooth" });
  };
  const goToSlide = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * sliderStep(), behavior: "smooth" });
  };
  return (
    <main>
      <section className="hero" ref={heroRef}>
        <div className="hero-media">
          <img
            src="/images/airlab-hero.png"
            alt="African AI researchers collaborating in a computing laboratory"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-aurora" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="hero-grid">
          <div className="hero-content">
            <HeroTitle />
            <p className="hero-copy fade-item" style={{ animationDelay: "0.75s" }}>
              Bringing together research, innovation and strategic partnerships to build secure,
              trustworthy and responsible artificial intelligence for Africa and beyond.
            </p>
            <div className="button-row">
              <button
                className="button button-light fade-item"
                style={{ animationDelay: "0.85s" }}
                onClick={() => go("/about")}
              >
                Discover AIRLAB <Arrow />
              </button>
              <button
                className="button button-ghost fade-item"
                style={{ animationDelay: "0.95s" }}
                onClick={() => go("/ai-research")}
              >
                Explore our research <Arrow />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="words section">
        <div className="container">
          <h2>
            AIRLAB brings together academia, industry and government to advance Africa’s leadership
            in AI security research.
          </h2>
        </div>
      </section>
      <div className="dotted-wrap">
        <section className="partners section">
          <div className="container">
            <h3>Partners</h3>
            <div className="marquee">
              <div className="marquee-track">
                {[...partnerLogos, ...partnerLogos].map((logo, i) => (
                  <div className="marquee-item" key={i}>
                    <img src={logo.src} alt={logo.alt} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="pillars section">
          <div className="container">
            <h3>AIRLAB pillars</h3>
            <div className="opp-grid">
              {pillars.map((item) => (
                <article className="pillar-card" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="lm-row">
              <LearnMore onClick={() => go("/network")}>
                Learn more about AIRLAB pillars
              </LearnMore>
            </div>
          </div>
        </section>
      </div>
      <section className="areas section">
        <div className="container">
          <h3>Opportunity areas</h3>
          <div className="areas-grid">
            <div className="areas-image">
              <img
                src="/images/research-collaboration.webp"
                alt="AIRLAB researchers collaborating on AI security"
                loading="lazy"
              />
            </div>
            <div className="areas-list">
              {opportunityAreas.map((item, i) => (
                <div className={`acc-item ${openArea === i ? "is-open" : ""}`} key={item.title}>
                  <button
                    className="acc-trigger"
                    onClick={() => setOpenArea(openArea === i ? -1 : i)}
                    aria-expanded={openArea === i}
                  >
                    <h4>{item.title}</h4>
                    <span className="acc-icon" aria-hidden="true">
                      <i className="acc-h" />
                      <i className="acc-v" />
                    </span>
                  </button>
                  <div className="acc-content">
                    <div className="acc-inner">
                      <p>{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="ri-section section">
        <img
          className="ri-bg"
          src="/images/computing-research.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="container">
          <div className="ri-head">
            <h3>Research Insights</h3>
            <p>Discover AIRLAB’s latest findings</p>
          </div>
          <div
            className="ri-slider"
            ref={trackRef}
            onScroll={() => {
              const el = trackRef.current;
              if (!el) return;
              const step = el.scrollWidth / researchInsights.length;
              setSlide(Math.min(researchInsights.length - 1, Math.round(el.scrollLeft / step)));
            }}
          >
            <div className="ri-track">
              {researchInsights.map((item) => (
                <button
                  className="ri-card"
                  key={item.title}
                  onClick={() => go(item.href)}
                >
                  <span className="ri-tag">{item.source}</span>
                  <div className="ri-body">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                  <span className="ri-learn">
                    <span className="lm-copy">
                      Learn More
                      <i className="lm-underline" />
                    </span>
                    <Chevron />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="ri-controls">
            <div className="ri-dots">
              {researchInsights.map((_, i) => (
                <button
                  key={i}
                  className={`ri-dot ${slide === i ? "is-active" : ""}`}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="ri-arrows">
              <button className="ri-arrow" onClick={() => moveSlider(-1)} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5 5 12l7 7" />
                  <path d="M5 12h14" />
                </svg>
              </button>
              <button className="ri-arrow" onClick={() => moveSlider(1)} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 5 7 7-7 7" />
                  <path d="M19 12H5" />
                </svg>
              </button>
            </div>
          </div>
          <div className="ri-bottom">
            <p>Academia and innovation work together</p>
            <LearnMore light onClick={() => go("/ai-research")} />
          </div>
        </div>
      </section>
      <section className="lo-section section">
        <div className="container">
          <div className="lo-head">
            <h3>Live opportunities</h3>
            <p>Work with leading institutions on the pressing challenges.</p>
          </div>
          <div className="lo-grid">
            {homeOpps.map((item) => (
              <article className="lo-card" key={item.title}>
                <div className="lo-logo">
                  <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                </div>
                <div className="lo-body">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <div className="lo-learn">
                  <LearnMore onClick={() => go(item.href)} />
                </div>
              </article>
            ))}
          </div>
          <div className="lo-bottom">
            <p>See all fellowship &amp; PhD opportunities</p>
            <button className="lasr-btn" onClick={() => go("/opportunities")}>
              Browse all
            </button>
          </div>
        </div>
      </section>
      <section className="news-section section">
        <div className="container">
          <div className="news-head">
            <h3>Latest news</h3>
            <SortDropdown
              field={sortField}
              asc={sortAsc}
              onSort={(field, asc) => {
                setSortField(field);
                setSortAsc(asc);
              }}
            />
          </div>
          <div className="news-grid">
            {sortedNews.map((item, i) => (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className={`news-card ${i === 0 ? "is-lead" : ""}`}
                key={item.title}
              >
                <div className="news-toppers">
                  <span className="news-tag">{item.category}</span>
                  <span className="news-date">{item.date}</span>
                </div>
                <div className="news-body">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <span className="news-learn">
                  <span className="lm-copy">
                    Learn More
                    <i className="lm-underline" />
                  </span>
                  <Chevron />
                </span>
              </a>
            ))}
          </div>
          <div className="news-end">
            <button className="lasr-btn" onClick={() => go("/news")}>
              News
            </button>
          </div>
        </div>
      </section>
      <KeySection />
      <CTA />
    </main>
  );
}

function KeySection() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section className="key-section section">
      <div className="container">
        <div className="key-head">
          <h3>Working on key research &amp; innovation?</h3>
        </div>
        <div className="key-card">
          <img
            className="key-bg"
            src="/images/research-collaboration.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="key-copy">
            <h2>Tell us about your research</h2>
            <p>
              Provide a short overview of the system, dataset or scenario you are exploring,
              including the context in which it is developed or deployed. This helps identify
              whether a potential collaboration aligns with AIRLAB’s research focus.
            </p>
          </div>
          <form className="key-form" onSubmit={submit}>
            <div className="key-field-row">
              <label>
                First name
                <input required name="firstName" />
              </label>
              <label>
                Last name
                <input required name="lastName" />
              </label>
            </div>
            <div className="key-field-row">
              <label>
                Email
                <input required type="email" name="email" />
              </label>
              <label>
                Job title
                <input required name="jobTitle" />
              </label>
            </div>
            <label>
              Organisation
              <input required name="organisation" />
            </label>
            <label>
              Message
              <textarea required name="message" rows={4} />
            </label>
            <button className="lasr-btn" type="submit">
              {sent ? "Received" : "Submit"}
            </button>
            {sent && (
              <p className="key-note" role="status">
                Thank you. Your submission has been prepared for the AIRLAB research team.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <section className="cta-section section">
      <div className="container">
        <div className="cta-card">
          <img
            className="cta-bg"
            src="/images/computing-research.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <h3>Stay connected with the latest AIRLAB opportunities</h3>
          <form
            className="nl-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
          >
            <label>
              First name
              <input required name="firstName" />
            </label>
            <label>
              Last name
              <input required name="lastName" />
            </label>
            <label className="nl-email">
              Email
              <input required type="email" name="email" />
            </label>
            <div className="nl-submit">
              <button className="lasr-btn lasr-btn--invert" type="submit">
                {subscribed ? "Subscribed" : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const pathways: Record<string, [string, string][]> = {
  "/about": [
    [
      "Our mission",
      "Advance AI security for a resilient digital Africa through research, responsible innovation and strategic partnership.",
    ],
    [
      "Our vision",
      "An Africa that confidently shapes, secures and benefits from the future of artificial intelligence.",
    ],
    [
      "Our approach",
      "Multidisciplinary, evidence-led and grounded in the needs of institutions and communities.",
    ],
  ],
  "/who-we-are": [
    [
      "Research-led",
      "Scientific rigour and multidisciplinary inquiry are the foundation of everything we do.",
    ],
    [
      "Africa-centred",
      "Our work addresses African realities while contributing to global knowledge and standards.",
    ],
    [
      "Collaborative",
      "We create the conditions for academia, government and industry to solve complex problems together.",
    ],
  ],
  "/leadership": [
    [
      "Research direction",
      "Clear priorities align scientific excellence with societal and institutional needs.",
    ],
    [
      "Institutional oversight",
      "Accountable structures guide responsible operations and programme delivery.",
    ],
    [
      "External collaboration",
      "Partnerships extend expertise while maintaining shared standards and purpose.",
    ],
  ],
  "/ai-research": [
    [
      "Scientific rigour",
      "Strong theoretical foundations, robust experimentation and peer-reviewed methods.",
    ],
    [
      "Interdisciplinary collaboration",
      "Computer science, data science, ethics, social science and policy.",
    ],
    [
      "Impact orientation",
      "Research designed to inform practice, influence policy and enable deployment.",
    ],
  ],
  "/ai-innovation": [
    [
      "Applied experimentation",
      "Testing ideas in real contexts to understand performance, risk and value.",
    ],
    [
      "Responsible scale",
      "Building governance and assurance into innovation from its earliest stages.",
    ],
    [
      "Ecosystem development",
      "Connecting technical talent, institutions and partners around shared challenges.",
    ],
  ],
  "/ai-security": [
    [
      "Secure by design",
      "Threat modelling and risk controls integrated throughout the AI lifecycle.",
    ],
    [
      "Robustness & assurance",
      "Testing systems against failure, manipulation and emerging adversarial threats.",
    ],
    [
      "Institutional resilience",
      "Helping organisations develop the capability to govern AI security risk.",
    ],
  ],
  "/projects": [
    [
      "Research initiatives",
      "Multidisciplinary programmes addressing priority AI security and governance questions.",
    ],
    [
      "Applied programmes",
      "Structured pathways from problem definition through experimentation and deployment.",
    ],
    [
      "Partnership projects",
      "Collaborative work with public, academic and technology institutions.",
    ],
  ],
  "/careers": [
    [
      "Meaningful work",
      "Contribute to questions with long-term significance for Africa and the world.",
    ],
    [
      "Research culture",
      "A supportive environment for curiosity, experimentation and continuous learning.",
    ],
    [
      "Shared growth",
      "Work across disciplines and institutions while developing specialist expertise.",
    ],
  ],
  "/network": [
    [
      "Researchers",
      "Contribute technical, policy and interdisciplinary insight to shared programmes.",
    ],
    [
      "Institutions",
      "Build durable research and capacity partnerships across sectors and borders.",
    ],
    [
      "Innovation partners",
      "Test and translate responsible AI solutions in real-world environments.",
    ],
  ],
  "/opportunities": [
    [
      "Open to African talent",
      "We prioritise researchers and teams working on African contexts and challenges.",
    ],
    [
      "Mentored research",
      "Every placement pairs participants with senior AIRLAB researchers and partners.",
    ],
    [
      "Pathways to impact",
      "Outputs feed publications, policy guidance and real-world deployment.",
    ],
  ],
  "/events": [
    [
      "Curated convenings",
      "Small, focused gatherings designed for genuine exchange, not spectacle.",
    ],
    [
      "Cross-sector dialogue",
      "Government, academia, industry and civil society in the same room.",
    ],
    [
      "Open participation",
      "Most events are open to the AIRLAB network — subscribe for invitations.",
    ],
  ],
};

function StandardPage({ path }: { path: string }) {
  const info = pageInfo[path] || pageInfo["/about"];
  if (path === "/reports") return <ReportsPage info={info} />;
  if (path === "/news") return <NewsPage info={info} />;
  if (path === "/contact") return <ContactPage info={info} />;
  if (path === "/opportunities") return <OpportunitiesPage info={info} />;
  if (path === "/events") return <EventsPage info={info} />;
  const items = pathways[path] || pathways["/about"];
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container pg-intro">
          <h2>
            {path === "/careers"
              ? "Research with purpose. Grow with a community."
              : "Excellence in research. Responsibility in practice."}
          </h2>
          <p>
            AIRLAB brings technical expertise together with institutional knowledge and societal
            context. This is how we produce research that is rigorous, relevant and ready to create
            impact.
          </p>
        </div>
        <div className="container tiles-grid">
          {items.map(([title, text], i) => (
            <article className="tile" key={title}>
              <span>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="split-feature section">
        <div className="container split-grid">
          <div className="split-image">
            <img
              src={
                path === "/ai-security"
                  ? "/images/computing-research.webp"
                  : "/images/research-collaboration.webp"
              }
              alt=""
              loading="lazy"
            />
          </div>
          <div className="split-copy">
            <p className="eyebrow">The AIRLAB model</p>
            <h2>Local context. International standards. Shared progress.</h2>
            <p>
              Our work is grounded in Africa’s needs and connected to the global research
              community—turning collaboration into knowledge, capability and trusted systems.
            </p>
            <button
              className="lasr-btn"
              onClick={() => go(path === "/careers" ? "/contact" : "/network")}
            >
              {path === "/careers" ? "Enquire about opportunities" : "Work with AIRLAB"}
            </button>
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

function PageHero({ info }: { info: PageInfo }) {
  return (
    <section className="pg-hero">
      <img
        className="pg-hero-bg"
        src="/images/computing-research.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
      />
      <div className="container pg-hero-inner">
        <h1>{info.title}</h1>
        <p>{info.intro}</p>
      </div>
    </section>
  );
}

function ReportsPage({ info }: { info: PageInfo }) {
  const docs = [
    [
      "Governance",
      "AIRLAB Internal Responsibility Matrix",
      "A practical model defining internal responsibility and accountability.",
      "https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf",
    ],
    [
      "Framework",
      "AIRLAB Relational Diagram",
      "The relationships connecting research, governance and institutional action.",
      "https://www.airlab.africa/wp-content/uploads/2026/02/relational-diagram.pdf",
    ],
  ];
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container">
          <div className="news-head">
            <h3>Featured resources</h3>
          </div>
          <div className="news-grid">
            {docs.map(([type, title, text, href]) => (
              <a className="news-card" href={href} target="_blank" rel="noreferrer" key={title}>
                <div className="news-toppers">
                  <span className="news-tag">{type}</span>
                  <span className="news-date">PDF</span>
                </div>
                <div className="news-body">
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
                <span className="news-learn">
                  <span className="lm-copy">
                    Learn More
                    <i className="lm-underline" />
                  </span>
                  <Chevron />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

function NewsPage({ info }: { info: PageInfo }) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const sortedNews = sortItems(insights, sortField, sortAsc, (item) =>
    new Date(item.date).getTime(),
  );
  const featured = insights[0];
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container featured-block">
          <h2>Featured</h2>
          <a
            className="featured-card"
            href={featured.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="news-toppers">
              <span className="news-tag">{featured.category}</span>
              <span className="news-date">{featured.date}</span>
            </div>
            <div className="featured-body">
              <h3>{featured.title}</h3>
              <p>{featured.text}</p>
            </div>
            <span className="news-learn">
              <span className="lm-copy">
                Learn More
                <i className="lm-underline" />
              </span>
              <Chevron />
            </span>
          </a>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="news-head">
            <h3>Latest news</h3>
            <SortDropdown
              field={sortField}
              asc={sortAsc}
              onSort={(field, asc) => {
                setSortField(field);
                setSortAsc(asc);
              }}
            />
          </div>
          <div className="news-grid">
            {sortedNews.map((item) => (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="news-card"
                key={item.title}
              >
                <div className="news-toppers">
                  <span className="news-tag">{item.category}</span>
                  <span className="news-date">{item.date}</span>
                </div>
                <div className="news-body">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <span className="news-learn">
                  <span className="lm-copy">
                    Learn More
                    <i className="lm-underline" />
                  </span>
                  <Chevron />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

function OpportunitiesPage({ info }: { info: PageInfo }) {
  const [live, setLive] = useState(true);
  const [past, setPast] = useState(true);
  const [slide, setSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const featured = opportunities.slice(0, 3);
  const filtered = opportunities.filter(
    (item) => (live && item.status === "Live") || (past && item.status === "Past"),
  );
  const sliderStep = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / featured.length : 0;
  };
  const moveSlider = (dir: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: el.scrollLeft + dir * sliderStep(), behavior: "smooth" });
  };
  const goToSlide = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * sliderStep(), behavior: "smooth" });
  };
  return (
    <main>
      <section className="pg-hero opp-hero">
        <img
          className="pg-hero-bg"
          src="/images/computing-research.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="container pg-hero-inner">
          <h1>{info.title}</h1>
          <p>{info.intro}</p>
        </div>
        <div className="container opp-slider-wrap">
          <div
            className="opp-slider"
            ref={trackRef}
            onScroll={() => {
              const el = trackRef.current;
              if (!el) return;
              const step = el.scrollWidth / featured.length;
              setSlide(Math.min(featured.length - 1, Math.round(el.scrollLeft / step)));
            }}
          >
            <div className="opp-track">
              {featured.map((item) => (
                <article className="opp-slide" key={item.title}>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                  <div className="opp-slide-learn">
                    <LearnMore light onClick={() => go("/contact")}>
                      Express interest
                    </LearnMore>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="ri-controls">
            <div className="ri-dots">
              {featured.map((_, i) => (
                <button
                  key={i}
                  className={`ri-dot ${slide === i ? "is-active" : ""}`}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="ri-arrows">
              <button className="ri-arrow" onClick={() => moveSlider(-1)} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5 5 12l7 7" />
                  <path d="M5 12h14" />
                </svg>
              </button>
              <button className="ri-arrow" onClick={() => moveSlider(1)} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 5 7 7-7 7" />
                  <path d="M19 12H5" />
                </svg>
              </button>
            </div>
          </div>
          <p className="opp-slider-bottom">
            Academia, industry, and government work together
          </p>
        </div>
      </section>
      <section className="section partners">
        <div className="container">
          <h3>Partners</h3>
          <div className="marquee">
            <div className="marquee-track">
              {[...partnerLogos, ...partnerLogos].map((logo, i) => (
                <div className="marquee-item" key={i}>
                  <img src={logo.src} alt={logo.alt} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Recruitment Opportunities</h3>
            <p>
              AIRLAB works with partner universities to support doctoral programmes in AI security
              research, and advertises open roles where additional expertise is needed to deliver
              priority research and innovation activities.
            </p>
          </div>
          <div className="filter-radios is-horizontal">
            <button
              className={`filter-pill ${live ? "is-active" : ""}`}
              onClick={() => setLive(!live)}
              aria-pressed={live}
            >
              <i />
              <span>Live opportunities</span>
            </button>
            <button
              className={`filter-pill ${past ? "is-active" : ""}`}
              onClick={() => setPast(!past)}
              aria-pressed={past}
            >
              <i />
              <span>Past opportunities</span>
            </button>
          </div>
          <div className="phd-list">
            {filtered.map((item) => (
              <article className="phd-item" key={item.title}>
                <div className="phd-logo">
                  <img src={item.logo} alt={item.logoAlt} loading="lazy" />
                </div>
                <div className="phd-content">
                  <span
                    className={`event-tag ${
                      item.status === "Past" ? "is-past" : "is-upcoming"
                    }`}
                  >
                    {item.status} Opportunity
                  </span>
                  <div className="phd-text">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                  <LearnMore onClick={() => go("/contact")}>Express interest</LearnMore>
                </div>
                <div className="phd-dates">
                  <div className="opp-date-set">
                    <span>Date posted</span>
                    <p className="phd-date">
                      <i className="phd-dot" />
                      {item.posted}
                    </p>
                  </div>
                  <div className="opp-date-set">
                    <span>Application deadline</span>
                    <p className="phd-date">
                      <i className="phd-dot" />
                      {item.deadline}
                    </p>
                  </div>
                </div>
                <i className="grey-bg" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

function EventsPage({ info }: { info: PageInfo }) {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [status, setStatus] = useState<"all" | "Upcoming" | "Past">("all");
  const filtered = events.filter((item) => status === "all" || item.status === status);
  const sortedEvents = sortItems(filtered, sortField, sortAsc, (item) =>
    new Date(item.fullDate).getTime(),
  );
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container">
          <div className="news-head">
            <h3>AIRLAB events</h3>
            <SortDropdown
              field={sortField}
              asc={sortAsc}
              onSort={(field, asc) => {
                setSortField(field);
                setSortAsc(asc);
              }}
            />
          </div>
          <div className="events-grid">
            <div className="events-filter">
              <h4>Filter</h4>
              <div className="filter-radios">
                <button
                  className={`filter-pill ${status === "Upcoming" ? "is-active" : ""}`}
                  onClick={() => setStatus(status === "Upcoming" ? "all" : "Upcoming")}
                  aria-pressed={status === "Upcoming"}
                >
                  <i />
                  <span>Upcoming Events</span>
                </button>
                <button
                  className={`filter-pill ${status === "Past" ? "is-active" : ""}`}
                  onClick={() => setStatus(status === "Past" ? "all" : "Past")}
                  aria-pressed={status === "Past"}
                >
                  <i />
                  <span>Past Events</span>
                </button>
              </div>
            </div>
            <div className="events-list-wrap">
              <div className="events-list">
                {sortedEvents.map((item) => (
                  <article className="event-item" key={item.title}>
                    <div className="event-item-content">
                      <div className="event-item-header">
                        <span
                          className={`event-tag ${
                            item.status === "Past" ? "is-past" : "is-upcoming"
                          }`}
                        >
                          {item.status} Events
                        </span>
                        <h4>{item.title}</h4>
                        <p>{item.text}</p>
                      </div>
                      <LearnMore onClick={() => go("/contact")}>Register interest</LearnMore>
                    </div>
                    <div className="event-dates">
                      <div className="event-date-block">
                        <span>Date</span>
                        <p>{item.fullDate}</p>
                      </div>
                      <div className="event-date-block">
                        <span>Location</span>
                        <p>{item.location}</p>
                      </div>
                    </div>
                    <i className="grey-bg" aria-hidden="true" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

function ContactPage({ info }: { info: PageInfo }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <main>
      <section className="contact-hero">
        <img
          className="pg-hero-bg"
          src="/images/research-collaboration.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <div className="container contact-wrapper">
          <div className="contact-info">
            <h1>{info.title}</h1>
            <p>{info.intro}</p>
            <div className="contact-details">
              <div className="contact-block">
                <span>For enquiries and correspondence, email</span>
                <a className="contact-link" href="mailto:info@airlab.africa">
                  info@airlab.africa
                </a>
                <a className="contact-link" href="mailto:research@airlab.africa">
                  research@airlab.africa
                </a>
              </div>
              <div className="contact-block">
                <span>Visit</span>
                <p>
                  Kenya School of Government
                  <br />
                  Lower Kabete, Nairobi, Kenya
                </p>
              </div>
              <div className="contact-block">
                <span>Telephone</span>
                <a className="contact-link" href="tel:+254748748748">
                  +254 (0) 748 748 748
                </a>
              </div>
            </div>
          </div>
          <form className="form-contact" onSubmit={submit}>
            <label>
              First name
              <input required name="firstName" />
            </label>
            <label>
              Last name
              <input required name="lastName" />
            </label>
            <label>
              Email address
              <input required type="email" name="email" />
            </label>
            <label>
              Organisation
              <input name="organisation" />
            </label>
            <label className="fc-span">
              How would you like to work with AIRLAB?
              <select name="interest">
                <option>Research collaboration</option>
                <option>Institutional partnership</option>
                <option>Innovation programme</option>
                <option>Media or speaking enquiry</option>
                <option>Other</option>
              </select>
            </label>
            <label className="fc-span">
              Message
              <textarea required name="message" rows={5} />
            </label>
            <div className="fc-submit">
              <button className="lasr-btn" type="submit">
                {sent ? "Message received" : "Send enquiry"}
              </button>
            </div>
            {sent && (
              <p className="fc-note" role="status">
                Thank you. Your enquiry has been prepared for the AIRLAB team.
              </p>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Logo />
        </div>
        <div className="footer-columns">
          <div>
            <h3 className="footer-title">Explore</h3>
            <div className="footer-group">
              {[
                ["About AIRLAB", "/about"],
                ["Research", "/ai-research"],
                ["Reports", "/reports"],
              ].map(([x, h]) => (
                <button key={h} onClick={() => go(h)}>
                  {x}
                  <i />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="footer-title">Opportunities</h3>
            <div className="footer-group">
              {[
                ["PhD recruitment", "/opportunities"],
                ["News", "/news"],
                ["Events", "/events"],
                ["Contact", "/contact"],
              ].map(([x, h]) => (
                <button key={h} onClick={() => go(h)}>
                  {x}
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="container footer-divider" />
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AIRLAB. All rights reserved.</span>
        <div className="footer-legal">
          <button onClick={() => go("/reports")}>Privacy Policy</button>
          <button onClick={() => go("/reports")}>Terms of use</button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname.replace(/\/$/, "") || "/");
  useEffect(() => {
    const update = () => setPath(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useEffect(() => {
    document.title =
      path === "/"
        ? "AIRLAB Africa | AI Security Research Laboratory"
        : `${pageInfo[path]?.eyebrow || "AIRLAB"} | AIRLAB Africa`;
  }, [path]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <div id="main">{path === "/" ? <Home /> : <StandardPage path={path} />}</div>
      <Footer />
    </>
  );
}

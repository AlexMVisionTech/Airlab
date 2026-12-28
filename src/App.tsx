import { FormEvent, Fragment, useEffect, useRef, useState } from "react";
// Imported (not public/) so Vite fingerprints the filenames: replacing a
// logo changes its URL and every browser fetches it fresh.
import airlabLogo from "./assets/airlab-logo.png";
import airwhiteLogo from "./assets/airwhite.webp";

type PageInfo = { eyebrow: string; title: string; intro: string };

const pageInfo: Record<string, PageInfo> = {
  "/about": {
    eyebrow: "About AIRLAB",
    title: "African intelligence. Global responsibility.",
    intro:
      "AIRLAB is a multidisciplinary research hub dedicated to advancing the science and application of artificial intelligence.",
  },
  "/who-we-are": {
    eyebrow: "Who we are",
    title: "A research institution built for Africa’s AI future.",
    intro:
      "As AI continues to shape economies and societies, AIRLAB plays a critical role in ensuring that innovation is guided by research excellence, ethical responsibility, and long-term impact.",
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
      "We conduct multidisciplinary research spanning foundational AI science and applied solutions, contributing to knowledge creation and real-world impact.",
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
    eyebrow: "Careers & opportunities",
    title: "Build the future of artificial intelligence.",
    intro:
      "Whether you are an experienced researcher, an early-career professional or a student looking to grow, AIRLAB offers an environment where talent thrives and innovation matters.",
  },
  "/events": {
    eyebrow: "Events & convenings",
    title: "Convening Africa’s digital security community.",
    intro:
      "Through Cyberweek Africa and sector gatherings, AIRLAB connects researchers, policymakers and industry around secure and responsible AI.",
  },
  "/programmes": {
    eyebrow: "Executive education",
    title: "Lead the age of autonomous intelligence.",
    intro:
      "The Executive Certificate in Agentic AI for Leaders, AIRLAB's executive programme for senior leaders directing AI adoption, governance and enterprise transformation.",
  },
  "/contact": {
    eyebrow: "Contact AIRLAB",
    title: "Let’s advance trusted AI together.",
    intro:
      "Whether you are seeking collaboration, have a research question or want to learn more about our work, we are here to connect.",
  },
};

// Verifiable institutional associations from airlab.africa.
type HostInstitution = {
  src: string;
  alt: string;
  name: string;
  role: string;
  text: string;
  href: string;
};

const hostInstitutions: HostInstitution[] = [
  {
    src: "/images/partners/cyberpro.webp",
    alt: "Cyberpro Global",
    name: "Cyberpro Global",
    role: "Founding institution",
    text: "Cyberpro Global founded AIRLAB to expand digital opportunity and strengthen online safety through education, cybersecurity awareness and community-led programmes across Africa.",
    href: "https://cyberprofoundation.org",
  },
  {
    src: "/images/partners/ksg.png",
    alt: "Kenya School of Government",
    name: "Kenya School of Government",
    role: "Host institution",
    text: "KSG hosts AIRLAB and partners with Cyberpro Global to deliver training in cybersecurity, AI and digital governance for Africa’s public sector.",
    href: "https://ksg.ac.ke/",
  },
  {
    src: "/images/partners/micde.png",
    alt: "Ministry of Information, Communications and the Digital Economy",
    name: "Ministry of Information, Communications & the Digital Economy",
    role: "Founding institution",
    text: "The Ministry convenes industry, academia, development partners and policymakers to strengthen cybersecurity and safeguard Africa’s growing digital economy.",
    href: "https://ict.go.ke/kenya-rallies-partners-strengthen-cybersecurity-ahead-cyber-week-africa-2026",
  },
  {
    src: "/images/partners/uon.png",
    alt: "University of Nairobi",
    name: "University of Nairobi",
    role: "Founding institution",
    text: "UoN partners with Cyberpro Global to strengthen cybersecurity research, innovation and education — including the Cyber Security Research Centre.",
    href: "https://vc.uonbi.ac.ke/news-and-media/collaboration/uon-partners-cyberpro-global-establish-cyber-security-research-center",
  },
  {
    src: "/images/partners/uok.webp",
    alt: "University of Kigali",
    name: "University of Kigali",
    role: "Founding institution",
    text: "UoK has launched an AI and Cybersecurity Training Centre to bridge digital skills gaps with practical expertise in emerging technologies.",
    href: "https://uok.ac.rw/news/university-of-kigali-launches-ai-and-cybersecurity-training-centre-to-bridge-skills-gap/",
  },
  {
    src: "/images/partners/nc4.png",
    alt: "National Computer and Cybercrimes Coordination Centre",
    name: "National Computer and Cybercrimes Coordination Centre",
    role: "National coordination partner",
    text: "AIRLAB works with NC4 to simulate cyber incidents, test national response capabilities and co-develop security toolkits tailored for African countries.",
    href: "https://nc4.go.ke/",
  },
];

const pillars = [
  {
    title: "Government",
    text: "Public institutions define critical operational questions: how to adopt AI safely, protect essential infrastructure and regulate emerging technologies. AIRLAB works with public institutions to help answer those questions and equip the leaders who act on them.",
  },
  {
    title: "Academia",
    text: "Universities and research groups contribute scientific rigour through theory, careful experimentation and peer-reviewed methods. Interdisciplinary work connects computer science, data science, ethics, social sciences and policy to foundational and applied AI questions.",
  },
  {
    title: "Industry",
    text: "Technology companies and infrastructure operators build and defend digital systems in practice. Their operational experience highlights real-world threats and helps translate laboratory research into deployable capability.",
  },
];

// The six research areas as published on airlab.africa.
const researchAreas = [
  {
    title: "AI Security (AI Protecting AI)",
    text: "Traditional cybersecurity approaches were largely designed around protecting users, devices, networks, applications and databases. AI introduces additional security considerations, including model integrity, training data protection, AI identities, system memory, automated decision-making and interactions between intelligent agents.",
  },
  {
    title: "Quantum Computing & Post-Quantum Security",
    text: "Unlike classical computers, which process information using bits, quantum computers use quantum bits, commonly known as qubits. Through quantum phenomena such as superposition and entanglement, these systems may offer significant computational advantages for selected scientific and industrial applications.",
  },
  {
    title: "Physical AI & Robotics",
    text: "Artificial Intelligence is moving beyond digital applications and increasingly becoming part of the physical world. Physical AI refers to intelligent systems that can perceive their surroundings, interpret environmental information, make decisions and interact with the physical environment through machines, robots and connected devices.",
  },
  {
    title: "Agentic AI",
    text: "Artificial Intelligence is entering a new phase in which systems are no longer limited to responding to questions or generating content. Through agentic AI, intelligent systems can understand objectives, develop plans, make decisions, use digital tools and execute multi-step workflows with varying degrees of human supervision.",
  },
  {
    title: "Digital Identity & Trust",
    text: "Digital platforms now rely on identity systems to authenticate users, protect sensitive information and establish confidence in online transactions. However, the growing sophistication of identity fraud, impersonation, synthetic media and deepfakes is creating new challenges for digital trust.",
  },
  {
    title: "Sovereign AI",
    text: "As countries increasingly depend on AI platforms, cloud infrastructure, data services and large language models, questions surrounding technological ownership, data governance, infrastructure control and national digital independence are becoming more important.",
  },
];

// News items verified against published sources (see research notes): each
// entry links to the reporting outlet or official publication. Photos are
// Unsplash-licensed stock, stored locally and served from /images/news/.
type Insight = {
  date: string;
  category: string;
  title: string;
  text: string;
  href: string;
  image: string;
  imageAlt: string;
};

const insights: Insight[] = [
  {
    date: "14 Dec 2026",
    category: "AI Policy",
    title: "Kenya Prepares New AI Legislation as Draft Policy Heads for Validation",
    text: "The Ministry of ICT is finalising the draft National AI and Emerging Technologies Policy, with a dedicated AI Bill set to be drafted from January 2027.",
    href: "https://techtrendske.co.ke/2026/12/14/kenya-ai-policy/",
    image: "/images/news/ai-policy-kenya.webp",
    imageAlt: "Nairobi skyline with modern towers under a sunny sky",
  },
  {
    date: "02 Dec 2026",
    category: "Data Protection",
    title: "Kenya's Data Regulator Issues Guidance on AI and Data Protection",
    text: "The Office of the Data Protection Commissioner sets out how existing data protection obligations apply to AI systems.",
    href: "https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/",
    image: "/images/news/data-protection-odpc.webp",
    imageAlt: "A smartphone displaying a security lock icon on a desk",
  },
  {
    date: "12 Nov 2026",
    category: "Governance",
    title: "High Court Gives Government Six Months to Finalise Kenya's AI Legal Framework",
    text: "The High Court in Kerugoya directed the executive and Parliament to complete a comprehensive AI legal and policy framework by 13 May 2027.",
    href: "https://nairobiwire.com/2026/11/high-court-orders-ai-legal-framework-six-months.html",
    image: "/images/news/ai-legal-framework.webp",
    imageAlt: "Lady Justice statue holding the scales of justice",
  },
  {
    date: "30 Oct 2026",
    category: "Event",
    title: "Cyber Week Africa 2026 Concludes with Focus on AI and Cybersecurity",
    text: "The Nairobi convening adopted the Nairobi Declaration on Cyber Threat Intelligence in the Age of AI, reaffirming Kenya's commitment to a secure, resilient digital economy.",
    href: "https://www.the-star.co.ke/sasa/technology/2026-10-30-cyber-week-africa-2026-concludes-with-focus-on-ai-cybersecurity",
    image: "/images/news/cyberweek-africa-2026.webp",
    imageAlt:
      "Panel discussion during the closing session of Cyberweek Africa 2026 at the KICC, Nairobi",
  },
  {
    date: "13 Oct 2026",
    category: "Capacity Building",
    title: "1,239 Public Officers Graduate in AI as KSG Launches Digital Institute",
    text: "The Kenya School of Government launched the eLearning and Information Technology Institute (eLITI) as its first AI-trained cohort of public servants graduated.",
    href: "https://techafricanews.com/2026/10/13/kenya-ksg-digital-institute-1239-public-officers-ai-training/",
    image: "/images/news/ksg-ai-graduation.webp",
    imageAlt: "A large group of graduates in gowns and caps at a ceremony",
  },
  {
    date: "15 May 2026",
    category: "Cybersecurity",
    title: "Kenya Establishes the National Cybersecurity Agency",
    text: "Legal Notice No. 89 of 15 May 2026 created the NCSA, the autonomous body coordinating national cybersecurity and protecting critical digital infrastructure.",
    href: "https://kenyalaw.org/akn/ke/act/ln/2026/89/eng@2026-05-15",
    image: "/images/news/national-cybersecurity-agency.webp",
    imageAlt: "A red padlock resting on a computer keyboard",
  },
  {
    date: "25 Feb 2026",
    category: "Institutional",
    title: "AIRLAB: Artificial Intelligence Research Lab Driving Africa's Digital Future",
    text: "A Cyberweek Africa profile of AIRLAB's mission to advance responsible, Africa-tailored AI research from its base at the Kenya School of Government.",
    href: "https://www.cyberweekafrica.com/2026/02/25/airlab-artificial-intelligence-research-lab-driving-africas-digital-future/",
    image: "/images/news/airlab-profile.webp",
    imageAlt: "AIRLAB research on display at the Kenya School of Government",
  },
];

// The AIRLAB framework documents as published on airlab.africa.
const frameworkDocs = [
  {
    tag: "Governance",
    title: "Our Internal Responsibility Matrix",
    text: "Defines how accountability, ethics and operational excellence are embedded into every stage of our work — from research and development to deployment and impact.",
    href: "https://www.airlab.africa/wp-content/uploads/2026/02/AIRLAB-IN-TERMS-OF-INTERNAL-RESPONSIBILITY-MATRIX.pdf",
  },
  {
    tag: "Framework",
    title: "AIRLAB Relational Diagram",
    text: "The relationships connecting research, governance and institutional action across the AIRLAB network.",
    href: "https://www.airlab.africa/wp-content/uploads/2026/02/relational-diagram.pdf",
  },
];

// "What we offer" highlights from the AIRLAB careers page.
const workOffers = [
  {
    title: "Collaborative research culture",
    text: "A collaborative, research-focused environment where ideas are encouraged, experimentation is valued, and learning never stops.",
  },
  {
    title: "Cutting-edge challenges",
    text: "Opportunities to work on cutting-edge AI challenges with exposure to interdisciplinary and real-world projects.",
  },
  {
    title: "A connected ecosystem",
    text: "Strong links with academia, industry, and public institutions — backed by a culture that values diversity, inclusion, and ethical innovation.",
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
      <button className="sort-btn" onClick={() => setOpen(!open)} aria-expanded={open}>
        Sort by: {field === "date" ? "Date" : "Name"}
        <svg viewBox="0 0 20 20" aria-hidden="true" className="sort-chevron">
          <path d="M9.99992 12.4992 6.46436 8.9637 7.64287 7.78516 9.99992 10.1422 12.3569 7.78516 13.5354 8.9637 9.99992 12.4992Z" />
        </svg>
      </button>
      {open && (
        <>
          <button className="sort-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="sort-menu">
            {options.map(([label, optField, optAsc]) => (
              <button
                key={label}
                className={`sort-option ${field === optField && asc === optAsc ? "is-sorted" : ""}`}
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
    <button className="brand" onClick={() => go("/")} aria-label="AIRLAB home">
      <img className="brand-logo" src={light ? airwhiteLogo : airlabLogo} alt="AIRLAB" />
    </button>
  );
}

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const nav: [string, string][] = [
    ["Research", "/ai-research"],
    ["Programmes", "/programmes"],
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
        <Logo light />
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {nav.map(([label, href]) => (
            <button
              className={`nav-link ${path === href ? "is-current" : ""}`}
              key={href}
              onClick={() => navigate(href)}
            >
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
  const words = "Advancing AI Research & Security for a Resilient Digital Africa.".split(" ");
  return (
    <h1>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="hw">
            <span
              className="hw-inner"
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

// The founding and host institutions, reused on the home and network pages.
function InstitutionsStrip({ heading = "Our partners." }: { heading?: string }) {
  return (
    <section className="partners section">
      <div className="container">
        <h3>{heading}</h3>
        <div className="host-strip">
          {hostInstitutions.map((org) => (
            <div className="host-card" key={org.name}>
              <img src={org.src} alt={org.alt} loading="lazy" />
              <div>
                <strong>{org.name}</strong>
                <span className="host-role">{org.role}</span>
              </div>
              <p>{org.text}</p>
              <a className="host-link" href={org.href} target="_blank" rel="noreferrer">
                Read more
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// A news card with a full-bleed photo, used on the home and news pages.
function NewsCard({ item, lead = false }: { item: Insight; lead?: boolean }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className={`news-card news-card--photo ${lead ? "is-lead" : ""}`}
    >
      <img className="news-photo" src={item.image} alt={item.imageAlt} loading="lazy" />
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
  );
}

function Home() {
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [openArea, setOpenArea] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const sortedNews = sortItems(insights, sortField, sortAsc, (item) =>
    new Date(item.date).getTime(),
  );
  const sliderStep = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / frameworkDocs.length : 0;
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
      <section className="hero">
        <div className="hero-media">
          <img
            src="/images/airlab-hero.png"
            alt="African AI researchers collaborating in a computing laboratory"
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-grid">
          <div className="hero-content">
            <HeroTitle />
            <div className="hero-cards">
              <div className="hero-card fade-item" style={{ animationDelay: "0.75s" }}>
                Cutting-edge research
              </div>
              <div className="hero-card fade-item" style={{ animationDelay: "0.85s" }}>
                Real-world innovation
              </div>
              <div className="hero-card fade-item" style={{ animationDelay: "0.95s" }}>
                Public-private collaboration
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="words section">
        <div className="container">
          <h2>The AI &amp; cybersecurity research laboratory.</h2>
          <p className="words-copy">
            The Artificial Intelligence Research Laboratory (AIRLAB), hosted at the Kenya School of
            Government, is a collaborative research and innovation institution by Cyberpro Global.
            We unite government, universities, industry and international research institutions to
            advance trustworthy AI, strengthen national cybersecurity resilience, build
            public-sector capability and translate scientific research into practical solutions for
            Africa. We serve as a global hub for research and evidence led action on inclusive and
            equitable approaches to the use and governance of AI technologies.
          </p>
        </div>
      </section>
      <div className="dotted-wrap">
        <InstitutionsStrip />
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
              <LearnMore onClick={() => go("/network")}>Learn more about AIRLAB pillars</LearnMore>
            </div>
          </div>
        </section>
      </div>
      <section className="split-feature section">
        <div className="container split-grid">
          <div className="split-image">
            <img
              className="img-fit"
              src="/images/agentic-ai-plan-reason-act.webp"
              alt="Agentic AI plan, reason, act artwork for AIRLAB executive education"
              loading="lazy"
            />
          </div>
          <div className="split-copy">
            <p className="eyebrow">Executive education</p>
            <h2>Agentic AI for Leaders. A one-week executive programme.</h2>
            <p>
              The Executive Certificate in Agentic AI for Leaders equips senior professionals to
              direct AI adoption, governance and enterprise transformation with no coding required.
              Live masterclasses, applied projects and a hands-on capstone included.
            </p>
            <button className="lasr-btn" onClick={() => go("/programmes")}>
              Explore the programme
            </button>
          </div>
        </div>
      </section>
      <section className="areas section">
        <div className="container">
          <h3>Research areas</h3>
          <div className="areas-grid">
            <div className="areas-image">
              <img
                src="/images/research-collaboration.webp"
                alt="AIRLAB researchers collaborating on AI security"
                loading="lazy"
              />
            </div>
            <div className="areas-list">
              {researchAreas.map((item, i) => (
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
            <h3>The AIRLAB framework</h3>
            <p>Governance and strategy models that anchor how we work</p>
          </div>
          <div
            className="ri-slider"
            ref={trackRef}
            onScroll={() => {
              const el = trackRef.current;
              if (!el) return;
              const step = el.scrollWidth / frameworkDocs.length;
              setSlide(Math.min(frameworkDocs.length - 1, Math.round(el.scrollLeft / step)));
            }}
          >
            <div className="ri-track">
              {frameworkDocs.map((item) => (
                <button className="ri-card" key={item.title} onClick={() => go(item.href)}>
                  <span className="ri-tag">{item.tag}</span>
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
              {frameworkDocs.map((_, i) => (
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
            <p>
              By fostering a trusted ecosystem for collaboration, AIRLAB aims to protect Kenya’s
              critical infrastructure while unlocking the full economic potential of safe, secure
              Artificial Intelligence across the continent.
            </p>
            <LearnMore light onClick={() => go("/ai-research")} />
          </div>
        </div>
      </section>
      <section className="lo-section section">
        <div className="container">
          <div className="lo-head">
            <h3>Working at AIRLAB</h3>
            <p>Driven by curiosity, collaboration, and impact.</p>
          </div>
          <div className="lo-grid">
            {workOffers.map((item) => (
              <article className="lo-card" key={item.title}>
                <div className="lo-body">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <div className="lo-learn">
                  <LearnMore onClick={() => go("/careers")} />
                </div>
              </article>
            ))}
          </div>
          <div className="lo-bottom">
            <p>Explore what it means to work at AIRLAB</p>
            <button className="lasr-btn" onClick={() => go("/careers")}>
              View careers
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
            {sortedNews.slice(0, 4).map((item, i) => (
              <NewsCard key={item.title} item={item} lead={i === 0} />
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
    <section className="key-section">
      <div className="container key-container">
        <div className="key-head">
          <h3>Working on key research &amp; innovation?</h3>
        </div>
        <div className="key-wrap">
          <img
            className="key-bg"
            src="/images/research-collaboration.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
          <div className="key-grid">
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
      "Advance cutting-edge artificial intelligence research and translate it into solutions that benefit society, industry, and public institutions.",
    ],
    [
      "Our vision",
      "AIRLAB aspires to be a leading AI research laboratory recognised for excellence, integrity, and real-world impact.",
    ],
    [
      "Our approach",
      "We integrate perspectives from computer science, data science, ethics, social sciences, and policy.",
    ],
  ],
  "/who-we-are": [
    [
      "Insight to Light",
      "Uncover deep insights from data and experiences, transforming information into innovative actions that deliver practical value and breakthroughs.",
    ],
    [
      "Drive Inspired Impact",
      "Inspire through action, creating positive change in communities and driving sustainable impact with purpose and passion.",
    ],
    [
      "Lead With Integrity",
      "Guide with honesty and integrity, building trust and respect to establish a strong foundation for long-term success.",
    ],
    [
      "Grow by Growing Others",
      "Elevate yourself by empowering others, sharing knowledge, and fostering growth to achieve collective progress.",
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
      "All research is grounded in strong theoretical foundations, robust experimentation, and peer-reviewed methodologies.",
    ],
    [
      "Interdisciplinary collaboration",
      "We integrate perspectives from computer science, data science, ethics, social sciences, and policy.",
    ],
    [
      "Responsible AI",
      "Safety, fairness, explainability, and accountability are embedded into our research from the outset.",
    ],
    [
      "Impact orientation",
      "Our research is designed to inform practice, influence policy, and enable real-world deployment.",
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
};

// Per-page introduction for the standard pages: keeps each module specific
// instead of repeating one shared heading everywhere.
const pageIntros: Record<string, { heading: string; text: string }> = {
  "/about": {
    heading: "Why AIRLAB matters.",
    text: "As AI continues to shape economies and societies, AIRLAB plays a critical role in ensuring that innovation is guided by research excellence, ethical responsibility, and long-term impact. We work to ensure that artificial intelligence remains a tool for progress — enhancing human potential rather than replacing it.",
  },
  "/who-we-are": {
    heading: "A shared initiative with a continental mission.",
    text: "AIRLAB was founded by Cyberpro Global and is hosted at the Kenya School of Government. We work alongside universities, government agencies and technology partners to strengthen Africa's AI security ecosystem — combining public-purpose hosting with private-sector momentum.",
  },
  "/leadership": {
    heading: "Accountable by design.",
    text: "AIRLAB pairs research leadership with institutional oversight. A founding institution, a public-sector host and a published responsibility model keep our work accountable to the partners and publics it serves.",
  },
  "/ai-research": {
    heading: "Rigour first. Impact always.",
    text: "Our research spans foundational AI science and applied solutions. Every programme is grounded in peer-reviewed methods, interdisciplinary collaboration and a commitment to responsible deployment — so findings can move from paper to practice.",
  },
  "/ai-innovation": {
    heading: "From discovery to responsible deployment.",
    text: "Innovation at AIRLAB is applied experimentation: testing AI in real institutional contexts, building governance in from the start, and translating what works into programmes partners can adopt.",
  },
  "/ai-security": {
    heading: "Security for the age of intelligent systems.",
    text: "AI changes the security perimeter. Model integrity, training data, AI identities and autonomous decision-making all demand new safeguards. We research and test those safeguards with the institutions that rely on them.",
  },
  "/projects": {
    heading: "Research in action.",
    text: "AIRLAB projects connect technical inquiry, policy insight and deployment expertise. Each initiative is built with a named partner and aimed at a measurable outcome — from national cyber capability to university research centres.",
  },
  "/careers": {
    heading: "Research with purpose. Grow with a community.",
    text: "AIRLAB brings technical expertise together with institutional knowledge and societal context. Working here means contributing to questions with long-term significance for Africa and the world.",
  },
  "/network": {
    heading: "Progress happens when disciplines meet.",
    text: "The AIRLAB network unites government, academia, industry and international institutions. Each partner contributes capabilities the others need — and together they anchor trustworthy AI for the continent.",
  },
};

// Identity facts for the About page (sourced from airlab.africa and partner
// publications).
const aboutFacts: [string, string][] = [
  [
    "Hosted at the Kenya School of Government",
    "AIRLAB operates from KSG, Kenya's public-service training institution, keeping research close to the leaders who apply it.",
  ],
  [
    "An initiative of Cyberpro Global",
    "Founded by Cyberpro Global, a cybersecurity education and capacity organisation working across Africa.",
  ],
  [
    "Focused on AI security",
    "A research laboratory dedicated to protecting critical infrastructure while unlocking the economic potential of safe, secure AI.",
  ],
  [
    "Convenor of Cyberweek Africa",
    "AIRLAB connects researchers, policymakers and industry through the annual Cyberweek Africa convening.",
  ],
];

// How AIRLAB came together — for the Who we are page.
const foundingStory: [string, string][] = [
  [
    "Founded by Cyberpro Global",
    "Cyberpro Global established AIRLAB to expand digital opportunity and strengthen online safety through education, research and community-led programmes.",
  ],
  [
    "Hosted by the Kenya School of Government",
    "KSG hosts AIRLAB and partners with it to deliver training in cybersecurity, AI and digital governance for Africa's public sector.",
  ],
  [
    "Academic partnerships",
    "The University of Nairobi and the University of Kigali collaborate with AIRLAB on cybersecurity research and AI training centres.",
  ],
  [
    "Government coordination",
    "AIRLAB works with Kenya's ICT ministry and national cyber coordination partners to align research with public priorities.",
  ],
];

// AI security in practice — collaborations reported by NC4 and industry press.
const securityPractice: [string, string][] = [
  [
    "National incident simulation",
    "Working with national cyber coordination partners to simulate incidents and test response capability.",
  ],
  [
    "Capability toolkits",
    "Co-developing practical AI security toolkits tailored to African institutions.",
  ],
  [
    "AI threat research",
    "Studying how attackers use AI to scale attacks — and how defenders can use it to respond.",
  ],
];

// Flagship initiatives for the Projects page. Each entry links to a published
// source or partner page.
const flagshipInitiatives: { title: string; text: string; href: string }[] = [
  {
    title: "Cyber Security Research Centre with the University of Nairobi",
    text: "A partnership between UoN and Cyberpro Global to strengthen cybersecurity research, innovation and education across Africa.",
    href: "https://vc.uonbi.ac.ke/news-and-media/collaboration/uon-partners-cyberpro-global-establish-cyber-security-research-center",
  },
  {
    title: "AI & Cybersecurity Training Centre, University of Kigali",
    text: "A regional training centre addressing digital skills gaps with practical expertise in AI and cybersecurity for students and professionals.",
    href: "https://uok.ac.rw/news/university-of-kigali-launches-ai-and-cybersecurity-training-centre-to-bridge-skills-gap/",
  },
  {
    title: "National cyber capability with NC4",
    text: "Collaboration with Kenya's National Computer and Cybercrimes Coordination Centre to simulate incidents, test national response capability and co-develop toolkits for African countries.",
    href: "https://nc4.go.ke/",
  },
  {
    title: "Cyberweek Africa",
    text: "AIRLAB's annual convening on policy, strategy and capacity building across cybersecurity and AI — uniting government, industry and academia.",
    href: "https://www.cyberweekafrica.com/",
  },
];

// A titled fact used in the "offer" grids on the standard pages.
function CheckItem({ title, text }: { title: string; text: string }) {
  return (
    <div className="offer-item">
      <svg className="offer-check" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M5 10.5 8.5 14 15 6.5" />
      </svg>
      <span>
        <strong>{title}.</strong> {text}
      </span>
    </div>
  );
}

// Page-specific modules rendered between the pathway tiles and the closing
// "AIRLAB model" split on each standard page.
function extraSection(path: string) {
  if (path === "/about") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>AIRLAB at a glance</h3>
            <p>Who we are, where we work and what anchors the laboratory.</p>
          </div>
          <div className="offer-grid">
            {aboutFacts.map(([title, text]) => (
              <CheckItem key={title} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (path === "/who-we-are") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>How AIRLAB came together</h3>
            <p>A public-purpose host, a founding institution and a growing circle of partners.</p>
          </div>
          <div className="offer-grid">
            {foundingStory.map(([title, text]) => (
              <CheckItem key={title} title={title} text={text} />
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (path === "/leadership") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Governance instruments</h3>
            <p>Published models that define how accountability and collaboration work at AIRLAB.</p>
          </div>
          <div className="news-grid">
            {frameworkDocs.map((doc) => (
              <a
                className="news-card"
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                key={doc.title}
              >
                <div className="news-toppers">
                  <span className="news-tag">{doc.tag}</span>
                  <span className="news-date">PDF</span>
                </div>
                <div className="news-body">
                  <h4>{doc.title}</h4>
                  <p>{doc.text}</p>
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
    );
  }
  if (path === "/ai-research") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Our research areas</h3>
            <p>Six areas frame the laboratory's scientific agenda.</p>
          </div>
          <div className="tiles-grid tiles-grid--areas">
            {researchAreas.map((area, i) => (
              <article className="tile" key={area.title}>
                <span>0{i + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (path === "/ai-innovation") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Where innovation lands</h3>
            <p>Research becomes capability through three channels.</p>
          </div>
          <div className="offer-grid">
            <CheckItem
              title="Applied projects"
              text="Structured pathways from problem definition through experimentation to deployment."
            />
            <CheckItem
              title="Executive education"
              text="Programmes that equip senior leaders to direct AI adoption and governance."
            />
            <CheckItem
              title="Policy and capacity building"
              text="Frameworks and training that help institutions adopt AI responsibly."
            />
          </div>
          <div className="lo-bottom">
            <p>Flagship programme: the Executive Certificate in Agentic AI for Leaders.</p>
            <button className="lasr-btn" onClick={() => go("/programmes")}>
              Explore the programme
            </button>
          </div>
        </div>
      </section>
    );
  }
  if (path === "/ai-security") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Security in practice</h3>
            <p>How the laboratory's security research meets real institutions.</p>
          </div>
          <div className="offer-grid">
            {securityPractice.map(([title, text]) => (
              <CheckItem key={title} title={title} text={text} />
            ))}
          </div>
          <div className="lo-bottom">
            <p>This work runs through AIRLAB's flagship projects and convenings.</p>
            <button className="lasr-btn" onClick={() => go("/projects")}>
              Explore our projects
            </button>
          </div>
        </div>
      </section>
    );
  }
  if (path === "/projects") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Flagship initiatives</h3>
            <p>Current and recent initiatives, each delivered with a named partner.</p>
          </div>
          <div className="tiles-grid">
            {flagshipInitiatives.map((item, i) => (
              <a
                className="tile"
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                <span>0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  }
  if (path === "/careers") {
    return (
      <section className="section">
        <div className="container">
          <div className="phd-head">
            <h3>Current opportunities</h3>
            <p>
              Open roles, calls for collaboration and our selection process are published on the
              opportunities page.
            </p>
          </div>
          <div className="lo-bottom">
            <p>Find where you fit in the AIRLAB story.</p>
            <button className="lasr-btn" onClick={() => go("/opportunities")}>
              View opportunities
            </button>
          </div>
        </div>
      </section>
    );
  }
  if (path === "/network") {
    return (
      <div className="dotted-wrap">
        <InstitutionsStrip heading="The institutions behind AIRLAB" />
      </div>
    );
  }
  return null;
}

function StandardPage({ path }: { path: string }) {
  const info = pageInfo[path] || pageInfo["/about"];
  if (path === "/reports") return <ReportsPage info={info} />;
  if (path === "/programmes") return <ProgrammesPage />;
  if (path === "/news") return <NewsPage info={info} />;
  if (path === "/contact") return <ContactPage info={info} />;
  if (path === "/opportunities") return <OpportunitiesPage />;
  if (path === "/about") return <AboutPage info={info} />;
  if (path === "/events") return <EventsPage info={info} />;
  const items = pathways[path] || pathways["/about"];
  const intro = pageIntros[path] || pageIntros["/about"];
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container pg-intro">
          <h2>{intro.heading}</h2>
          <p>{intro.text}</p>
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
      {extraSection(path)}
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

// Executive education: fee, dates and faculty to be confirmed by AIRLAB.
function ProgrammesPage() {
  const facts: [string, string][] = [
    [
      "1 week",
      "A structured learning journey from agentic AI foundations to an applied capstone project.",
    ],
    [
      "Online + live masterclasses",
      "Self-paced learning combined with live sessions led by industry experts.",
    ],
    ["4–5 hours per week", "Designed around the schedules of senior professionals."],
    [
      "No-code experience",
      "Built for technical and non-technical leaders alike. No coding required.",
    ],
    ["4 applied projects", "Real-world agentic AI scenarios that anchor learning in practice."],
    [
      "Certificate of completion",
      "Awarded by AIRLAB to participants who meet the programme assessment standard.",
    ],
  ];
  const coursePillars: [string, string][] = [
    [
      "Foundations of AI and Agentic AI",
      "Build a working understanding of agentic systems, the technologies behind them, and how to assess where they create value, from opportunity assessment and platform selection to business-case development.",
    ],
    [
      "Leading AI integration across the enterprise",
      "Apply agentic AI across operations, product, marketing, finance and HR to improve productivity, decision-making and customer experience.",
    ],
    [
      "Leading AI transformation and scale",
      "Move from pilots to enterprise-wide adoption with maturity models, operating frameworks, performance measurement and change leadership.",
    ],
    [
      "Leadership, risk and governance",
      "Govern AI responsibly: cybersecurity and risk management, compliance, ethics, bias and fairness, and effective human-AI collaboration.",
    ],
  ];
  const audience = [
    "Technology, product and AI leaders translating AI capability into scalable business solutions",
    "Senior managers, functional heads and directors driving AI-enabled transformation",
    "Strategy, innovation and transformation professionals leading enterprise change",
    "Operations, finance, HR, procurement and marketing leaders strengthening decisions and productivity",
    "Consultants, founders and entrepreneurs building future-ready organisations",
    "Public-sector leaders advancing responsible AI adoption across institutions",
  ];
  const journey: [string, string][] = [
    ["Orientation", "Meet your cohort and get comfortable with the learning platform and tools."],
    ["Self-paced modules", "High-quality recorded lectures you can revisit at any time."],
    ["Live masterclasses", "Industry experts on leadership in the age of autonomous agents."],
    [
      "Doubt-clearing sessions",
      "Weekly live sessions to clarify concepts and deepen understanding.",
    ],
    [
      "Applied projects",
      "Hands-on agentic AI scenarios that connect concepts to your organisation.",
    ],
    [
      "Capstone project",
      "Design an agentic transformation blueprint for a real business challenge.",
    ],
  ];
  const outcomes = [
    "Identify high-impact agentic AI opportunities across the enterprise",
    "Design AI-driven workflows with exposure to leading agentic tools and platforms",
    "Build an enterprise adoption roadmap grounded in maturity models",
    "Lead AI-driven organisational transformation with confidence",
    "Govern and scale agentic AI responsibly, covering risk, compliance and trust",
    "Turn agentic AI initiatives into measurable business value",
  ];
  const steps: [string, string][] = [
    ["Enquire", "Send your details through the contact page and receive the full programme brief."],
    [
      "Consultation",
      "A short conversation with the AIRLAB programme team to confirm fit and expectations.",
    ],
    ["Register", "Confirm your place in the upcoming cohort and begin your orientation week."],
  ];
  return (
    <main>
      <section className="prog-hero">
        <div className="container prog-hero-grid">
          <div className="prog-hero-copy">
            <p className="eyebrow">Executive education</p>
            <h1>Executive Certificate in Agentic AI for Leaders</h1>
            <p className="lead">
              Agentic AI is reshaping how organisations operate, make decisions and create value,
              yet most are still discovering where intelligent agents fit and how to scale them
              responsibly. This one-week AIRLAB executive programme equips senior leaders with the
              strategic frameworks, governance capabilities and applied practice to lead that
              transformation with confidence.
            </p>
            <div className="prog-meta">
              <span>1 week</span>
              <span>Online + live masterclasses</span>
              <span>4–5 hours per week</span>
              <span>No-code experience</span>
            </div>
            <div className="prog-hero-actions">
              <button className="lasr-btn lasr-btn--invert" onClick={() => go("/contact")}>
                Apply now
              </button>
              <a className="prog-btn-ghost" href="#prog-pillars">
                View the pillars
              </a>
            </div>
          </div>
          <div className="prog-hero-art">
            <img
              src="/images/agentic-ai-plan-reason-act.webp"
              alt="Agentic AI plan, reason, act artwork for AIRLAB executive education"
              loading="lazy"
            />
          </div>
        </div>
      </section>
      <div className="container prog-facts">
        <div className="prog-facts-card">
          {facts.map(([title, text]) => (
            <div className="prog-fact" key={title}>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <section className="section prog-after-facts" id="prog-pillars">
        <div className="container">
          <div className="prog-head">
            <p className="eyebrow">Curriculum</p>
            <h2>Programme pillars</h2>
            <p>Four pillars build the capabilities modern leaders need to direct agentic AI.</p>
          </div>
          <div className="prog-pillars-grid">
            {coursePillars.map(([title, text], i) => (
              <article className="prog-pillar" key={title}>
                <span className="prog-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section prog-tint">
        <div className="container">
          <div className="prog-head">
            <p className="eyebrow">Audience</p>
            <h2>Who this programme is for</h2>
            <p>
              Senior professionals who lead teams, functions and transformation initiatives: a
              graduate degree and substantial leadership experience. No coding required.
            </p>
          </div>
          <div className="prog-aud-grid">
            {audience.map((item) => (
              <div className="prog-aud-item" key={item}>
                <svg className="prog-check" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 10.5 8.5 14 15 6.5" />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prog-head">
            <p className="eyebrow">Learning journey</p>
            <h2>How you learn</h2>
            <p>A cohort-based journey that blends flexibility with live expert engagement.</p>
          </div>
          <div className="prog-steps">
            {journey.map(([title, text], i) => (
              <article className="prog-step" key={title}>
                <span className="prog-badge">{`0${i + 1}`}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section prog-outcomes">
        <div className="container">
          <div className="prog-head">
            <p className="eyebrow">Outcomes</p>
            <h2>What you will achieve</h2>
            <p>Capabilities you can apply immediately in your organisation.</p>
          </div>
          <div className="prog-outcomes-grid">
            {outcomes.map((item) => (
              <div className="prog-outcome" key={item}>
                <svg className="prog-check prog-check--dark" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M5 10.5 8.5 14 15 6.5" />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prog-head">
            <p className="eyebrow">Admissions</p>
            <h2>How to apply</h2>
            <p>Three steps from enquiry to your place in the cohort.</p>
          </div>
          <div className="prog-steps prog-steps--apply">
            {steps.map(([title, text], i) => (
              <article className="prog-step" key={title}>
                <span className="prog-badge prog-badge--step">Step 0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="prog-cta">
            <h2>Ready to lead in the age of agentic AI?</h2>
            <p>Enquire today and receive the full programme brief from the AIRLAB team.</p>
            <button className="lasr-btn lasr-btn--invert" onClick={() => go("/contact")}>
              Apply now
            </button>
          </div>
        </div>
      </section>
      <CTA />
    </main>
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
          <a className="featured-card" href={featured.href} target="_blank" rel="noreferrer">
            <img className="news-photo" src={featured.image} alt={featured.imageAlt} />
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
              <NewsCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </main>
  );
}

// Opportunities page (lasr.ac.uk/opportunities structure, Kenyan context).
const opportunityHighlights = [
  {
    title: "AI Security Research Partnerships",
    text: "AIRLAB works with the University of Nairobi to strengthen AI and cybersecurity research, innovation and education — including the Cyber Security Research Centre.",
  },
  {
    title: "Public-Sector AI Capacity",
    text: "AIRLAB partners with the Kenya School of Government to train public officers in AI, cybersecurity and digital governance, building capability across the public sector.",
  },
  {
    title: "National Cyber Capability",
    text: "AIRLAB works with the National Computer and Cybercrimes Coordination Centre to simulate incidents, test national response capabilities and co-develop security toolkits for African institutions.",
  },
];

const recruitmentOpportunities = [
  {
    status: "Live Opportunity",
    live: true,
    logo: "/images/partners/ksg.png",
    alt: "Kenya School of Government",
    title: "AI Security Research Fellow",
    text: "AIRLAB is looking for a researcher with strong technical fundamentals and a deep interest in how modern AI systems behave to work on AI security challenges across our research programmes, hosted at the Kenya School of Government in Nairobi.",
    posted: "December 14, 2026",
    deadline: "January 30, 2027",
  },
  {
    status: "Past Opportunity",
    live: false,
    logo: "/images/partners/micde.png",
    alt: "Ministry of Information, Communications and the Digital Economy",
    title: "AI Policy & Governance Researcher",
    text: "AIRLAB worked with the Ministry of Information, Communications and the Digital Economy to research AI policy and governance questions ahead of Kenya's draft National AI and Emerging Technologies Policy.",
    posted: "October 13, 2026",
    deadline: "October 30, 2026",
  },
  {
    status: "Past Opportunity",
    live: false,
    logo: "/images/partners/nc4.png",
    alt: "National Computer and Cybercrimes Coordination Centre",
    title: "Cybersecurity Capability Researcher",
    text: "AIRLAB sought a researcher to support national cyber capability work with Kenya's NC4 — from incident simulation and response testing to practical security toolkits tailored for African institutions.",
    posted: "May 15, 2026",
    deadline: "June 15, 2026",
  },
];

const opportunityProgrammes = [
  {
    live: true,
    label: "Application deadline:",
    date: "January 30, 2027",
    title: "Executive Certificate in Agentic AI for Leaders",
    text: "AIRLAB's executive programme equips senior professionals to direct AI adoption, governance and enterprise transformation — with live masterclasses, applied projects and a hands-on capstone.",
    href: "/programmes",
  },
  {
    live: true,
    label: "Registration deadline:",
    date: "September 30, 2027",
    title: "Cyberweek Africa 2027",
    text: "AIRLAB's annual convening on cybersecurity and AI policy, strategy and capacity building — uniting government, industry and academia from across the continent in Nairobi.",
    href: "/events",
  },
  {
    live: false,
    label: "Applications closed:",
    date: "October 13, 2026",
    title: "Public-Sector AI Training Programme",
    text: "AIRLAB partnered with the Kenya School of Government to train more than 1,200 public officers in AI as KSG launched its eLearning and Information Technology Institute (eLITI).",
    href: "/news",
  },
];

function OpportunitiesPage() {
  const [showLive, setShowLive] = useState(true);
  const [showPast, setShowPast] = useState(true);
  const [progFilter, setProgFilter] = useState<"all" | "live" | "past">("all");
  const trackRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const sliderStep = () => {
    const el = trackRef.current;
    return el ? el.scrollWidth / opportunityHighlights.length : 0;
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
  const shownOpportunities = recruitmentOpportunities.filter(
    (item) => (item.live && showLive) || (!item.live && showPast),
  );
  const shownProgrammes = opportunityProgrammes.filter(
    (item) => progFilter === "all" || (progFilter === "live" ? item.live : !item.live),
  );
  return (
    <main>
      <section className="opp-hero">
        <div className="container">
          <h1>Advancing AI Research &amp; Security for a Resilient Digital Africa.</h1>
          <p className="opp-hero-intro">
            Opportunities at AIRLAB focus on collaborating to advance AI research and cybersecurity
            for Kenya's digital economy — bringing together government, academia and industry to
            turn research into real-world capability.
          </p>
        </div>
      </section>
      <section className="opp-slider-section">
        <div className="container">
          <div
            className="opp-slider"
            ref={trackRef}
            onScroll={() => {
              const el = trackRef.current;
              if (!el) return;
              const step = el.scrollWidth / opportunityHighlights.length;
              setSlide(
                Math.min(opportunityHighlights.length - 1, Math.round(el.scrollLeft / step)),
              );
            }}
          >
            <div className="opp-track">
              {opportunityHighlights.map((item) => (
                <article className="opp-slide" key={item.title}>
                  <div className="opp-slide-body">
                    <h2>{item.title}</h2>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="opp-controls">
            <div className="opp-dots">
              {opportunityHighlights.map((_, i) => (
                <button
                  key={i}
                  className={`opp-dot ${slide === i ? "is-active" : ""}`}
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <div className="opp-arrows">
              <button className="opp-arrow" onClick={() => moveSlider(-1)} aria-label="Previous">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5 5 12l7 7" />
                  <path d="M5 12h14" />
                </svg>
              </button>
              <button className="opp-arrow" onClick={() => moveSlider(1)} aria-label="Next">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 5 7 7-7 7" />
                  <path d="M19 12H5" />
                </svg>
              </button>
            </div>
          </div>
          <div className="opp-slider-bottom">
            <p>Academia, industry, and government work together</p>
            <LearnMore light onClick={() => go("/network")} />
          </div>
        </div>
      </section>
      <section className="partners-marquee">
        <div className="container">
          <h3>Partners</h3>
        </div>
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...hostInstitutions, ...hostInstitutions].map((org, i) => (
              <div className="marquee-item" key={`${org.name}-${i}`}>
                <img src={org.src} alt="" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section phd-section">
        <div className="container">
          <div className="phd-head">
            <h3>Recruitment Opportunities</h3>
            <p>
              AIRLAB works with partner institutions to support AI and cybersecurity research
              programmes, and advertises open roles where additional expertise is needed to deliver
              priority research and innovation activities.
            </p>
          </div>
          <div className="phd-filters" role="group" aria-label="Filter opportunities">
            <button
              className={`phd-filter ${showLive ? "is-checked" : ""}`}
              onClick={() => setShowLive(!showLive)}
              aria-pressed={showLive}
            >
              <span className="phd-filter-box" aria-hidden="true">
                {showLive && (
                  <svg viewBox="0 0 20 20">
                    <path d="M6 10.5 8.5 13 14 7" />
                  </svg>
                )}
              </span>
              Live opportunities
            </button>
            <button
              className={`phd-filter ${showPast ? "is-checked" : ""}`}
              onClick={() => setShowPast(!showPast)}
              aria-pressed={showPast}
            >
              <span className="phd-filter-box" aria-hidden="true">
                {showPast && (
                  <svg viewBox="0 0 20 20">
                    <path d="M6 10.5 8.5 13 14 7" />
                  </svg>
                )}
              </span>
              Past Opportunities
            </button>
          </div>
          <div className="phd-list">
            {shownOpportunities.map((item) => (
              <article className="phd-item" key={item.title}>
                {!item.live && <i className="grey-bg" aria-hidden="true" />}
                <div className="phd-logo">
                  <div className="opport-logo-box">
                    <img src={item.logo} alt={item.alt} loading="lazy" />
                  </div>
                </div>
                <div className="phd-content">
                  <span className={`phd-status ${item.live ? "is-live" : "is-past"}`}>
                    {item.status}
                  </span>
                  <div className="phd-text">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                  <LearnMore onClick={() => go("/contact")}>Learn more</LearnMore>
                </div>
                <div className="phd-dates">
                  <div className="opp-date-set">
                    <span>Date posted</span>
                    <div className="phd-date">
                      <i className="phd-dot" />
                      {item.posted}
                    </div>
                  </div>
                  <div className="opp-date-set">
                    <span>Application deadline</span>
                    <div className="phd-date">
                      <i className="phd-dot" />
                      {item.deadline}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="prog-list-section">
        <div className="container">
          <div className="prog-list-head">
            <h3>Programmes</h3>
            <div className="prog-filters" role="group" aria-label="Filter programmes">
              {(
                [
                  ["All Programmes", "all"],
                  ["Live Programmes", "live"],
                  ["Past Programmes", "past"],
                ] as const
              ).map(([label, value]) => (
                <button
                  key={value}
                  className={`prog-filter ${progFilter === value ? "is-checked" : ""}`}
                  onClick={() => setProgFilter(value)}
                  aria-pressed={progFilter === value}
                >
                  <span className="prog-filter-box" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="prog-list">
            {shownProgrammes.map((item) => (
              <article className="prog-list-item" key={item.title} onClick={() => go(item.href)}>
                <div className="prog-item-top">
                  <div className="prog-item-date">
                    <span>{item.label}</span>
                    <span>{item.date}</span>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
                <div className="prog-item-learn">
                  <LearnMore onClick={() => go(item.href)}>Learn More</LearnMore>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <KeySection />
      <CTA />
    </main>
  );
}

// LASR /about: four mission tiles under the hero.
const aboutTiles = [
  {
    title: "Connect the ecosystem",
    text: "Bring government, academia and industry together to explore priority questions in AI and cyber security.",
  },
  {
    title: "Strengthen secure practice",
    text: "Help shape approaches organisations can use when developing or deploying AI in real settings.",
  },
  {
    title: "Build shared insight",
    text: "Support clearer understanding of AI security challenges by highlighting trends and emerging themes.",
  },
  {
    title: "Support commercialisation",
    text: "Translate research into practical solutions — surfacing and accelerating AI security capability across Africa.",
  },
];

// LASR about security cards: image-led pillar cards stacked beside the intro.
const securityCards = [
  {
    title: "Academia",
    text: "Universities and research groups contribute scientific rigour through theory, careful experimentation and peer-reviewed methods. Interdisciplinary work connects computer science, data science, ethics, social sciences and policy to foundational and applied AI questions.",
    image: "/images/research-collaboration.webp",
    variant: "is-1",
  },
  {
    title: "Industry",
    text: "Technology companies and infrastructure operators build and defend digital systems in practice. Their operational experience highlights real-world threats and helps translate laboratory research into deployable capability.",
    image: "/images/computing-research.webp",
    variant: "is-2",
  },
  {
    title: "Government",
    text: "Public institutions define critical operational questions: how to adopt AI safely, protect essential infrastructure and regulate emerging technologies. AIRLAB works with public institutions to help answer those questions and equip the leaders who act on them.",
    image: "/images/agentic-ai-plan-reason-act.webp",
    variant: "is-3",
  },
];

// Partner categories for the /about filter (LASR filters its partner list the same way).
const partnerCategories: Record<string, "Government" | "Academia" | "Industry"> = {
  "Cyberpro Global": "Industry",
  "Kenya School of Government": "Government",
  "Ministry of Information, Communications & the Digital Economy": "Government",
  "University of Nairobi": "Academia",
  "University of Kigali": "Academia",
  "National Computer and Cybercrimes Coordination Centre": "Government",
};

function AboutPage({ info }: { info: PageInfo }) {
  const [partnerFilter, setPartnerFilter] = useState<"all" | "gov" | "acad" | "ind">("all");
  const shownPartners = hostInstitutions.filter((org) => {
    const cat = partnerCategories[org.name];
    if (partnerFilter === "gov") return cat === "Government";
    if (partnerFilter === "acad") return cat === "Academia";
    if (partnerFilter === "ind") return cat === "Industry";
    return true;
  });
  const featuredResearch = frameworkDocs[0];
  return (
    <main>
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
        </div>
      </section>
      <section className="about-boxes section--small">
        <div className="container">
          <div className="about-hero-grid">
            {aboutTiles.map((tile) => (
              <div className="about-hero-tile" key={tile.title}>
                <h2>{tile.title}</h2>
                <p>{tile.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section--large">
        <div className="container security-main-wrap">
          <div className="security-left">
            <div className="security-header">
              <h3>About the Artificial Intelligence Research Laboratory (AIRLAB)</h3>
              <p>
                AI is embedded in critical systems and everyday services across Kenya's economy.
                AIRLAB, founded by Cyberpro Global and hosted at the Kenya School of Government,{" "}
                <strong>
                  helps identify where risks and opportunities are emerging across Africa's AI
                  ecosystem
                </strong>
                . Its purpose is to strengthen national security and economic growth by using the
                full potential of <strong>Kenyan government, academia and industry</strong> to
                increase national and regional AI security — enabling better detection, disruption
                and deterrence of threats to and from AI.
              </p>
            </div>
            <div className="security-bottom">
              <p className="security-insights">AIRLAB's research insights</p>
              <button className="lasr-btn lasr-btn--secondary" onClick={() => go("/ai-research")}>
                Learn more
              </button>
            </div>
          </div>
          <div className="security-right">
            {securityCards.map((card) => (
              <article className={`security-card ${card.variant}`} key={card.title}>
                <img
                  className="security-card-bg"
                  src={card.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <h4>{card.title}</h4>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section--large">
        <div className="container discover-wrap">
          <h3 className="discover-title">
            The AIRLAB pillars help align activity across Africa's AI ecosystem, supporting clearer
            understanding and more coordinated approaches to AI security.
          </h3>
          <button className="lasr-btn" onClick={() => go("/contact")}>
            Contact us
          </button>
        </div>
      </section>
      <section className="section--large">
        <div className="container">
          <div className="prog-list-head">
            <h3>AIRLAB Partners</h3>
            <div className="prog-filters" role="group" aria-label="Filter partners">
              {(
                [
                  ["All Partners", "all"],
                  ["Government", "gov"],
                  ["Academia", "acad"],
                  ["Industry", "ind"],
                ] as const
              ).map(([label, value]) => (
                <button
                  key={value}
                  className={`prog-filter ${partnerFilter === value ? "is-checked" : ""}`}
                  onClick={() => setPartnerFilter(value)}
                  aria-pressed={partnerFilter === value}
                >
                  <span className="prog-filter-box" aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="partner-list">
            {shownPartners.map((org) => (
              <article className="partner-item" key={org.name}>
                <div className="phd-logo">
                  <div className="opport-logo-box">
                    <img src={org.src} alt={org.alt} loading="lazy" />
                  </div>
                </div>
                <div className="phd-content">
                  <span className="partner-tag">{partnerCategories[org.name]}</span>
                  <div className="phd-text">
                    <h4>{org.name}</h4>
                    <p>{org.text}</p>
                  </div>
                  <LearnMore onClick={() => go(org.href)}>Learn more</LearnMore>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="featured-post-section">
        <div className="container featured-block">
          <h2>Latest Research</h2>
          <a
            className="about-featured-card"
            href={featuredResearch.href}
            target="_blank"
            rel="noreferrer"
          >
            <div className="article-toppers">
              <span className="partner-tag">{featuredResearch.tag}</span>
              <span className="article-date">February 2026</span>
            </div>
            <div className="article-text-block">
              <h4>{featuredResearch.title}</h4>
              <p className="text-4lines">{featuredResearch.text}</p>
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
      <KeySection />
      <CTA />
    </main>
  );
}

function EventsPage({ info }: { info: PageInfo }) {
  return (
    <main>
      <PageHero info={info} />
      <section className="section">
        <div className="container">
          <div className="news-head">
            <h3>Upcoming convening</h3>
          </div>
          <div className="events-list-wrap">
            <div className="events-list">
              <article className="event-item">
                <div className="event-item-content">
                  <div className="event-item-header">
                    <span className="event-tag is-upcoming">Upcoming</span>
                    <h4>Cyberweek Africa 2027</h4>
                    <p>
                      International Conference on Policy, Strategy &amp; Capacity Building. Over
                      four days, delegates engage with insights spanning cybersecurity automation,
                      AI governance, data trust, post-quantum cryptography, agentic AI, robotics and
                      the skills organisations need to build next.
                    </p>
                  </div>
                  <LearnMore onClick={() => go("https://www.cyberweekafrica.com/")}>
                    Visit Cyberweek Africa
                  </LearnMore>
                </div>
                <div className="event-dates">
                  <div className="event-date-block">
                    <span>Year</span>
                    <p>2027</p>
                  </div>
                  <div className="event-date-block">
                    <span>Location</span>
                    <p>Nairobi, Kenya</p>
                  </div>
                </div>
              </article>
              <article className="event-item">
                <div className="event-item-content">
                  <div className="event-item-header">
                    <span className="event-tag is-past">Past</span>
                    <h4>Cyberweek Africa 2026</h4>
                    <p>
                      The 2026 convening brought together cybersecurity leaders, policymakers,
                      industry, academia and practitioners at the Kenyatta International Convention
                      Centre (KICC), Nairobi. Delegates engaged with insights spanning cybersecurity
                      automation, AI governance, data trust, post-quantum cryptography, agentic AI,
                      robotics and the skills organisations need to build next.
                    </p>
                  </div>
                  <LearnMore onClick={() => go("https://www.cyberweekafrica.com/")}>
                    Visit Cyberweek Africa
                  </LearnMore>
                </div>
                <div className="event-dates">
                  <div className="event-date-block">
                    <span>Dates</span>
                    <p>27–30 October 2026</p>
                  </div>
                  <div className="event-date-block">
                    <span>Location</span>
                    <p>KICC, Nairobi</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
          <div className="lo-bottom">
            <p>AIRLAB convenes its network through Cyberweek Africa.</p>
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
                <a className="contact-link" href="tel:+254758500500">
                  +254 (0) 758 500 500
                </a>
                <a className="contact-link" href="tel:+254759500500">
                  +254 (0) 759 500 500
                </a>
              </div>
              <div className="contact-block">
                <span>Working hours</span>
                <p>
                  Mon – Sat: 8:00am – 6:00pm
                  <br />
                  Holidays: Closed
                </p>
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
                ["Programmes", "/programmes"],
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
            <h3 className="footer-title">Network</h3>
            <div className="footer-group">
              {[
                ["Careers", "/careers"],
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
        <span>
          © {new Date().getFullYear()} AIRLAB. An initiative of Cyberpro Global. All rights
          reserved.
        </span>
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
        ? "AIRLAB Africa | Artificial Intelligence Research Laboratory"
        : `${pageInfo[path]?.eyebrow || "AIRLAB"} | AIRLAB Africa`;
  }, [path]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <div id="main">{path === "/" ? <Home /> : <StandardPage path={path} />}</div>
      <Footer />
    </>
  );
}

import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Check,
  Compass,
  FileSearch,
  Menu,
  Mic2,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import Brand from "./components/Brand.jsx";
import FAQSection from "./components/FAQSection.jsx";
import WorkflowSection from "./components/WorkflowSection.jsx";
import careerImage from "./assets/career-exploration.jpg";
import interviewImage from "./assets/interview-practice.jpg";

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Features", "features"],
  ["How It Works", "workflow"],
  ["FAQ", "faq"],
];

const features = [
  { icon: FileSearch, index: "01", title: "AI Resume Analysis", text: "Turn your experience into a clear, accurate profile of the strengths you can bring." },
  { icon: BrainCircuit, index: "02", title: "Skill Discovery", text: "Surface technical and professional skills that may be missing from how you describe yourself." },
  { icon: Compass, index: "03", title: "Career Direction", text: "Explore realistic career paths matched to your abilities, interests and goals." },
  { icon: Target, index: "04", title: "Skill Gap Analysis", text: "Know precisely where you stand and what to improve for your next role." },
  { icon: Mic2, index: "05", title: "AI Interview Practice", text: "Practice role-specific questions and improve with structured, practical feedback." },
  { icon: TrendingUp, index: "06", title: "Personal Growth Plan", text: "Move forward with weekly priorities designed around your career goal." },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.05, 0.2] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const goTo = (event, id) => {
    event.preventDefault();
    setOpen(false);
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`header-shell ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        <Brand />
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a className={active === id ? "active" : ""} href={`#${id}`} key={id} onClick={(event) => goTo(event, id)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#get-started" onClick={(event) => goTo(event, "get-started")}>
          Get started <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
        <div className="hero-outline" aria-hidden="true">SKILLENGINE</div>
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="hero-kicker"><Sparkles size={15} /> YOUR PERSONAL CAREER COMPANION</span>
          <h1>Your Career Deserves <span>More Than a Resume.</span></h1>
          <p>Discover your strengths, identify skill gaps, practice AI-powered interviews and build the confidence to achieve your career goals.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#get-started">Get Started <ArrowRight size={17} /></a>
            <a className="button button-ghost" href="#workflow">Explore How It Works</a>
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="hero-glow" />
          <div className="career-orbit">
            <motion.div className="orbit-card orbit-resume" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>
              <span><FileSearch size={17} /></span>
              <div><b>Resume analysis</b><small>Experience mapped</small></div>
            </motion.div>
            <motion.div className="orbit-card orbit-skills" animate={{ y: [0, 7, 0] }} transition={{ duration: 5, repeat: Infinity }}>
              <span><BrainCircuit size={17} /></span>
              <div><b>Skill assessment</b><small>78% readiness</small></div>
            </motion.div>
            <motion.div className="orbit-card orbit-interview" animate={{ y: [0, -6, 0] }} transition={{ duration: 4.8, repeat: Infinity }}>
              <span><Mic2 size={17} /></span>
              <div><b>AI interview</b><small>Practice with feedback</small></div>
            </motion.div>
            <div className="career-core">
              <span className="core-icon"><Sparkles size={27} /></span>
              <b>SkillEngine</b>
              <small>YOUR CAREER PROFILE</small>
              <div className="core-progress"><i /></div>
              <div className="core-score"><b>78%</b><span>Career readiness</span></div>
            </div>
          </div>
        </motion.div>

        <div className="hero-proof">
          <span><Check size={14} /> Built for individual careers</span>
          <span><Check size={14} /> AI-guided next steps</span>
          <span><Check size={14} /> One clear growth journey</span>
        </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="about">
      <motion.div className="about-heading" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}>
        <span className="section-index">01 / ABOUT SKILLENGINE</span>
        <h2>Career clarity, built around <span>who you are.</span></h2>
      </motion.div>
      <motion.div className="about-copy" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.08 }}>
        <p>Most people know they need to improve. SkillEngine shows what to improve, why it matters and how to get there.</p>
        <a className="text-link" href="#features">Discover the platform <ArrowRight size={16} /></a>
      </motion.div>
    </section>
  );
}

function Features() {
  return (
    <section className="features section-wrap" id="features">
      <div className="section-heading">
        <span className="section-index">02 / PRODUCT FEATURES</span>
        <h2>Everything you need to move forward.</h2>
      </div>
      <div className="feature-grid">
        {features.map(({ icon: Icon, index, title, text }, position) => (
          <motion.article
            className="feature-item"
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: (position % 3) * 0.07 }}
          >
            <div className="feature-top"><span className="feature-icon"><Icon size={21} /></span><small>{index}</small></div>
            <h3>{title}</h3>
            <p>{text}</p>
            <ArrowUpRight size={18} className="feature-arrow" />
          </motion.article>
        ))}
      </div>
    </section>
  );
}

const stories = [
  {
    index: "03",
    title: "Know what you bring.",
    text: "SkillEngine turns your experience, resume and career interests into a meaningful picture of the skills you already have.",
    image: careerImage,
    imageAlt: "Professional planning a career direction",
  },
  {
    index: "04",
    title: "Find the role that fits.",
    text: "Explore career directions that match your strongest skills and turn a broad ambition into a specific, achievable goal.",
    image: interviewImage,
    imageAlt: "Professional preparing for an interview",
  },
  {
    index: "05",
    title: "Practice until it feels natural.",
    text: "Prepare for real interviews with role-focused questions, focused recording and practical feedback on every response.",
    image: interviewImage,
    imageAlt: "Individual practicing interview skills",
  },
];

function CareerJourney() {
  return (
    <section className="career-journey section-wrap" id="career-development">
      <div className="section-heading journey-heading">
        <span className="section-index">03–05 / CAREER DEVELOPMENT</span>
        <h2>From understanding to confidence.</h2>
      </div>
      {stories.map((story, index) => (
        <motion.article
          className={`journey-row ${index % 2 ? "reverse" : ""}`}
          key={story.title}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55 }}
        >
          <div className="journey-copy">
            <span>{story.index}</span>
            <h3>{story.title}</h3>
            <p>{story.text}</p>
            <a className="text-link" href="#workflow">View the full journey <ArrowRight size={16} /></a>
          </div>
          <motion.div className="journey-image" whileHover={{ scale: 1.015 }} transition={{ duration: 0.35 }}>
            <img src={story.image} alt={story.imageAlt} loading="lazy" decoding="async" />
            <div className="image-caption">
              <span><Sparkles size={14} /></span>
              <div><small>SkillEngine guidance</small><b>{index === 0 ? "Your skills, made visible" : index === 1 ? "A direction with purpose" : "Confidence through practice"}</b></div>
            </div>
          </motion.div>
        </motion.article>
      ))}
    </section>
  );
}

function Performance() {
  return (
    <section className="performance section-wrap" id="performance">
      <motion.div className="performance-copy" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
        <span className="section-index">06 / PERFORMANCE & GROWTH</span>
        <h2>See progress you can act on.</h2>
        <p>Understand your strengths, improvement areas and interview readiness in one focused performance view.</p>
        <a className="button button-primary" href="#workflow">Explore your journey <ArrowRight size={17} /></a>
      </motion.div>
      <motion.div className="performance-visual" initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.25 }}>
        <div className="score-ring"><div><b>78</b><small>/100</small></div><span>READINESS</span></div>
        <div className="performance-bars">
          {[["Technical skill", 82], ["Communication", 74], ["Problem solving", 86], ["Interview confidence", 68]].map(([label, value]) => (
            <div className="performance-bar" key={label}><div><span>{label}</span><b>{value}%</b></div><i><motion.em initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} /></i></div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Learning() {
  return (
    <section className="learning section-wrap" id="learning">
      <div className="learning-image">
        <img src={careerImage} alt="Individual building a career learning plan" loading="lazy" decoding="async" />
      </div>
      <motion.div className="learning-copy" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
        <span className="section-index">07 / PERSONALIZED LEARNING</span>
        <h2>One week at a time. One step closer.</h2>
        <p>Turn your skill gaps into a practical weekly roadmap built around your role goal and available time.</p>
        <div className="week-list">
          {[["01", "Strengthen core concepts"], ["02", "Practice a focused project"], ["03", "Take a mock interview"], ["04", "Reassess and improve"]].map(([week, task]) => (
            <div key={week}><b>{week}</b><span>{task}</span><Check size={15} /></div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta section-wrap" id="get-started">
      <div>
        <span className="section-index">YOUR NEXT CHAPTER</span>
        <h2>Stop guessing your career potential. <span>Start building it.</span></h2>
      </div>
      <a className="button button-white" href="#workflow">Explore SkillEngine <ArrowRight size={17} /></a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-wrap">
      <div className="footer-main">
        <div><Brand footer /><p>Build skills. Gain clarity. Move with confidence.</p></div>
        <nav aria-label="Footer navigation">
          {navigation.map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} SkillEngine</span><a href="#home">Back to top <ArrowUpRight size={14} /></a></div>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <About />
        <Features />
        <CareerJourney />
        <WorkflowSection />
        <Performance />
        <Learning />
        <FAQSection />
      </main>
      <FinalCTA />
      <Footer />
    </MotionConfig>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BookOpenCheck,
  Check,
  CircleHelp,
  FileText,
  Gauge,
  LayoutDashboard,
  Mic2,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

const tabs = [
  { name: "My Skills", icon: Sparkles },
  { name: "Career Goals", icon: Target },
  { name: "Assessments", icon: Gauge },
  { name: "Interview Practice", icon: Mic2 },
  { name: "Performance Reports", icon: BarChart3 },
];

const skillRows = [
  { label: "Frontend", value: 82, color: "blue" },
  { label: "Programming", value: 68, color: "violet" },
  { label: "Data & SQL", value: 54, color: "mint" },
  { label: "Communication", value: 76, color: "orange" },
];

function SkillPanel() {
  return (
    <div className="preview-main-content">
      <div className="preview-welcome">
        <div><span className="preview-overline">YOUR SKILL PROFILE</span><h3>A clearer view of your strengths.</h3></div>
        <span className="preview-tag"><Sparkles size={12} /> Illustrative preview</span>
      </div>
      <div className="preview-stat-row">
        <div className="preview-stat"><span>Skills mapped</span><b>18 <small>skills</small></b><small>Across 4 categories</small></div>
        <div className="preview-stat"><span>Profile progress</span><b>72<small>%</small></b><div className="mini-progress"><motion.i initial={{ width: 0 }} animate={{ width: "72%" }} transition={{ duration: 1, delay: 0.3 }} /></div></div>
        <div className="preview-stat trend-stat"><span>Recently added</span><b><TrendingUp size={17} /> 3 skills</b><small>From your latest review</small></div>
      </div>
      <div className="skill-profile-card">
        <div className="card-title-row"><div><b>Skill categories</b><small>A starting point for your next step</small></div><button aria-label="More about skill categories"><CircleHelp size={15} /></button></div>
        {skillRows.map((skill) => (
          <div className="skill-progress-row" key={skill.label}>
            <span>{skill.label}</span>            <div className={`progress-track ${skill.color}`}><motion.i initial={{ width: 0 }} animate={{ width: `${skill.value}%` }} transition={{ duration: 0.9, delay: 0.15 }} /></div><b>{skill.value}%</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function TabPanel({ active }) {
  if (active === "My Skills") return <SkillPanel />;
  const content = {
    "Career Goals": {
      eyebrow: "CAREER DIRECTION",
      title: "Explore a path that fits you.",
      description: "Compare example roles and choose the direction you want to work toward.",
      icon: Target,
      items: [["Frontend Developer", "React · JavaScript · UI"], ["Python Developer", "Python · APIs · SQL"], ["Data Analyst", "SQL · Data · Visualization"]],
    },
    Assessments: {
      eyebrow: "SKILL ASSESSMENTS",
      title: "Check what you know today.",
      description: "Practice role-related questions and review your progress by skill area.",
      icon: BookOpenCheck,
      items: [["JavaScript fundamentals", "12 questions · Skill check"], ["Problem solving", "8 questions · Skill check"], ["SQL essentials", "10 questions · Skill check"]],
    },
    "Interview Practice": {
      eyebrow: "INTERVIEW PRACTICE",
      title: "Build confidence, one answer at a time.",
      description: "Practice relevant questions and get structured feedback on your responses.",
      icon: Mic2,
      items: [["Tell me about a project", "Communication · Practice"], ["Explain your approach", "Problem solving · Practice"], ["Describe a challenge", "Technical · Practice"]],
    },
    "Performance Reports": {
      eyebrow: "PERSONAL PROGRESS",
      title: "See where to focus next.",
      description: "Review illustrative scorecards for skill strengths and improvement areas.",
      icon: BarChart3,
      items: [["Technical skills", "Strong foundation"], ["Communication", "Room to strengthen"], ["Next focus", "Practice & reassess"]],
    },
  }[active];
  const Icon = content.icon;
  return (
    <motion.div className="preview-main-content tabbed-panel" key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}>
      <div className="preview-welcome">
        <div><span className="preview-overline">{content.eyebrow}</span><h3>{content.title}</h3></div>
        <span className="preview-tag"><Sparkles size={12} /> Illustrative preview</span>
      </div>
      <p className="tab-intro">{content.description}</p>
      <div className="tab-preview-list">
        {content.items.map(([title, detail], index) => (
          <div className="tab-preview-item" key={title}>
            <span className={`tab-preview-icon tab-icon-${index}`}><Icon size={16} /></span>
            <span><b>{title}</b><small>{detail}</small></span>
            <ArrowUpRight size={15} className="tab-item-arrow" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function DashboardPreview() {
  const [active, setActive] = useState(tabs[0].name);
  return (
    <div className="product-preview-frame">
      <aside className="product-sidebar">
        <div className="sidebar-mark"><Sparkles size={17} /></div>
        <span className="sidebar-label">YOUR SPACE</span>
        <button className="sidebar-link is-active" aria-label="Overview"><LayoutDashboard size={16} /></button>
        <button className="sidebar-link" aria-label="Resume"><FileText size={16} /></button>
        <button className="sidebar-link" aria-label="Career goals"><Target size={16} /></button>
        <button className="sidebar-link" aria-label="Learning plan"><BookOpenCheck size={16} /></button>
        <div className="sidebar-bottom"><Search size={16} /></div>
      </aside>
      <div className="product-preview-content">
        <div className="product-topbar"><span>My career journey <span className="breadcrumb">/ Overview</span></span><span className="preview-avatar">S</span></div>
        <div className="product-tabs" role="tablist" aria-label="Product preview sections">
          {tabs.map(({ name, icon: Icon }) => (
            <button key={name} role="tab" aria-selected={active === name} className={active === name ? "selected" : ""} onClick={() => setActive(name)}>
              <Icon size={14} /><span>{name}</span>
            </button>
          ))}
        </div>
        <TabPanel active={active} />
      </div>
      <div className="preview-floating-note"><span className="floating-check"><Check size={13} /></span><span><b>Your next step, made clearer</b><small>Learn · Practice · Improve</small></span></div>
    </div>
  );
}

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, BrainCircuit, Check, Goal, Layers3, Mic2, RefreshCw, SearchCheck, Sparkles, UserRound } from "lucide-react";

const steps = [
  { number: "01", title: "Registration & Profile Creation", text: "Create your individual profile with the experience and goals that make your journey yours.", icon: UserRound },
  { number: "02", title: "Resume Upload", text: "Upload a PDF or DOCX resume and keep control over the experience you share.", icon: SearchCheck },
  { number: "03", title: "AI Skill Extraction", text: "Review the technical and professional skills identified from your resume.", icon: BrainCircuit },
  { number: "04", title: "Career Role Recommendations", text: "Explore career roles shaped by your confirmed skills and interests.", icon: CompassIcon },
  { number: "05", title: "Career Goal Selection", text: "Choose a direction to guide your assessments, practice and learning.", icon: Goal },
  { number: "06", title: "Skill Gap Analysis", text: "Compare your current strengths with the role and see where to focus.", icon: Layers3 },
  { number: "07", title: "Skill Assessment & AI Interview", text: "Test your knowledge and practice role-specific interview questions.", icon: Mic2 },
  { number: "08", title: "Performance Report", text: "Review your readiness, strengths, weaknesses and next priorities.", icon: BarChart3 },
  { number: "09", title: "Personalized Weekly Learning Plan", text: "Follow achievable weekly priorities aligned with your career goal.", icon: Sparkles },
  { number: "10", title: "Practice & Reassessment", text: "Learn, practice and reassess to turn progress into lasting confidence.", icon: RefreshCw },
];

function CompassIcon(props) {
  return <SearchCheck {...props} />;
}

export default function WorkflowSection() {
  return (
    <section className="workflow section-wrap" id="workflow">
      <div className="workflow-heading">
        <div>
          <span className="section-index">08 / HOW SKILLENGINE WORKS</span>
          <h2>A complete journey, from profile to progress.</h2>
        </div>
        <p>Ten connected steps designed to help you understand your skills, prepare for a role and keep improving.</p>
      </div>

      <div className="workflow-track">
        {steps.map(({ number, title, text, icon: Icon }, index) => (
          <motion.article
            className="workflow-step"
            id={`workflow-step-${number}`}
            key={number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.38, delay: Math.min(index * 0.025, 0.12) }}
          >
            <div className="workflow-marker"><span>{number}</span><i /></div>
            <div className="workflow-icon"><Icon size={20} /></div>
            <div className="workflow-copy">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <span className="workflow-check"><Check size={14} /></span>
          </motion.article>
        ))}
      </div>
      <a className="workflow-link" href="#get-started">Start your SkillEngine journey <ArrowRight size={17} /></a>
    </section>
  );
}

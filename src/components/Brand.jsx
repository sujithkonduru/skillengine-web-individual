import { Sparkles } from "lucide-react";

export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}`} href="#home" aria-label="SkillEngine home">
      <span className="brand-symbol"><Sparkles size={19} strokeWidth={2.2} /></span>
      <span>skill<span>engine</span></span>
    </a>
  );
}

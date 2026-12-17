import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const questions = [
  {
    question: "Who is SkillEngine designed for?",
    answer: "SkillEngine is for individuals—students, freshers, job seekers, working professionals and career switchers—who want to understand their skills and prepare for their next career step.",
  },
  {
    question: "What happens when I upload my resume?",
    answer: "Your resume is used to identify experience, education, technical skills and professional competencies for a draft profile. You can review and correct extracted details before continuing.",
  },
  {
    question: "Which resume formats can I use?",
    answer: "The resume upload workflow is designed for PDF and DOCX files.",
  },
  {
    question: "How do skill assessments and interview practice work?",
    answer: "You can practice questions related to your selected career goal and review structured feedback across relevant skill areas. The previews on this website are illustrative, not live assessment results.",
  },
  {
    question: "What will I see in a performance report?",
    answer: "A report preview can include an overall score, technical skill results, communication feedback, strengths, weaknesses and suggested improvement areas.",
  },
  {
    question: "How is my learning plan personalized?",
    answer: "A weekly roadmap connects your chosen career goal with your assessment findings and identified skill gaps, helping you prioritize what to learn and practice next.",
  },
];

export default function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState(0);
  return (
    <section className="faq-section section-shell" id="faq">
      <div className="faq-intro">
        <span className="eyebrow">GOOD TO KNOW</span>
        <h2>Questions before<br /><span>you get started?</span></h2>
        <p>A few helpful details about the individual SkillEngine experience.</p>
        <div className="faq-decoration" aria-hidden="true"><span>?</span></div>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }, index) => {
          const isOpen = openQuestion === index;
          return (
            <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={question}>
              <button
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpenQuestion(isOpen ? -1 : index)}
              >
                <span>{question}</span><ChevronDown size={18} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p>{answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

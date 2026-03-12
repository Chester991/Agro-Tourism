import { motion } from "framer-motion";
import { AlertTriangle, ArrowRight } from "lucide-react";

const ease = [0.25, 0.1, 0.25, 1] as const;

const questions = [
  "Are you clear about what kind of Agro Tourism model suits your land?",
  "Do you know what today's paying customers actually want?",
  "Are you sure you're not planning to overspend on the wrong setup?",
  "Do you understand the real challenges of operations, marketing, and customer experience?",
  "Are you building a business… or only building a farm with no demand?",
];

const wastes = ["💰 Money", "⏱️ Time", "💪 Effort", "🧠 Confidence"];

const ProblemSection = () => (
  <section id="problem" className="section-padding">
    <div className="container-main">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="label-ui">The Problem</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
          Before You Start Agro Tourism, Ask Yourself…
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease }}
        className="mt-10 space-y-3 max-w-2xl mx-auto"
      >
        {questions.map((q, i) => (
          <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-card transition-all duration-200 hover:-translate-y-0.5" style={{ boxShadow: "var(--card-shadow)" }}>
            <AlertTriangle size={18} className="text-primary flex-shrink-0 mt-0.5" />
            <span className="text-foreground font-medium text-sm">{q}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2, ease }}
        className="mt-10 p-8 rounded-2xl bg-card text-center max-w-2xl mx-auto"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <p className="text-lg font-bold text-foreground">
          Most beginners start with <span className="font-serif-display italic text-primary">excitement</span>.
        </p>
        <p className="text-lg font-bold text-foreground mt-1">
          Very few start with <span className="font-serif-display italic text-primary">clarity</span>.
        </p>
        <p className="mt-4 text-muted-foreground text-sm">That is why many people waste:</p>
        <div className="mt-4 flex flex-wrap gap-3 justify-center">
          {wastes.map((w) => (
            <span key={w} className="px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-bold">{w}</span>
          ))}
        </div>
        <p className="mt-6 text-primary font-bold text-lg">This event is designed to prevent that.</p>
        <a href="#pricing" className="cta-primary mt-6 gap-2">
          Get Clarity Before You Start <ArrowRight size={16} />
        </a>
      </motion.div>
    </div>
  </section>
);

export default ProblemSection;

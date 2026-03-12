import { motion } from "framer-motion";
import { ShieldAlert, TrendingUp, Eye, Lightbulb } from "lucide-react";

const ease = [0.25, 0.1, 0.25, 1] as const;

const cards = [
  {
    icon: ShieldAlert,
    num: "01",
    title: "The Threats",
    desc: "The silent mistakes that destroy Agro Tourism projects before they even start.",
  },
  {
    icon: TrendingUp,
    num: "02",
    title: "The Opportunities",
    desc: "Where the real beginner-friendly opportunities exist — and where most people look in the wrong direction.",
  },
  {
    icon: Eye,
    num: "03",
    title: "Real-Life Challenges",
    desc: "The practical ground realities nobody talks about openly.",
  },
  {
    icon: Lightbulb,
    num: "04",
    title: "The Thinking Framework",
    desc: "How to evaluate Agro Tourism through: Setup, Marketing, Operations, Money Model & Customer Experience.",
  },
];

const LearnSection = () => (
  <section id="learn" className="section-padding bg-muted/50">
    <div className="container-main">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center max-w-2xl mx-auto"
      >
        <span className="label-ui">What You'll Learn</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
          What This 3-Hour Session Will Show You
        </h2>
        <p className="mt-3 text-muted-foreground">A structured, practical framework — not motivational fluff.</p>
      </motion.div>

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        {cards.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08, ease }}
            className="group p-8 rounded-2xl bg-card transition-all duration-300 hover:-translate-y-1"
            style={{ boxShadow: "var(--card-shadow)" }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow)")}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <c.icon size={22} />
              </div>
              <span className="text-3xl font-bold text-border">{c.num}</span>
            </div>
            <h3 className="text-xl font-bold text-foreground">{c.title}</h3>
            <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default LearnSection;

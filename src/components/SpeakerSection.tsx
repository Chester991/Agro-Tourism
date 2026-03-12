import { motion } from "framer-motion";
import speakerImg from "@/assets/speaker-vevek.jpg";

const ease = [0.25, 0.1, 0.25, 1] as const;

const SpeakerSection = () => (
  <section id="speaker" className="section-padding">
    <div className="container-main">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center"
      >
        <span className="label-ui">Your Host</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">
          Hosted by <span className="font-serif-display italic text-primary">Vevek Gahatraj</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease }}
        className="mt-12 p-8 rounded-2xl bg-card flex flex-col md:flex-row items-center gap-8 max-w-3xl mx-auto"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        <div className="w-36 h-36 rounded-2xl overflow-hidden flex-shrink-0 ring-4 ring-primary/20">
          <img src={speakerImg} alt="Vevek Gahatraj — Agro Tourism Expert" className="w-full h-full object-cover" />
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground">Vevek Gahatraj</h3>
          <p className="mt-1 text-sm font-bold text-primary">Agro Tourism Expert, Trainer & Consultant · 10+ Years Experience</p>
          <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
            Helping beginners and serious planners understand how to start Agro Tourism professionally and avoid costly mistakes. This session is designed for clarity, honesty, and on-ground practical thinking — especially for those who want to begin the right way instead of learning everything through expensive trial-and-errors.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default SpeakerSection;

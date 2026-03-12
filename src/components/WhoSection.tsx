import { motion } from "framer-motion";
import { CheckCircle2, XCircle, ArrowRight } from "lucide-react";

const ease = [0.25, 0.1, 0.25, 1] as const;

const shouldAttend = [
  "People planning to start Agro Tourism",
  "Land owners exploring Agro Tourism as a business",
  "Urban professionals shifting to farm life",
  "Families planning Agro Tourism investments",
  "Beginners looking for professional clarity",
  "Those who want the right start — not trial-and-error",
];

const shouldNot = [
  "People looking only for free information",
  "Those not serious about action in the next 12–24 months",
  "People expecting a picnic-style event",
  "Those who want only inspiration without practical learning",
];

const WhoSection = () => (
  <section id="who" className="section-padding bg-muted/50">
    <div className="container-main">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center max-w-xl mx-auto"
      >
        <span className="label-ui">Is This For You?</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">Who Should Attend</h2>
      </motion.div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease }}
          className="p-7 rounded-2xl bg-card"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <h3 className="font-bold text-foreground flex items-center gap-2.5 text-lg">
            <CheckCircle2 size={22} className="text-primary" /> ✅ This Event Is For You If…
          </h3>
          <ul className="mt-6 space-y-4">
            {shouldAttend.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease }}
          className="p-7 rounded-2xl bg-card"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <h3 className="font-bold text-foreground flex items-center gap-2.5 text-lg">
            <XCircle size={22} className="text-destructive" /> ❌ This Event Is NOT For You If…
          </h3>
          <ul className="mt-6 space-y-4">
            {shouldNot.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-destructive flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2, ease }}
        className="mt-8 text-center"
      >
        <a href="#pricing" className="cta-primary gap-2">
          Yes, I Want Clarity <ArrowRight size={16} />
        </a>
      </motion.div>
    </div>
  </section>
);

export default WhoSection;

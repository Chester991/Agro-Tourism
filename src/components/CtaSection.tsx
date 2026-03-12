import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const ease = [0.25, 0.1, 0.25, 1] as const;

const CtaSection = () => (
  <section className="section-padding relative overflow-hidden">
    <div className="absolute inset-0 bg-foreground" />
    <div className="relative z-10 container-main text-center">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
      >
        <span className="label-ui">Don't Miss This</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-primary-foreground">
          Avoid Costly Agro Tourism Mistakes
        </h2>
        <p className="mt-5 max-w-2xl mx-auto text-primary-foreground/70 leading-relaxed">
          Many beginners fail not because Agro Tourism is bad — but because they start with wrong assumptions, wrong setup sequence, wrong customer target, and wrong spending priorities.
        </p>
        <p className="mt-4 max-w-lg mx-auto font-semibold text-primary-foreground/85">
          Get clarity before you invest your time, land, and money.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#pricing" className="cta-primary gap-2 text-lg">
            Reserve Your Seat Now <ArrowRight size={18} />
          </a>
          <a
            href="/Before_You_Start_Agro_Tourism.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border-2 border-primary-foreground/30 px-8 py-4 text-base font-bold text-primary-foreground/80 transition-all duration-300 hover:bg-primary-foreground/10 gap-2"
          >
            <Download size={16} /> Download Brochure (PDF)
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CtaSection;

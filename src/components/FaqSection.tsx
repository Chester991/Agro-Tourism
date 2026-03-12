import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ease = [0.25, 0.1, 0.25, 1] as const;

const faqs = [
  {
    q: "Can I attend online live?",
    a: "Full live streaming is NOT available. The online option is the Digital Highlights Pass. Or choose the Serious Starter Pass — no matter where you are based, you can benefit.",
  },
  {
    q: "Will this session be practical or only motivational?",
    a: "It will be practical. The goal is clarity, not empty motivation.",
  },
  {
    q: "Is this only for beginners?",
    a: "Yes. This session is specially designed for beginners and serious planners.",
  },
  {
    q: "I cannot travel to Pune. Can I still benefit?",
    a: "Yes. You can book the Digital Highlights Pass or choose the Serious Starter Pass and access the core takeaways.",
  },
  {
    q: "Will there be an offer to work further with you?",
    a: "Yes. At the end of the session, there will be clear next-step options for those who want deeper support.",
  },
];

const FaqSection = () => (
  <section id="faq" className="section-padding bg-muted/50">
    <div className="container-main max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center"
      >
        <span className="label-ui">Got Questions?</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">Frequently Asked Questions</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease }}
        className="mt-10"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="rounded-2xl bg-card px-6 border-none"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <AccordionTrigger className="text-left font-bold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FaqSection;

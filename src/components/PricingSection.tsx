import { motion } from "framer-motion";
import { Check, Zap, ArrowRight, Star } from "lucide-react";

const ease = [0.25, 0.1, 0.25, 1] as const;

const plans = [
  {
    name: "Digital Replay",
    subtitle: "Highlights Pass",
    tagline: "Can't attend in Pune but want the key insights?",
    price: "₹499",
    originalPrice: "₹799",
    features: [
      "Curated digital highlights",
      "Summary notes / PDF",
      "Limited-time replay access",
      "Limited-time offer access",
    ],
    cta: "Register Now",
    popular: false,
    href: "https://docs.google.com/forms/d/e/1FAIpQLSeIDd2Pc5dOo3CU5EaI_fcfwq5EEemN-_5lJGQfcqXQZltIHQ/viewform",
  },
  {
    name: "Live Seminar Pass",
    subtitle: "Pune, Maharashtra",
    tagline: "Want to attend live and understand if Agro Tourism is right for you?",
    price: "₹2,999",
    originalPrice: "₹3,499",
    features: [
      "Full 3-hour offline seminar access",
      "Seminar worksheets + PDF notes",
      "Main session Q&A access",
      "Limited replay access",
    ],
    note: "Only 20–25 seats available",
    cta: "Book Your Seat",
    popular: true,
    href: "https://docs.google.com/forms/d/e/1FAIpQLSceUz8mgnJ0O6R3ZpYl4kmF9BoEJdXmG367QJXTH9j5m32khw/viewform",
  },
  {
    name: "Serious Starter Pass",
    subtitle: "For Serious Planners",
    tagline: "Need clarity, direct guidance, and next-step direction?",
    price: "₹4,500",
    originalPrice: "₹5,000",
    features: [
      "Everything in Live Seminar Pass",
      "Project Clarity Scorecard",
      "Beginner Launch Worksheet",
      "Fast-track consulting application",
      "Premium Deep-Dive Q&A session",
      "₹2,500 credit for paid consulting (7 days)",
    ],
    cta: "Apply For Serious Starter",
    popular: false,
    href: "https://docs.google.com/forms/d/e/1FAIpQLSd_DwsN_5_esrsNrCgdkJFPm5m5AZNuVEJ42yh3Yx62Y4BOwQ/viewform",
  },
];

const PricingSection = () => (
  <section id="pricing" className="section-padding">
    <div className="container-main">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, ease }}
        className="text-center max-w-xl mx-auto"
      >
        <span className="label-ui">Choose Your Plan</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground">Early Bird Pricing</h2>
        <p className="mt-3 text-muted-foreground">
          Early Bird Offer valid for a <strong>limited time only</strong>. After this, prices will increase.
        </p>
      </motion.div>

      <div className="mt-12 grid md:grid-cols-3 gap-6 items-start">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1, ease }}
            className={`relative p-7 rounded-2xl bg-card flex flex-col transition-all duration-300 hover:-translate-y-1 ${plan.popular ? "ring-2 ring-primary md:scale-105" : ""
              }`}
            style={{ boxShadow: plan.popular ? "var(--card-shadow-hover)" : "var(--card-shadow)" }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "var(--card-shadow-hover)")}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = plan.popular ? "var(--card-shadow-hover)" : "var(--card-shadow)")}
          >
            {plan.popular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-5 py-1.5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
                <Zap size={12} /> Most Popular
              </span>
            )}

            <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
            <p className="text-xs font-semibold text-muted-foreground mt-0.5">{plan.subtitle}</p>

            <div className="mt-5 flex items-end gap-2">
              <span className="text-4xl font-bold text-foreground">{plan.price}</span>
              <span className="text-sm text-muted-foreground line-through mb-1">{plan.originalPrice}</span>
            </div>

            <p className="mt-4 text-sm text-muted-foreground italic leading-relaxed">"{plan.tagline}"</p>

            {plan.note && (
              <p className="mt-2 text-xs font-bold text-primary flex items-center gap-1">
                <Star size={12} /> {plan.note}
              </p>
            )}

            <ul className="mt-6 space-y-3 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <Check size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={plan.href}
              className={`mt-7 inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 gap-2 ${plan.popular
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground"
                }`}
              style={{ boxShadow: plan.popular ? "var(--btn-shadow)" : "none" }}
            >
              {plan.cta} <ArrowRight size={14} />
            </a>
          </motion.div>
        ))}
      </div>

      {/* Trust line */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.3, ease }}
        className="mt-8 text-center text-sm text-muted-foreground"
      >
        💡 Not sure which plan? The <strong>Live Seminar Pass</strong> is the best value for most attendees.
      </motion.p>
    </div>
  </section>
);

export default PricingSection;

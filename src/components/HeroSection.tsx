import { motion } from "framer-motion";
import { CalendarDays, MapPin, Clock, Users, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-farm.jpg";
import CountdownTimer from "./CountdownTimer";

const ease = [0.25, 0.1, 0.25, 1] as const;

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <img src={heroImg} alt="Lush green agro tourism farmland" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
    </div>

    {/* Content */}
    <div className="relative z-10 container-main px-6 py-32 w-full">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-primary/20 border border-primary/40 backdrop-blur-sm"
      >
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        <span className="text-sm font-bold tracking-wide uppercase text-primary-foreground/90">
          Early Bird Offer · Limited to 20–25 Seats
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold max-w-3xl leading-[1.08] text-primary-foreground"
      >
        Before You Start{" "}
        <span className="font-serif-display italic text-primary">
          Agro Tourism
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
        className="mt-6 text-lg md:text-xl max-w-xl leading-relaxed text-primary-foreground/75"
      >
        Learn the real threats, opportunities, and practical realities of Agro Tourism <strong className="text-primary-foreground">BEFORE</strong> investing your time, money, and land.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease }}
        className="mt-8 flex flex-wrap gap-4"
      >
        <a href="#pricing" className="cta-primary gap-2 text-lg px-10 py-4">
          Reserve Your Seat Now <ArrowRight size={18} />
        </a>
        <a href="#pricing" className="cta-secondary text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10">
          See Event Plans
        </a>
      </motion.div>

      {/* Event details */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease }}
        className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-primary-foreground/60"
      >
        <span className="flex items-center gap-2"><CalendarDays size={16} className="text-primary" /> Monday, 23rd March 2026</span>
        <span className="flex items-center gap-2"><Clock size={16} className="text-primary" /> 3:00 PM – 6:00 PM</span>
        <span className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> Pune, Maharashtra</span>
        <span className="flex items-center gap-2"><Users size={16} className="text-primary" /> Only 20–25 Seats</span>
      </motion.div>

      {/* Countdown */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease }}
        className="mt-10"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Early Bird Offer Ends In:</p>
        <CountdownTimer />
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

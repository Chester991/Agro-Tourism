import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sprout } from "lucide-react";

const links = [
  { label: "What You'll Learn", href: "#learn" },
  { label: "Who It's For", href: "#who" },
  { label: "Plans", href: "#pricing" },
  { label: "FAQs", href: "#faq" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-foreground/30 backdrop-blur-xl">
      <div className="container-main flex items-center justify-between h-16 px-6">
        <a href="#" className="flex items-center gap-2 text-primary-foreground font-bold text-lg">
          <Sprout size={22} className="text-primary" />
          <span>Agro<span className="font-serif-display italic">Tourism</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <a href="#pricing" className="cta-primary text-sm py-2.5 px-6">
            Register Now
          </a>
        </div>

        <button className="md:hidden text-primary-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-foreground/95 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-primary-foreground/80">
                  {l.label}
                </a>
              ))}
              <a href="#pricing" onClick={() => setOpen(false)} className="cta-primary text-sm py-2.5 text-center">
                Register Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

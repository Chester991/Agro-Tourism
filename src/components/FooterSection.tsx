import { Sprout } from "lucide-react";

const FooterSection = () => (
  <footer className="py-10 px-6 border-t border-border">
    <div className="container-main flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2 text-foreground font-bold">
        <Sprout size={18} className="text-primary" />
        <span>Agro<span className="font-serif-display italic">Tourism</span></span>
      </div>
      <p>© 2026 Before You Start Agro Tourism · Hosted by Vevek Gahatraj</p>
      <div className="flex gap-6">
        <a href="/Before_You_Start_Agro_Tourism.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
          Event Brochure (PDF)
        </a>
        <a href="#pricing" className="hover:text-foreground transition-colors">
          Register
        </a>
      </div>
    </div>
  </footer>
);

export default FooterSection;

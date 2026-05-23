import { motion } from "framer-motion";
import { FaLinkedinIn, FaInstagram, FaXTwitter, FaFacebook } from "react-icons/fa6";

const footerLinks = {
  Company: ["About", "Services", "Portfolio", "Careers"],
  Services: ["Strategy", "Consulting", "Development", "Brand Identity"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

const socials = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaXTwitter, href: "#", label: "X" },
  { icon: FaFacebook, href: "#", label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/20 pt-20 pb-10 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-primary/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <a href="#" className="font-serif text-3xl font-bold tracking-widest gold-gradient-text inline-block mb-6" data-testid="footer-logo">
              HEMANT
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed font-light max-w-xs mb-8">
              Redefining excellence in luxury business. Where vision meets uncompromising execution.
            </p>
            <div className="flex items-center gap-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  className="w-9 h-9 border border-border/40 hover:border-primary/60 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-testid={`footer-social-${label.toLowerCase()}`}
                >
                  <Icon size={14} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-[0.25em] text-foreground font-semibold mb-6">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-light"
                      data-testid={`footer-link-${link.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground/60 font-light tracking-wider">
            &copy; {new Date().getFullYear()} Hemant. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/40 font-light tracking-widest uppercase">
            Luxury redefined
          </p>
        </div>
      </div>
    </footer>
  );
}

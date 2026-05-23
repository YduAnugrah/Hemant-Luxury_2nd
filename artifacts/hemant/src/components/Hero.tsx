import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24" id="home">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      >
        <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-background/90" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-6 font-semibold" data-testid="hero-subtitle">
            Welcome to the Elite
          </p>
        </motion.div>

        <motion.h1
          className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold max-w-4xl mx-auto leading-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          data-testid="hero-title"
        >
          Unapologetic <span className="gold-gradient-text">Luxury</span> for Visionary Brands.
        </motion.h1>

        <motion.p
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          We command presence. An exclusive collective dedicated to crafting unforgettable experiences, profound aesthetics, and undeniable market power.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <Button 
            className="h-14 px-10 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none uppercase tracking-widest text-sm font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] border border-primary"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="hero-cta-primary"
          >
            Become a Client
          </Button>
          <Button 
            variant="outline"
            className="h-14 px-10 bg-transparent text-foreground border-border/50 hover:bg-white/5 hover:border-primary/50 hover:text-primary rounded-none uppercase tracking-widest text-sm font-semibold transition-all duration-300"
            onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            data-testid="hero-cta-secondary"
          >
            View Our Work
          </Button>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs tracking-widest text-muted-foreground uppercase">Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}

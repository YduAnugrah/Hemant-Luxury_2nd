import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-32 relative bg-background" id="about">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <div className="absolute inset-0 border border-primary/20 m-4 z-10 pointer-events-none" />
              <img 
                src="/about-img.png" 
                alt="Luxurious office interior" 
                className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-700 hover:scale-105"
                data-testid="about-image"
              />
            </div>
            {/* Decorative Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-primary/50" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-primary/50" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-primary" />
              <span className="text-primary tracking-widest uppercase text-sm font-semibold">The Collective</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
              A Private Members' Club for <span className="gold-gradient-text">Exceptional</span> Businesses.
            </h2>
            
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed text-lg">
              <p>
                HEMANT is not an agency. We are a collective of obsessed artisans, strategic masterminds, and design purists. We partner strictly with brands that refuse to compromise.
              </p>
              <p>
                In a world of templates and safety, we build bespoke empires. Our spaces—both physical and digital—are crafted with a meticulous attention to detail that commands absolute authority.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-serif text-3xl text-primary mb-2">01</h4>
                <p className="uppercase tracking-widest text-xs font-semibold text-foreground">Obsessive Detail</p>
              </div>
              <div>
                <h4 className="font-serif text-3xl text-primary mb-2">02</h4>
                <p className="uppercase tracking-widest text-xs font-semibold text-foreground">Absolute Exclusivity</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

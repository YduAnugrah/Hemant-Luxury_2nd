import { motion } from "framer-motion";
import { Gem, Shield, Crown, Building2 } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Crown,
      title: "Brand Authority",
      description: "Forging unshakeable market positioning and visual identities that demand respect and command a premium."
    },
    {
      icon: Building2,
      title: "Architectural Vision",
      description: "Designing physical spaces that embody power, exclusivity, and profound aesthetic refinement."
    },
    {
      icon: Shield,
      title: "Private Advisory",
      description: "Discrete, high-level strategic counsel for visionary leaders navigating complex business landscapes."
    },
    {
      icon: Gem,
      title: "Bespoke Digital",
      description: "Crafting digital experiences that feel less like websites and more like exclusive private clubs."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-32 relative bg-[#050505]" id="services">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-8 bg-primary/50" />
            <span className="text-primary tracking-widest uppercase text-sm font-semibold">Offerings</span>
            <div className="h-[1px] w-8 bg-primary/50" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Instruments of <span className="gold-gradient-text">Ascension</span>
          </h2>
          <p className="text-muted-foreground font-light text-lg">
            We provide a curated suite of services designed exclusively for organizations ready to transcend their categories.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="glass-card p-10 relative group overflow-hidden"
              data-testid={`service-card-${index}`}
            >
              {/* Subtle hover background effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-full border border-primary/30 flex items-center justify-center mb-8 group-hover:border-primary/80 transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

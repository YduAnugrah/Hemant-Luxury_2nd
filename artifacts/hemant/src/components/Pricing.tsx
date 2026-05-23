import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const plans = [
    {
      name: "The Foundation",
      price: "15k",
      description: "For emerging luxury brands seeking definitive positioning.",
      features: [
        "Brand Identity & Architecture",
        "Strategic Positioning Document",
        "Digital Presence Design",
        "1 Month Advisory Access"
      ]
    },
    {
      name: "The Syndicate",
      price: "45k",
      description: "Comprehensive ecosystem design for established power players.",
      features: [
        "Complete Brand Transformation",
        "Physical Space Conceptualization",
        "Full-Stack Digital Platform",
        "Quarterly Executive Strategy",
        "Priority Asset Production"
      ],
      highlighted: true
    },
    {
      name: "Bespoke",
      price: "POA",
      description: "Infinite scope. For sovereign entities requiring absolute dominance.",
      features: [
        "Unlimited Retainer Access",
        "Global Brand Deployment",
        "Custom Hardware & Software",
        "Dedicated Partner Liaison",
        "Total Secrecy Guarantee"
      ]
    }
  ];

  return (
    <section className="py-32 relative bg-background" id="pricing">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-8 bg-primary/50" />
            <span className="text-primary tracking-widest uppercase text-sm font-semibold">Investment</span>
            <div className="h-[1px] w-8 bg-primary/50" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Commitment to <span className="gold-gradient-text">Excellence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`glass-card p-10 relative flex flex-col h-full ${
                plan.highlighted ? "border-primary/50 shadow-[0_0_30px_rgba(212,175,55,0.1)] lg:-translate-y-4" : ""
              }`}
              data-testid={`pricing-card-${index}`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-[10px] tracking-widest uppercase font-bold">
                  Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-serif text-2xl text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground font-light text-sm h-10">{plan.description}</p>
              </div>
              
              <div className="mb-10 flex items-baseline gap-1">
                <span className="text-sm font-semibold text-primary">Starts at $</span>
                <span className="font-serif text-5xl font-bold text-foreground">{plan.price}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-muted-foreground font-light text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                className={`w-full h-12 rounded-none uppercase tracking-widest text-xs font-semibold ${
                  plan.highlighted 
                    ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                    : "bg-transparent border border-primary/50 text-primary hover:bg-primary/10"
                }`}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Inquire Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

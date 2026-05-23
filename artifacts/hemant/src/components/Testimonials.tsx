import { motion } from "framer-motion";

export function Testimonials() {
  const quotes = [
    {
      text: "Working with HEMANT is not a vendor relationship. It is an initiation into a higher tier of business existence. They stripped away the noise and left only power.",
      author: "Elias Vance",
      title: "CEO, Vanguard Holdings"
    },
    {
      text: "The level of restraint and sophistication they brought to our physical spaces redefined our entire brand. They understand that true luxury never shouts.",
      author: "Sofia Laurent",
      title: "Founder, Maison Laurent"
    }
  ];

  return (
    <section className="py-32 relative bg-[#030303] border-y border-border/20" id="testimonials">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23d4af37\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }} />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          {quotes.map((quote, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
              className="relative"
            >
              <span className="absolute -top-10 -left-6 text-8xl font-serif text-primary/10 leading-none select-none">"</span>
              <p className="font-serif text-2xl md:text-3xl text-foreground leading-snug mb-8 relative z-10 italic">
                {quote.text}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-primary" />
                <div>
                  <h4 className="text-foreground tracking-widest uppercase text-sm font-semibold">{quote.author}</h4>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider mt-1">{quote.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

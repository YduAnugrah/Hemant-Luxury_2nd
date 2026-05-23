import { motion } from "framer-motion";

export function Portfolio() {
  const projects = [
    {
      title: "The Obsidian Tower",
      category: "Architecture",
      image: "/project-1.png",
      span: "md:col-span-2 lg:col-span-2 row-span-2"
    },
    {
      title: "Aura Executive Suite",
      category: "Interior Design",
      image: "/project-2.png",
      span: "md:col-span-1 lg:col-span-1 row-span-1"
    },
    {
      title: "Lumina Monolith",
      category: "Material Curation",
      image: "/project-3.png",
      span: "md:col-span-1 lg:col-span-1 row-span-1"
    }
  ];

  return (
    <section className="py-32 relative bg-background" id="portfolio">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-primary/50" />
              <span className="text-primary tracking-widest uppercase text-sm font-semibold">The Archive</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">
              Selected <span className="gold-gradient-text">Masterpieces</span>
            </h2>
          </div>
          <button className="text-xs tracking-widest uppercase font-semibold text-primary hover:text-primary/80 flex items-center gap-2 transition-colors border-b border-primary pb-1 self-start md:self-end">
            View Full Archive
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative group overflow-hidden ${project.span}`}
              data-testid={`portfolio-item-${index}`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-primary tracking-widest uppercase text-xs font-semibold mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {project.category}
                </p>
                <h3 className="font-serif text-2xl md:text-3xl text-white font-medium">
                  {project.title}
                </h3>
              </div>
              
              {/* Border accents on hover */}
              <div className="absolute inset-6 border border-primary/0 group-hover:border-primary/30 transition-colors duration-500 z-20 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

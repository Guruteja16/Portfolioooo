import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Code2 as Github } from 'lucide-react';

const Projects = () => {
  const { data } = usePortfolio();
  
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto w-full relative">
      <div className="absolute top-40 -left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">Featured Projects</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data?.projects?.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-3xl overflow-hidden group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 border border-[var(--glass-border)]"
          >
            <div className="relative h-56 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="p-8 flex flex-col gap-4 h-[calc(100%-14rem)] bg-[var(--bg-color)]/50 backdrop-blur-sm relative z-20 -mt-4 rounded-t-3xl border-t border-[var(--glass-border)]">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-sm opacity-70 leading-relaxed line-clamp-3">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {project.techStack?.map((tech, i) => (
                  <span key={i} className="text-xs font-bold px-3 py-1 bg-primary/10 text-primary rounded-lg border border-primary/10">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-6 mt-2 border-t border-[var(--glass-border)]">
                {project.githubLink && project.githubLink !== '#' && (
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-bold opacity-70 hover:opacity-100 hover:text-primary transition-all">
                    <Github size={18} /> GitHub
                  </a>
                )}

              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;

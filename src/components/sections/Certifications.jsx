import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

const Certifications = () => {
  const { data } = usePortfolio();
  
  return (
    <section id="certifications" className="py-20 px-6 max-w-6xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">Certifications</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data?.certifications?.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-2xl overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all p-5 border border-[var(--glass-border)]"
          >
            <div className="w-full h-48 rounded-xl overflow-hidden relative mb-5">
              <img src={cert.image} alt={cert.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                {cert.link && cert.link !== '#' && (
                  <a href={cert.link} target="_blank" rel="noreferrer" className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full text-sm font-bold shadow-lg hover:scale-105 transition-transform">View Certificate</a>
                )}
              </div>
            </div>
            <h3 className="font-bold text-xl leading-tight mb-3">{cert.name}</h3>
            <div className="flex justify-between items-center text-sm mb-1">
              <span className="font-bold text-primary bg-primary/10 px-3 py-1 rounded-md">{cert.issuer}</span>
              <span className="opacity-60 font-medium">{cert.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;

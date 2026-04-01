import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { GraduationCap, Award } from 'lucide-react';

const TimelineItem = ({ title, subtitle, date, description, icon, align = 'left' }) => (
  <div className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-12 ${align === 'right' ? 'md:flex-row-reverse' : ''}`}>
    <div className="hidden md:block w-5/12" />
    <div className="z-20 w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center shadow-xl shadow-primary/20 text-white flex-shrink-0 absolute left-4 md:static">
      {icon}
    </div>
    <div className={`w-full md:w-5/12 glass p-8 rounded-3xl ml-16 md:ml-0 md:-mt-4 relative group hover:shadow-2xl hover:shadow-primary/10 transition-all ${align === 'right' ? 'md:mr-8 md:text-right' : 'md:ml-8'}`}>
      <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold rounded-full mb-4 uppercase tracking-wider">{date}</span>
      <h3 className="text-2xl font-black mb-2 leading-tight">{title}</h3>
      <h4 className="text-lg font-bold opacity-80 mb-4 text-primary">{subtitle}</h4>
      {description && <p className="text-base opacity-70 leading-relaxed font-medium">{description}</p>}
    </div>
  </div>
);

const Education = () => {
  const { data } = usePortfolio();

  return (
    <section id="education" className="py-20 px-6 max-w-5xl mx-auto w-full relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">Education & Training</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </motion.div>

      <div className="relative wrap overflow-hidden p-4">
        {/* Timeline Center Line */}
        <div className="absolute border-opacity-20 border-[var(--text-color)] h-full border-l-2 border-dashed left-[39px] md:left-1/2 -translate-x-1/2 rounded-full z-0" />
        
        {data?.education?.map((edu, idx) => (
          <motion.div key={edu.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: 0.1 }}>
            <TimelineItem 
              title={edu.degree} 
              subtitle={edu.institution} 
              date={edu.timeline} 
              icon={<GraduationCap size={24}/>} 
              align={idx % 2 === 0 ? 'left' : 'right'} 
            />
          </motion.div>
        ))}

        {data?.training?.map((train, idx) => (
          <motion.div key={train.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: 0.1 }}>
            <TimelineItem 
              title={train.title} 
              subtitle={train.organization} 
              date="Training" 
              description={train.details}
              icon={<Award size={24}/>} 
              align={(data.education?.length + idx) % 2 === 0 ? 'left' : 'right'} 
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;

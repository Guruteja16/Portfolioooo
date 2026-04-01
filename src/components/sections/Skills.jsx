import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';

const SkillCategory = ({ title, skills }) => (
  <div className="flex flex-col gap-5">
    <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{title}</h3>
    <div className="grid gap-3">
      {skills?.map((skill, index) => (
        <motion.div 
          key={skill.id || index}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: index * 0.1 }}
          className="glass p-5 rounded-2xl relative overflow-hidden group hover:shadow-lg transition-all"
        >
          <div className="flex justify-between font-bold relative z-10 text-sm tracking-wide">
            <span>{skill.name}</span>
            <span className="text-primary">{skill.level}%</span>
          </div>
          <div className="h-2 w-full bg-black/5 dark:bg-white/5 rounded-full mt-4 overflow-hidden relative z-10">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: `${skill.level}%` }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </motion.div>
          </div>
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
        </motion.div>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const { data } = usePortfolio();
  const { technical, tools, soft } = data?.skills || {};

  return (
    <section id="skills" className="py-20 px-6 max-w-6xl mx-auto w-full relative">
      {/* Decorative Blob */}
      <div className="absolute -top-10 -right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4">Core Skills</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        <SkillCategory title="Technical Skills" skills={technical} />
        <SkillCategory title="Tools & Technologies" skills={tools} />
        <SkillCategory title="Soft Skills" skills={soft} />
      </div>
    </section>
  );
};

export default Skills;

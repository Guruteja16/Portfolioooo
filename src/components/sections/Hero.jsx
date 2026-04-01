import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  const { data } = usePortfolio();
  const heroData = data?.landing;

  return (
    <section id="about" className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center relative px-6 py-20">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-5 py-2 rounded-full glass border-primary/20 text-primary w-max font-semibold text-sm shadow-xl shadow-primary/10"
          >
            👋 Welcome to my portfolio
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight">
            Hi, I'm <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              {heroData?.name}
            </span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium opacity-80 uppercase tracking-widest text-primary">
            {heroData?.tagline}
          </h2>
          <p className="text-lg opacity-70 leading-relaxed max-w-lg">
            {heroData?.about}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-primary/30 flex items-center gap-2">
              View Projects <ArrowRight size={18}/>
            </a>
            <a href="/Resume.pdf" download="Udayagiri_GuruTeja_Resume.pdf" className="px-8 py-4 glass border border-secondary/30 text-secondary rounded-full font-bold hover:bg-secondary hover:text-white hover:scale-105 transition-all flex items-center gap-2 shadow-lg">
              <Download size={18} /> Download Resume
            </a>

            <a href="#contact" className="px-8 py-4 glass rounded-full font-bold hover:scale-105 hover:bg-white/10 transition-all flex items-center gap-2">
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
          className="relative flex justify-center"
        >
          {/* Animated Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-full blur-[100px] opacity-30 mix-blend-screen animate-pulse" />
          
          <div className="relative z-10 p-2 rounded-full bg-gradient-to-tr from-primary to-secondary shadow-2xl">
            <img 
              src={heroData?.avatar || "/profile.jpg"} 
              onError={(e) => { e.target.onerror = null; e.target.src = "https://api.dicebear.com/7.x/notionists/svg?seed=Udayagiri&backgroundColor=transparent" }}
              alt="Profile" 
              className="w-64 h-64 md:w-[400px] md:h-[400px] object-cover rounded-full p-2 bg-gradient-to-br from-primary via-secondary to-primary"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

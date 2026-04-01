import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { Layers, Image, Code2, Briefcase, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon, link }) => (
  <Link to={link} className="glass p-8 rounded-3xl flex items-center justify-between group hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 transition-all cursor-pointer border border-[var(--glass-border)] relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="flex flex-col gap-2 relative z-10">
      <span className="opacity-70 font-bold uppercase tracking-wider text-sm">{title}</span>
      <span className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">{value}</span>
    </div>
    <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all shadow-inner relative z-10">
      {icon}
    </div>
  </Link>
);

const Dashboard = () => {
  const { data } = usePortfolio();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-10 w-full">
      <div>
        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary mb-2">Welcome back, Admin!</h1>
        <p className="opacity-70 font-medium text-lg">Manage your portfolio content from here. Changes are instantly live.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <StatCard title="Hero Section" value="Live" icon={<Image size={28}/>} link="/admin/hero" />
        <StatCard title="Total Skills" value={(data?.skills?.technical?.length || 0) + (data?.skills?.tools?.length || 0) + (data?.skills?.soft?.length || 0)} icon={<Code2 size={28}/>} link="/admin/skills" />
        <StatCard title="Projects" value={data?.projects?.length || 0} icon={<Briefcase size={28}/>} link="/admin/projects" />
        <StatCard title="Certs" value={data?.certifications?.length || 0} icon={<Award size={28}/>} link="/admin/certifications" />
      </div>

      <div className="glass p-10 rounded-[2rem] border border-[var(--glass-border)] relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
        <h2 className="text-2xl font-black mb-6 flex items-center gap-3 relative z-10"><Layers className="text-primary" /> System Status</h2>
        
        <div className="flex flex-col gap-0 relative z-10">
          <div className="flex justify-between items-center py-4 border-b border-[var(--glass-border)]">
            <span className="font-bold opacity-80">Local Storage Synchronization</span>
            <span className="px-4 py-1.5 bg-green-500/10 text-green-500 border border-green-500/20 rounded-full text-sm font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Active
            </span>
          </div>
          <div className="flex justify-between items-center py-4 border-b border-[var(--glass-border)]">
            <span className="font-bold opacity-80">Theme Configuration</span>
            <span className="px-4 py-1.5 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded-full text-sm font-bold">Auto</span>
          </div>
          <div className="flex justify-between items-center py-4">
            <span className="font-bold opacity-80">Live Changes State</span>
            <span className="px-4 py-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-colors cursor-pointer">Preview Site ↗</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;

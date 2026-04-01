import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, CheckCircle } from 'lucide-react';

const HeroEditor = () => {
  const { data, updateData } = usePortfolio();
  const [formData, setFormData] = useState({ name: '', tagline: '', about: '', avatar: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.landing) {
      setFormData(data.landing);
    }
  }, [data]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateData('landing', formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Hero Section Editor</h1>
        <p className="opacity-70 font-medium mt-2">Update your main introduction. Changes reflect instantly on the live site.</p>
      </div>

      <form onSubmit={handleSave} className="glass p-8 rounded-[2rem] flex flex-col gap-6 relative border border-[var(--glass-border)] shadow-xl overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="flex flex-col md:flex-row gap-6 relative z-10">
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Full Name</label>
            <input name="name" value={formData.name} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Avatar Image URL</label>
            <input name="avatar" value={formData.avatar} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" />
          </div>
        </div>

        <div className="flex flex-col gap-2 relative z-10">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Tagline</label>
          <input name="tagline" value={formData.tagline} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" />
        </div>

        <div className="flex flex-col gap-2 relative z-10">
          <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">About Me Summary</label>
          <textarea name="about" value={formData.about} onChange={handleChange} required rows="5" className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium resize-none backdrop-blur-md" />
        </div>

        <div className="flex justify-end gap-4 mt-6 border-t border-[var(--glass-border)] pt-8 relative z-10">
          <button type="button" onClick={() => setFormData(data?.landing || {})} className="px-6 py-3 font-bold opacity-70 hover:opacity-100 transition-opacity">Revert Changes</button>
          <button type="submit" className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
            {saved ? <><CheckCircle size={20}/> Saved!</> : <><Save size={20}/> Save Changes</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default HeroEditor;

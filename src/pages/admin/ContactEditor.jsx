import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, CheckCircle } from 'lucide-react';

const ContactEditor = () => {
  const { data, updateData } = usePortfolio();
  const [contact, setContact] = useState({ email: '', mobile: '', linkedin: '', github: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.contact) setContact(data.contact);
  }, [data]);

  const handleChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateData('contact', contact);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Contact Information</h1>
        <p className="opacity-70 font-medium mt-2">Update where people can reach you and find your work.</p>
      </div>

      <form onSubmit={handleSave} className="glass p-8 md:p-12 rounded-[2.5rem] flex flex-col gap-8 relative border border-[var(--glass-border)] shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 relative z-10">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Email Address</label>
            <input name="email" value={contact.email} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" placeholder="you@example.com" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Mobile Number</label>
            <input name="mobile" value={contact.mobile} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" placeholder="+1 234 567 890" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">LinkedIn URL (without https://)</label>
            <input name="linkedin" value={contact.linkedin} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" placeholder="linkedin.com/in/username" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">GitHub URL (without https://)</label>
            <input name="github" value={contact.github} onChange={handleChange} required className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md" placeholder="github.com/username" />
          </div>
        </div>

        <div className="flex justify-end mt-4 pt-8 border-t border-[var(--glass-border)] relative z-10">
          <button type="submit" className="px-10 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
            {saved ? <><CheckCircle size={24}/> Saved Successfully!</> : <><Save size={24}/> Save Information</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactEditor;

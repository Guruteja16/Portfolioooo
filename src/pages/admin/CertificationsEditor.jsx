import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, Plus, Trash2, CheckCircle } from 'lucide-react';

const CertificationsEditor = () => {
  const { data, updateData } = usePortfolio();
  const [certs, setCerts] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.certifications) setCerts(data.certifications);
  }, [data]);

  const addCert = () => {
    setCerts([{
      id: Date.now(),
      name: 'New Certification',
      issuer: 'Organization Name',
      date: '2025',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
      link: '#'
    }, ...certs]);
  };

  const updateCert = (id, field, value) => {
    setCerts(certs.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const removeCert = (id) => {
    setCerts(certs.filter(c => c.id !== id));
  };

  const handleSave = () => {
    updateData('certifications', certs);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Certifications Editor</h1>
          <p className="opacity-70 font-medium mt-2">Manage your academic and professional certificates.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={addCert} className="px-5 py-3 glass text-primary rounded-xl font-bold flex items-center gap-2 hover:bg-primary hover:text-white transition-all border border-primary/20">
            <Plus size={20}/> Add Cert
          </button>
          <button onClick={handleSave} className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
            {saved ? <><CheckCircle size={20}/> Saved!</> : <><Save size={20}/> Save All</>}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certs.map(cert => (
          <div key={cert.id} className="glass p-6 rounded-3xl flex flex-col gap-4 relative border border-[var(--glass-border)] shadow-xl">
            <button onClick={() => removeCert(cert.id)} className="absolute top-4 right-4 p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all z-20">
              <Trash2 size={16}/>
            </button>
            <div className="w-full h-32 rounded-xl overflow-hidden relative shadow-inner bg-[var(--bg-color)]">
                <img src={cert.image} alt="preview" className="w-full h-full object-cover opacity-50" />
                <div className="absolute inset-0 p-3 flex items-center justify-center">
                    <input value={cert.image} onChange={(e) => updateCert(cert.id, 'image', e.target.value)} className="w-full bg-black/60 text-white rounded-lg px-3 py-2 text-xs outline-none border border-white/20 backdrop-blur-md" placeholder="Image URL"/>
                </div>
            </div>
            
            <input value={cert.name} onChange={(e) => updateCert(cert.id, 'name', e.target.value)} className="text-xl font-black bg-transparent border-b-2 border-transparent focus:border-primary outline-none mt-2 transition-colors w-[90%]" placeholder="Cert Name"/>
            
            <div className="flex gap-3">
              <div className="flex-1 flex flex-col gap-1">
                 <label className="text-[10px] opacity-70 font-bold uppercase tracking-widest pl-1">Issuer</label>
                 <input value={cert.issuer} onChange={(e) => updateCert(cert.id, 'issuer', e.target.value)} className="w-full bg-[var(--bg-color)]/50 border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium" placeholder="Issuer"/>
              </div>
              <div className="w-24 flex flex-col gap-1">
                 <label className="text-[10px] opacity-70 font-bold uppercase tracking-widest pl-1">Date</label>
                 <input value={cert.date} onChange={(e) => updateCert(cert.id, 'date', e.target.value)} className="w-full bg-[var(--bg-color)]/50 border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium" placeholder="Date"/>
              </div>
            </div>
            
            <div className="flex flex-col gap-1 mt-auto">
               <label className="text-[10px] opacity-70 font-bold uppercase tracking-widest pl-1">Verification Link</label>
               <input value={cert.link} onChange={(e) => updateCert(cert.id, 'link', e.target.value)} className="w-full bg-[var(--bg-color)]/50 border border-[var(--glass-border)] rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium" placeholder="https://..."/>
            </div>
          </div>
        ))}
        {certs.length === 0 && <div className="text-center py-10 opacity-50 font-medium glass rounded-[2rem] md:col-span-2 lg:col-span-3">No certifications found. Add one!</div>}
      </div>
    </div>
  );
};
export default CertificationsEditor;

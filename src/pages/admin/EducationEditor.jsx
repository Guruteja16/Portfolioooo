import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, Plus, Trash2, CheckCircle } from 'lucide-react';

const EducationListEditor = ({ title, items, onChange, type }) => {
  const addItem = () => {
    const defaultItem = type === 'education' 
      ? { id: Date.now(), degree: 'New Degree', institution: 'University', timeline: '2020-2024' }
      : { id: Date.now(), title: 'New Training', organization: 'Organization', details: 'Description...' };
    onChange([...items, defaultItem]);
  };

  const updateItem = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    onChange(newItems);
  };

  const removeItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    onChange(newItems);
  };

  return (
    <div className="glass p-6 md:p-8 rounded-[2rem] flex flex-col gap-6 border border-[var(--glass-border)] shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="flex justify-between items-center mb-2 relative z-10">
        <h2 className="text-2xl font-black">{title}</h2>
        <button type="button" onClick={addItem} className="px-5 py-2.5 bg-primary/10 text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-sm shadow-sm">
          <Plus size={18}/> Add
        </button>
      </div>

      <div className="flex flex-col gap-4 relative z-10 h-[500px] overflow-y-auto pr-2 scrollbar-hide">
        {items.map((item, index) => (
          <div key={item.id} className="flex flex-col gap-3 bg-[var(--bg-color)]/60 p-5 rounded-2xl border border-[var(--glass-border)] shadow-sm">
            <div className="flex justify-between items-start gap-4">
              <input 
                value={type === 'education' ? item.degree : item.title} 
                onChange={(e) => updateItem(index, type === 'education' ? 'degree' : 'title', e.target.value)} 
                className="flex-1 text-xl font-bold bg-transparent border-b-2 border-transparent focus:border-primary px-2 py-1 outline-none transition-colors"
                placeholder={type === 'education' ? "Degree / Certificate" : "Training Title"}
              />
              <button type="button" onClick={() => removeItem(index)} className="p-2.5 text-red-500 bg-red-500/10 hover:bg-red-500 hover:text-white rounded-xl transition-all">
                <Trash2 size={18}/>
              </button>
            </div>
            
            <div className="flex flex-col md:flex-row gap-3">
              <input 
                value={type === 'education' ? item.institution : item.organization} 
                onChange={(e) => updateItem(index, type === 'education' ? 'institution' : 'organization', e.target.value)} 
                className="flex-1 bg-[var(--bg-color)]/80 rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium border border-[var(--glass-border)]"
                placeholder="Institution / Organization"
              />
              {type === 'education' && (
                <input 
                  value={item.timeline} 
                  onChange={(e) => updateItem(index, 'timeline', e.target.value)} 
                  className="w-full md:w-32 bg-[var(--bg-color)]/80 rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium border border-[var(--glass-border)] text-center"
                  placeholder="2020 - 2024"
                />
              )}
            </div>
            {type === 'training' && (
              <textarea 
                value={item.details} 
                onChange={(e) => updateItem(index, 'details', e.target.value)} 
                rows="2"
                className="w-full bg-[var(--bg-color)]/80 rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary font-medium resize-none border border-[var(--glass-border)]"
                placeholder="Training details or description..."
              />
            )}
          </div>
        ))}
        {items.length === 0 && <p className="opacity-50 font-medium text-center py-10 glass rounded-xl border border-[var(--glass-border)]">No entries added.</p>}
      </div>
    </div>
  );
};

const EducationEditor = () => {
  const { data, updateData } = usePortfolio();
  const [eduData, setEduData] = useState({ education: [], training: [] });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) {
      setEduData({
        education: data.education || [],
        training: data.training || []
      });
    }
  }, [data]);

  const handleSave = () => {
    updateData('education', eduData.education);
    updateData('training', eduData.training);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl flex flex-col gap-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Education & Training Editor</h1>
          <p className="opacity-70 font-medium mt-2">Manage your timeline of academic and professional learning.</p>
        </div>
        <button onClick={handleSave} className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-2">
          {saved ? <><CheckCircle size={20}/> Saved!</> : <><Save size={20}/> Save All Timeline Data</>}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <EducationListEditor title="Education" items={eduData.education} onChange={(newItems) => setEduData({...eduData, education: newItems})} type="education" />
        <EducationListEditor title="Training" items={eduData.training} onChange={(newItems) => setEduData({...eduData, training: newItems})} type="training" />
      </div>
    </div>
  );
};

export default EducationEditor;

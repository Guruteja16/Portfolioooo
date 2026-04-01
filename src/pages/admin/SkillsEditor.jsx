import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, Plus, Trash2, CheckCircle } from 'lucide-react';

const SkillListEditor = ({ title, skills, onChange }) => {
  const addSkill = () => {
    onChange([...skills, { id: Date.now(), name: 'New Skill', level: 50 }]);
  };

  const updateSkill = (index, field, value) => {
    const newSkills = [...skills];
    newSkills[index][field] = field === 'level' ? parseInt(value) || 0 : value;
    onChange(newSkills);
  };

  const removeSkill = (index) => {
    const newSkills = [...skills];
    newSkills.splice(index, 1);
    onChange(newSkills);
  };

  return (
    <div className="glass p-6 rounded-3xl flex flex-col gap-5 border border-[var(--glass-border)] shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex justify-between items-center mb-2 relative z-10">
        <h2 className="text-xl font-bold">{title}</h2>
        <button type="button" onClick={addSkill} className="px-4 py-2 bg-primary/10 text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all flex items-center gap-2 text-sm shadow-sm opacity-90 hover:opacity-100">
          <Plus size={16}/> Add
        </button>
      </div>
      
      {skills.length === 0 ? <p className="opacity-50 text-sm font-medium">No skills added yet.</p> : null}

      <div className="flex flex-col gap-3 relative z-10 h-[400px] overflow-y-auto pr-2 scrollbar-hide">
        {skills.map((skill, index) => (
          <div key={skill.id} className="flex gap-4 items-center bg-[var(--bg-color)]/50 p-3 rounded-xl border border-[var(--glass-border)] shadow-sm">
            <input 
              value={skill.name} 
              onChange={(e) => updateSkill(index, 'name', e.target.value)} 
              className="flex-1 bg-transparent border-b-2 border-transparent focus:border-primary px-2 py-1 outline-none font-medium transition-colors"
              placeholder="Skill Name"
            />
            <div className="flex items-center gap-2 w-28">
              <input 
                type="number" 
                value={skill.level} 
                onChange={(e) => updateSkill(index, 'level', e.target.value)} 
                min="0" max="100"
                className="w-16 bg-[var(--bg-color)]/80 rounded-lg px-2 py-1 outline-none text-center font-bold"
              />
              <span className="text-sm opacity-50 font-bold">%</span>
            </div>
            <button type="button" onClick={() => removeSkill(index)} className="p-2.5 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-colors">
              <Trash2 size={18}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const SkillsEditor = () => {
  const { data, updateData } = usePortfolio();
  const [skillsData, setSkillsData] = useState({ technical: [], tools: [], soft: [] });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.skills) {
      setSkillsData(data.skills);
    }
  }, [data]);

  const handleSave = () => {
    updateData('skills', skillsData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl flex flex-col gap-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Skills Editor</h1>
          <p className="opacity-70 font-medium mt-2">Manage your core proficiencies. You can assign percentages out of 100.</p>
        </div>
        <button onClick={handleSave} className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center justify-center gap-2">
          {saved ? <><CheckCircle size={20}/> Saved Successfully!</> : <><Save size={20}/> Save All Changes</>}
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <SkillListEditor title="Technical Skills" skills={skillsData.technical} onChange={(newSkills) => setSkillsData({...skillsData, technical: newSkills})} />
        <SkillListEditor title="Tools & Tech" skills={skillsData.tools} onChange={(newSkills) => setSkillsData({...skillsData, tools: newSkills})} />
        <SkillListEditor title="Soft Skills" skills={skillsData.soft} onChange={(newSkills) => setSkillsData({...skillsData, soft: newSkills})} />
      </div>
    </div>
  );
};

export default SkillsEditor;

import { useState, useEffect } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Save, Plus, Trash2, CheckCircle } from 'lucide-react';

const ProjectsEditor = () => {
  const { data, updateData } = usePortfolio();
  const [projects, setProjects] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data?.projects) setProjects(data.projects);
  }, [data]);

  const addProject = () => {
    setProjects([{
      id: Date.now(),
      title: 'New Project',
      description: 'Project description here...',
      techStack: ['React'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      liveLink: '#',
      githubLink: '#'
    }, ...projects]);
  };

  const updateProject = (id, field, value) => {
    setProjects(projects.map(p => {
      if (p.id === id) {
        if (field === 'techStack') {
          return { ...p, techStack: value.split(',').map(s => s.trim()) };
        }
        return { ...p, [field]: value };
      }
      return p;
    }));
  };

  const removeProject = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleSave = () => {
    updateData('projects', projects);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl flex flex-col gap-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Projects Editor</h1>
          <p className="opacity-70 font-medium mt-2">Manage your showcased projects.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={addProject} className="px-6 py-3 glass text-primary rounded-xl font-bold flex items-center gap-2 hover:bg-primary hover:text-white transition-all border border-primary/20 shadow-sm hover:shadow-primary/20">
            <Plus size={20}/> Add Project
          </button>
          <button onClick={handleSave} className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all flex items-center gap-2">
            {saved ? <><CheckCircle size={20}/> Saved!</> : <><Save size={20}/> Save All</>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {projects.map(project => (
          <div key={project.id} className="glass p-6 md:p-8 rounded-[2rem] border border-[var(--glass-border)] shadow-xl flex flex-col md:flex-row gap-8 relative overflow-hidden group">
            <button onClick={() => removeProject(project.id)} className="absolute top-6 right-6 p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all z-20">
              <Trash2 size={20}/>
            </button>
            
            <div className="w-full md:w-72 h-56 rounded-2xl overflow-hidden flex-shrink-0 bg-[var(--bg-color)] relative border border-[var(--glass-border)] shadow-inner">
              <img src={project.image} alt="Preview" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center p-4">
                 <input 
                  value={project.image} 
                  onChange={(e) => updateProject(project.id, 'image', e.target.value)}
                  className="w-full bg-black/60 text-white border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary backdrop-blur-md"
                  placeholder="Image URL"
                />
              </div>
            </div>

            <div className="flex-1 flex flex-col gap-4">
              <input 
                value={project.title} 
                onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                className="text-2xl font-black bg-transparent border-b-2 border-transparent focus:border-primary outline-none transition-colors w-[85%]"
                placeholder="Project Title"
              />
              <textarea 
                value={project.description} 
                onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                rows="3"
                className="w-full bg-[var(--bg-color)]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-[var(--glass-border)] resize-none font-medium"
                placeholder="Description"
              />
              <div className="flex flex-col gap-1">
                <label className="text-xs opacity-70 font-bold uppercase tracking-widest pl-1">Tech Stack (comma separated)</label>
                <input 
                  value={project.techStack?.join(', ')} 
                  onChange={(e) => updateProject(project.id, 'techStack', e.target.value)}
                  className="w-full bg-[var(--bg-color)]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-[var(--glass-border)] font-medium"
                  placeholder="React, CSS, Vite"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-4 mt-auto">
                <div className="flex-1 flex flex-col gap-1">
                  <label className="text-xs opacity-70 font-bold uppercase tracking-widest pl-1">GitHub Link</label>
                  <input 
                    value={project.githubLink} 
                    onChange={(e) => updateProject(project.id, 'githubLink', e.target.value)}
                    className="w-full bg-[var(--bg-color)]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-[var(--glass-border)] font-medium"
                    placeholder="https://github.com/..."
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <label className="text-xs opacity-70 font-bold uppercase tracking-widest pl-1">Live Demo Link</label>
                  <input 
                    value={project.liveLink} 
                    onChange={(e) => updateProject(project.id, 'liveLink', e.target.value)}
                    className="w-full bg-[var(--bg-color)]/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-[var(--glass-border)] font-medium"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
        {projects.length === 0 && <div className="text-center py-10 opacity-50 font-medium glass rounded-[2rem]">No projects found. Add one!</div>}
      </div>
    </div>
  );
};
export default ProjectsEditor;

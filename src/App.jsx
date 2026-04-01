import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import PortfolioHome from './pages/PortfolioHome';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import HeroEditor from './pages/admin/HeroEditor';
import SkillsEditor from './pages/admin/SkillsEditor';
import ProjectsEditor from './pages/admin/ProjectsEditor';
import CertificationsEditor from './pages/admin/CertificationsEditor';
import EducationEditor from './pages/admin/EducationEditor';
import ContactEditor from './pages/admin/ContactEditor';

const AdminPlaceholder = ({ title }) => <div className="p-8 glass rounded-2xl">Editor for {title} (WIP)</div>;

function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Global Dynamic Background for public site */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[var(--bg-color)] via-blue-500/5 to-purple-500/5 dark:to-purple-500/10 pointer-events-none" />

      <Routes>
        <Route path="/admin/login" element={<Login />} />
        
        <Route path="/*" element={
          <MainLayout>
            <Routes>
              <Route path="/" element={<PortfolioHome />} />
            </Routes>
          </MainLayout>
        } />
        
        <Route path="/admin/*" element={
          <AdminLayout>
            <Routes>
              <Route path="/" element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="hero" element={<HeroEditor />} />
              <Route path="skills" element={<SkillsEditor />} />
              <Route path="projects" element={<ProjectsEditor />} />
              <Route path="certifications" element={<CertificationsEditor />} />
              <Route path="education" element={<EducationEditor />} />
              <Route path="training" element={<EducationEditor />} />
              <Route path="contact" element={<ContactEditor />} />
              <Route path="*" element={<AdminPlaceholder title="Section" />} />
            </Routes>
          </AdminLayout>
        } />
      </Routes>
    </div>
  );
}

export default App;

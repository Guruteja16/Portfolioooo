import { useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import { LayoutDashboard, User, Code2, Briefcase, FileBadge, LogOut, GraduationCap, BriefcaseBusiness, Mail } from 'lucide-react';

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!sessionStorage.getItem('isAdminLoggedIn')) {
      navigate('/admin/login');
    }
  }, [navigate, location.pathname]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    navigate('/admin/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Landing Page', path: '/admin/hero', icon: <User size={18} /> },
    { name: 'Skills', path: '/admin/skills', icon: <Code2 size={18} /> },
    { name: 'Projects', path: '/admin/projects', icon: <Briefcase size={18} /> },
    { name: 'Certifications', path: '/admin/certifications', icon: <FileBadge size={18} /> },
    { name: 'Training', path: '/admin/training', icon: <BriefcaseBusiness size={18} /> },
    { name: 'Education', path: '/admin/education', icon: <GraduationCap size={18} /> },
    { name: 'Contact', path: '/admin/contact', icon: <Mail size={18} /> },
  ];

  return (
    <div className="flex min-h-screen bg-[var(--bg-color)]">
      <aside className="w-64 glass flex flex-col border-r border-[var(--glass-border)] z-10 sticky top-0 h-screen">
        <div className="p-6 border-b border-[var(--glass-border)] flex items-center justify-between">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CMS Admin</h2>
        </div>
        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = location.pathname.includes(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-black/5 dark:hover:bg-white/5 opacity-70 hover:opacity-100'}`}
              >
                {link.icon}
                {link.name}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-[var(--glass-border)]">
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500/20 transition-colors font-medium cursor-pointer"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col ml-0 min-w-0">
        <header className="h-16 glass flex items-center justify-end px-6 gap-6 sticky top-0 z-10">
          <Link to="/" target="_blank" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
            View Live Site ↗
          </Link>
          <ThemeToggle />
        </header>
        <main className="flex-1 p-8 overflow-y-auto w-full max-w-6xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

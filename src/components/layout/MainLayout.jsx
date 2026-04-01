import { Link } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle';
import { usePortfolio } from '../../context/PortfolioContext';

const MainLayout = ({ children }) => {
  const { data } = usePortfolio();

  return (
    <div className="flex flex-col min-h-screen">
      <nav className="sticky top-0 z-50 glass px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          {data?.landing?.name.split(' ')[0] || 'Portfolio'}.
        </Link>
        <div className="flex gap-6 items-center hidden md:flex font-medium text-sm">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <ThemeToggle />
          <Link to="/admin" className="px-5 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-full hover:scale-105 transition-transform shadow-lg hover:shadow-primary/25 cursor-pointer">
            Admin Panel
          </Link>
        </div>
      </nav>
      <main className="flex-1">
        {children}
      </main>
      <footer className="py-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} {data?.landing?.name}. All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;

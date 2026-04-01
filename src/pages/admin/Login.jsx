import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      sessionStorage.setItem('isAdminLoggedIn', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid password. Hint: admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[var(--bg-color)]">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-transparent to-primary/5 pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass p-10 md:p-14 rounded-[2rem] max-w-md w-full relative z-10 border border-[var(--glass-border)] shadow-2xl shadow-primary/10"
      >
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CMS Login</h1>
          <p className="opacity-70 font-medium">Please authenticate to manage your portfolio content.</p>
        </div>
        
        <form onSubmit={handleLogin} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold opacity-80 uppercase tracking-widest pl-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              className="w-full bg-[var(--bg-color)]/50 border-b-2 border-transparent border-b-[var(--glass-border)] focus:border-b-primary rounded-t-xl px-5 py-4 focus:outline-none transition-all font-medium backdrop-blur-md"
              placeholder="Enter admin password"
            />
            {error && <p className="text-red-500 text-sm mt-2 font-bold px-1">{error}</p>}
          </div>
          <button type="submit" className="w-full py-4 mt-2 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-bold text-lg shadow-xl shadow-primary/30 hover:scale-105 transition-transform">
            Enter Dashboard
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;

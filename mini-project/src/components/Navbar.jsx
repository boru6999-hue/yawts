import { Link, useLocation } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

export default function Navbar() {
  const location = useLocation();
  const { getStats } = useTasks();
  const stats = getStats();

  const navLinks = [
    { path: '/', label: 'Tasks' },
    { path: '/add', label: 'Add New' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[var(--color-bg-elevated)] border-b-4 border-[var(--color-text-primary)] sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo/Brand */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group"
          >
            <div className="w-12 h-12 bg-[var(--color-primary)] flex items-center justify-center transform rotate-3 group-hover:rotate-6 transition-transform duration-300">
              <span className="text-2xl"></span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-text-primary)] leading-none">
                Task Manager
              </h1>
              <p className="text-xs text-[var(--color-text-secondary)] font-medium">
                Stay Organized
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  px-5 py-2.5 font-bold text-sm uppercase tracking-wider
                  border-2 border-[var(--color-text-primary)]
                  transition-all duration-200 transform
                  ${isActive(link.path)
                    ? 'bg-[var(--color-text-primary)] text-white translate-y-0 shadow-none'
                    : 'bg-white text-[var(--color-text-primary)] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                  }
                `}
              >
                <span className="mr-2">{link.icon}</span>
                {link.label}
              </Link>
            ))}
            
            {/* Stats Badge */}
            <div className="ml-4 hidden sm:flex items-center gap-3 px-4 py-2 bg-[var(--color-accent)] border-2 border-[var(--color-text-primary)] transform -rotate-1">
              <div className="text-center">
                <div className="text-2xl font-bold leading-none">{stats.completed}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider">Done</div>
              </div>
              <div className="w-px h-8 bg-[var(--color-text-primary)]"></div>
              <div className="text-center">
                <div className="text-2xl font-bold leading-none">{stats.pending}</div>
                <div className="text-[10px] font-bold uppercase tracking-wider">Todo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
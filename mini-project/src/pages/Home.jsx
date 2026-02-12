import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

export default function Home() {
  const { tasks, deleteTask, toggleComplete, getStats } = useTasks();
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  const [searchTerm, setSearchTerm] = useState('');
  const statsRef = useRef(null);

  const stats = getStats();

  // Filter tasks based on status and search
  const filteredTasks = tasks.filter(task => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'active' ? !task.completed :
      task.completed;
    
    const matchesSearch = 
      task.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.category?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  // Sort by creation date (newest first)
  const sortedTasks = [...filteredTasks].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  const getPriorityColor = (priority) => {
    switch(priority?.toLowerCase()) {
      case 'high': return 'var(--color-danger)';
      case 'medium': return 'var(--color-accent)';
      case 'low': return 'var(--color-success)';
      default: return 'var(--color-text-secondary)';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  useEffect(() => {
    if (statsRef.current) {
      statsRef.current.classList.add('animate-scale-in');
    }
  }, [stats]);

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] pb-12">
      {/* Hero Stats Section */}
      <div className="bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-primary)] text-white py-12 px-4 border-b-4 border-[var(--color-text-primary)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" ref={statsRef}>
            {[
              { label: 'Total Tasks', value: stats.total, color: 'bg-white/20' },
              { label: 'Completed', value: stats.completed, color: 'bg-[var(--color-success)]' },
              { label: 'Pending', value: stats.pending,color: 'bg-[var(--color-accent)]' },
              { label: 'Progress', value: `${stats.completionRate}%`,color: 'bg-[var(--color-danger)]' }
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm border-2 border-white/30 p-6 transform hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-3xl">{stat.icon}</span>
                  <div className={`${stat.color} px-2 py-1 text-xs font-bold`}>
                    {stat.value}
                  </div>
                </div>
                <div className="text-sm font-bold uppercase tracking-wider opacity-90">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Search and Filter Bar */}
        <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 mb-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 border-2 border-[var(--color-text-primary)] font-medium focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]"
              />
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              {['all', 'active', 'completed'].map(filterType => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType)}
                  className={`
                    px-6 py-3 font-bold text-sm uppercase tracking-wider
                    border-2 border-[var(--color-text-primary)]
                    transition-all duration-200
                    ${filter === filterType
                      ? 'bg-[var(--color-text-primary)] text-white'
                      : 'bg-white text-[var(--color-text-primary)] hover:bg-[var(--color-bg-base)]'
                    }
                  `}
                >
                  {filterType}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Task List */}
        {sortedTasks.length === 0 ? (
          <div className="text-center py-20 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">No tasks found</h2>
            <p className="text-[var(--color-text-secondary)] mb-8 text-lg">
              {searchTerm ? 'Try a different search term' : 'Start by adding your first task!'}
            </p>
            <Link
              to="/add"
              className="inline-block px-8 py-4 bg-[var(--color-primary)] text-black font-bold text-lg border-2 border-[var(--color-text-primary)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
            >
              Add
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 animate-slide-up">
            {sortedTasks.map((task, index) => (
              <div
                key={task.id}
                className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-start gap-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => toggleComplete(task.id)}
                    className="mt-1 flex-shrink-0"
                  >
                    <div className={`
                      w-8 h-8 border-4 border-[var(--color-text-primary)]
                      flex items-center justify-center
                      transition-all duration-200
                      ${task.completed 
                        ? 'bg-[var(--color-success)]' 
                        : 'bg-white hover:bg-[var(--color-bg-base)]'
                      }
                    `}>
                      {task.completed && <span className="text-white text-xl font-bold">✓</span>}
                    </div>
                  </button>

                  {/* Task Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <Link 
                        to={`/task/${task.id}`}
                        className="group"
                      >
                        <h3 className={`
                          text-xl font-bold group-hover:text-[var(--color-primary)]
                          transition-colors duration-200
                          ${task.completed ? 'line-through opacity-60' : ''}
                        `}>
                          {task.title}
                        </h3>
                      </Link>
                      
                      {/* Priority Badge */}
                      {task.priority && (
                        <span 
                          className="px-3 py-1 text-xs font-bold uppercase tracking-wider border-2 border-[var(--color-text-primary)]"
                          style={{ backgroundColor: getPriorityColor(task.priority) }}
                        >
                          {task.priority}
                        </span>
                      )}
                    </div>

                    {task.description && (
                      <p className={`text-[var(--color-text-secondary)] mb-3 ${task.completed ? 'opacity-60' : ''}`}>
                        {task.description.length > 150 
                          ? task.description.substring(0, 150) + '...' 
                          : task.description}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      {task.category && (
                        <span className="px-3 py-1 bg-[var(--color-accent)]/20 border-2 border-[var(--color-text-primary)] font-bold">
                           {task.category}
                        </span>
                      )}
                      {task.dueDate && (
                        <span className="px-3 py-1 bg-[var(--color-secondary)]/10 border-2 border-[var(--color-text-primary)] font-bold">
                           {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                      <span className="text-[var(--color-text-secondary)] font-medium">
                        {formatDate(task.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      to={`/task/${task.id}`}
                      className="px-4 py-2 bg-[var(--color-secondary)] text-white font-bold border-2 border-[var(--color-text-primary)] hover:bg-[var(--color-secondary)]/80 transition-colors duration-200"
                    >
                      View
                    </Link>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this task?')) {
                          deleteTask(task.id);
                        }
                      }}
                      className="px-4 py-2 bg-[var(--color-danger)] text-white font-bold border-2 border-[var(--color-text-primary)] hover:bg-[var(--color-danger)]/80 transition-colors duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
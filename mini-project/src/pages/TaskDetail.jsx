  import { useState, useEffect, useRef } from 'react';
  import { useParams, useNavigate, Link } from 'react-router-dom';
  import { useTasks } from '../context/TaskContext';

  export default function TaskDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { getTaskById, updateTask, deleteTask, toggleComplete } = useTasks();
    const [task, setTask] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({});
    const editTitleRef = useRef(null);

    useEffect(() => {
      const foundTask = getTaskById(id);
      if (foundTask) {
        setTask(foundTask);
        setEditForm(foundTask);
      } else {
        // Task not found, redirect to home
        navigate('/');
      }
    }, [id, getTaskById, navigate]);

    useEffect(() => {
      if (isEditing && editTitleRef.current) {
        editTitleRef.current.focus();
      }
    }, [isEditing]);

    if (!task) {
      return (
        <div className="min-h-screen bg-[var(--color-bg-base)] flex items-center justify-center">
          <div className="text-center animate-fade-in">
            <div className="text-8xl mb-6">🔍</div>
            <h2 className="text-3xl font-bold mb-4">Task not found</h2>
            <Link
              to="/"
              className="inline-block px-8 py-4 bg-[var(--color-primary)] text-white font-bold border-2 border-[var(--color-text-primary)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
            >
              ← Back to Tasks
            </Link>
          </div>
        </div>
      );
    }

    const handleEdit = () => {
      setIsEditing(true);
    };

    const handleSave = () => {
      if (!editForm.title.trim()) {
        alert('Title cannot be empty');
        return;
      }

      updateTask(id, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        category: editForm.category,
        priority: editForm.priority,
        dueDate: editForm.dueDate
      });

      setTask({ ...task, ...editForm });
      setIsEditing(false);
    };

    const handleCancel = () => {
      setEditForm(task);
      setIsEditing(false);
    };

    const handleDelete = () => {
      if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
        deleteTask(id);
        navigate('/');
      }
    };

    const handleToggleComplete = () => {
      toggleComplete(id);
      setTask({ ...task, completed: !task.completed });
    };

    const getPriorityColor = (priority) => {
      switch(priority?.toLowerCase()) {
        case 'high': return 'var(--color-danger)';
        case 'medium': return 'var(--color-accent)';
        case 'low': return 'var(--color-success)';
        default: return 'var(--color-text-secondary)';
      }
    };

    const categories = [
      'Study',
      'Assignment',
      ' Project',
      'Lab Work',
      'Reading',
      'Homework',
      'Exam Prep',
      'Research',
      'Group Work',
      'Presentation',
      'Creative',
      'Personal'
    ];

    const priorities = [
      { value: 'low', label: 'Low', color: 'var(--color-success)' },
      { value: 'medium', label: 'Medium', color: 'var(--color-accent)' },
      { value: 'high', label: 'High', color: 'var(--color-danger)' }
    ];

    return (
      <div className="min-h-screen bg-[var(--color-bg-base)] py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-6 animate-slide-up">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[var(--color-text-primary)] font-bold border-2 border-[var(--color-text-primary)] hover:bg-[var(--color-bg-base)] transition-all duration-200"
            >
              <span>←</span> Back to Tasks
            </Link>
          </div>

          {/* Task Header */}
          <div className="bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-primary)] text-white p-8 mb-8 border-4 border-[var(--color-text-primary)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-fade-in">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1">
                {isEditing ? (
                  <input
                    ref={editTitleRef}
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                    className="w-full px-4 py-3 text-3xl font-bold bg-white/20 border-2 border-white/40 text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/40"
                    placeholder="Task title..."
                  />
                ) : (
                  <h1 className={`text-4xl font-bold mb-2 ${task.completed ? 'line-through opacity-75' : ''}`}>
                    {task.title}
                  </h1>
                )}
              </div>

              {/* Status Badge */}
              <button
                onClick={handleToggleComplete}
                className={`
                  px-6 py-3 text-lg font-bold border-2 border-white
                  transition-all duration-200 transform hover:scale-105
                  ${task.completed 
                    ? 'bg-[var(--color-success)] text-black' 
                    : 'bg-white/20 text-black hover:bg-white/30'
                  }
                `}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </button>
            </div>

            {/* Metadata */}
            <div className="flex flex-wrap gap-4 text-sm font-bold">
              <div className="flex items-center gap-2">
                <span className="opacity-75">Created:</span>
                <span>{new Date(task.createdAt).toLocaleDateString('en-US', { 
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
              {task.dueDate && (
                <>
                  <span className="opacity-50">•</span>
                  <div className="flex items-center gap-2">
                    <span className="opacity-75">Due:</span>
                    <span>{new Date(task.dueDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Task Details */}
          <div className="space-y-6">
            {/* Description */}
            <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>Description</span>
              </h2>
              {isEditing ? (
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 text-lg font-medium border-4 border-[var(--color-text-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] resize-none"
                  placeholder="Add a description..."
                />
              ) : (
                <p className="text-lg text-[var(--color-text-secondary)] whitespace-pre-wrap">
                  {task.description || 'No description provided'}
                </p>
              )}
            </div>

            {/* Category */}
            {(isEditing || task.category) && (
              <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>Category</span>     
                </h2>
                {isEditing ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {categories.map(category => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setEditForm({ 
                          ...editForm, 
                          category: editForm.category === category ? '' : category 
                        })}
                        className={`
                          px-4 py-3 text-sm font-bold border-2 border-[var(--color-text-primary)]
                          transition-all duration-200
                          ${editForm.category === category
                            ? 'bg-[var(--color-accent)] text-[var(--color-text-primary)] transform scale-105'
                            : 'bg-white hover:bg-[var(--color-bg-base)]'
                          }
                        `}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="inline-block px-6 py-3 text-lg font-bold bg-[var(--color-accent)] border-2 border-[var(--color-text-primary)]">
                    {task.category}
                  </span>
                )}
              </div>
            )}

            {/* Priority */}
            <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span>Priority</span>     
              </h2>
              {isEditing ? (
                <div className="grid grid-cols-3 gap-3">
                  {priorities.map(priority => (
                    <button
                      key={priority.value}
                      type="button"
                      onClick={() => setEditForm({ ...editForm, priority: priority.value })}
                      className={`
                        px-4 py-3 text-center font-bold border-2 border-[var(--color-text-primary)]
                        transition-all duration-200 flex items-center justify-center gap-2
                        ${editForm.priority === priority.value
                          ? 'transform scale-105'
                          : 'bg-white hover:bg-[var(--color-bg-base)]'
                        }
                      `}
                      style={{
                        backgroundColor: editForm.priority === priority.value ? priority.color : undefined
                      }}
                    >
                      {priority.label}
                      {editForm.priority === priority.value && <span className="text-xl">✓</span>}
                    </button>
                  ))}
                </div>
              ) : (
                <span 
                  className="inline-block px-6 py-3 text-lg font-bold uppercase border-2 border-[var(--color-text-primary)]"
                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                >
                  {task.priority}
                </span>
              )}
            </div>

            {/* Due Date */}
            {(isEditing || task.dueDate) && (
              <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>Due Date</span> 
                </h2>
                {isEditing ? (
                  <input
                    type="date"
                    value={editForm.dueDate}
                    onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
                    min={new Date().toISOString().split('T')[0]}
                    className="px-4 py-3 text-lg font-medium border-4 border-[var(--color-text-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]"
                  />
                ) : (
                  <p className="text-lg font-bold">
                    {new Date(task.dueDate).toLocaleDateString('en-US', { 
                      weekday: 'long',
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="flex-1 min-w-[200px] px-8 py-4 text-xl font-bold bg-[var(--color-success)] text-black border-4 border-[var(--color-text-primary)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="px-8 py-4 text-xl font-bold bg-white text-[var(--color-text-primary)] border-4 border-[var(--color-text-primary)] hover:bg-[var(--color-bg-base)] transition-all duration-200"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleEdit}
                  className="flex-1 min-w-[200px] px-8 py-4 text-xl font-bold bg-[var(--color-secondary)] text-black border-4 border-[var(--color-text-primary)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                >
                  Edit Task
                </button>
                <button
                  onClick={handleDelete}
                  className="px-8 py-4 text-xl font-bold bg-[var(--color-danger)] text-black border-4 border-[var(--color-text-primary)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all duration-200"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
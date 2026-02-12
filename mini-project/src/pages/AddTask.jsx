import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';

export default function AddTask() {
  const navigate = useNavigate();
  const { addTask } = useTasks();
  const titleInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'medium',
    dueDate: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Focus title input on mount
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const categories = [
    'Study',
    'Assignment',
    'Project',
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (formData.dueDate) {
      const selectedDate = new Date(formData.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.dueDate = 'Due date cannot be in the past';
      }
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay for better UX
    setTimeout(() => {
      const taskId = addTask({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        priority: formData.priority,
        dueDate: formData.dueDate 
      });

      // Navigate to the newly created task
      navigate(`/task/${taskId}`);
    }, 300);
  };

  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      category: '',
      priority: 'medium',
      dueDate: ''
    });
    setErrors({});
    titleInputRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <h1 className="text-5xl font-bold mb-3 text-[var(--color-text-primary)]">
            Create New Task
          </h1>
          <p className="text-xl text-[var(--color-text-secondary)] font-medium">
            Add a new task to stay organized and productive
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
          {/* Title */}
          <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <label className="block mb-3">
              <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>Task Title</span> <span className="text-[var(--color-danger)]">*</span>
              </span>
            </label>
            <input
              ref={titleInputRef}
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Complete React assignment"
              className={`
                w-full px-4 py-3 text-lg font-medium
                border-4 ${errors.title ? 'border-[var(--color-danger)]' : 'border-[var(--color-text-primary)]'}
                focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]
                transition-all duration-200
              `}
            />
            {errors.title && (
              <p className="mt-2 text-[var(--color-danger)] font-bold text-sm">
                ⚠️ {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <label className="block mb-3">
              <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>Description</span> 
              </span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add more details about your task..."
              rows={5}
              className="w-full px-4 py-3 text-lg font-medium border-4 border-[var(--color-text-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)] resize-none"
            />
          </div>

          {/* Category */}
          <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <label className="block mb-3">
              <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                <span>Category</span> 
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {categories.map(category => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFormData(prev => ({ 
                    ...prev, 
                    category: prev.category === category ? '' : category 
                  }))}
                  className={`
                    px-4 py-3 text-sm font-bold border-2 border-[var(--color-text-primary)]
                    transition-all duration-200
                    ${formData.category === category
                      ? 'bg-[var(--color-accent)] text-[var(--color-text-primary)] transform scale-105'
                      : 'bg-white hover:bg-[var(--color-bg-base)]'
                    }
                  `}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Priority and Due Date */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Priority */}
            <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <label className="block mb-3">
                <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                  <span>Priority</span>
                </span>
              </label>
              <div className="space-y-2">
                {priorities.map(priority => (
                  <button
                    key={priority.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, priority: priority.value }))}
                    className={`
                      w-full px-4 py-3 text-left font-bold border-2 border-[var(--color-text-primary)]
                      transition-all duration-200 flex items-center justify-between
                      ${formData.priority === priority.value
                        ? 'transform scale-105'
                        : 'bg-white hover:bg-[var(--color-bg-base)]'
                      }
                    `}
                    style={{
                      backgroundColor: formData.priority === priority.value ? priority.color : undefined
                    }}
                  >
                    <span>{priority.label}</span>
                    {formData.priority === priority.value && <span className="text-xl">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Due Date */}
            <div className="bg-white border-4 border-[var(--color-text-primary)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <label className="block mb-3">
                <span className="text-lg font-bold text-[var(--color-text-primary)] flex items-center gap-2">
                  <span>Due Date</span> 
                </span>
              </label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className={`
                  w-full px-4 py-3 text-lg font-medium
                  border-4 ${errors.dueDate ? 'border-[var(--color-danger)]' : 'border-[var(--color-text-primary)]'}
                  focus:outline-none focus:ring-4 focus:ring-[var(--color-accent)]
                `}
              />
              {errors.dueDate && (
                <p className="mt-2 text-[var(--color-danger)] font-bold text-sm">
                  ⚠️ {errors.dueDate}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`
                flex-1 px-8 py-4 text-xl font-bold uppercase tracking-wider
                bg-[var(--color-primary)] text-black
                border-4 border-[var(--color-text-primary)]
                shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
                hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                hover:translate-x-[-2px] hover:translate-y-[-2px]
                active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                active:translate-x-[2px] active:translate-y-[2px]
                transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              {isSubmitting ? 'Creating...' : 'Create Task'}
            </button>
            
            <button
              type="button"
              onClick={handleReset}
              className="px-8 py-4 text-xl font-bold uppercase tracking-wider bg-white text-[var(--color-text-primary)] border-4 border-[var(--color-text-primary)] hover:bg-[var(--color-bg-base)] transition-all duration-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
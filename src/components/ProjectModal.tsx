import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  isOpen: boolean;
  editingProject: ProjectItem | null;
  onClose: () => void;
  onSave: (project: ProjectItem) => void;
}

export function ProjectModal({
  isOpen,
  editingProject,
  onClose,
  onSave,
}: ProjectModalProps) {
  const [title, setTitle] = useState('');
  const [emphasis, setEmphasis] = useState('');
  const [description, setDescription] = useState('');
  const [stack, setStack] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setEmphasis(editingProject.emphasis);
      setDescription(editingProject.description);
      setStack(editingProject.stack);
      setRepoUrl(editingProject.repoUrl ?? '');
      setDemoUrl(editingProject.demoUrl ?? '');
      setYear(editingProject.year);
    } else {
      setTitle('');
      setEmphasis('');
      setDescription('');
      setStack('');
      setRepoUrl('');
      setDemoUrl('');
      setYear(String(new Date().getFullYear()));
    }
    setError('');
  }, [isOpen, editingProject]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSafeUrl = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return true;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      setError('Please enter a project title and short description.');
      return;
    }
    if (!isSafeUrl(repoUrl) || !isSafeUrl(demoUrl)) {
      setError('Links must start with https:// or http://');
      return;
    }

    onSave({
      id: editingProject?.id ?? `proj-${Date.now()}`,
      title: title.trim(),
      emphasis: emphasis.trim(),
      description: description.trim(),
      stack: stack.trim() || 'Python · JavaScript',
      repoUrl: repoUrl.trim() || undefined,
      demoUrl: demoUrl.trim() || undefined,
      year: year.trim() || String(new Date().getFullYear()),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-lg border p-7 sm:p-8 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p
              className="font-mono text-[11px] tracking-[0.12em] uppercase mb-2"
              style={{ color: 'var(--accent)' }}
            >
              {editingProject ? 'Edit entry' : 'New project'}
            </p>
            <h3
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-[-0.04em]"
            >
              {editingProject ? 'Update project' : 'Add a project'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              borderColor: 'var(--line)',
              color: 'var(--muted)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                Title (Line 1) *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Smart Attendance"
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
                required
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                Italic Accent (Line 2)
              </label>
              <input
                type="text"
                value={emphasis}
                onChange={(e) => setEmphasis(e.target.value)}
                placeholder="e.g. tracker."
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
              Story & Summary *
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What problem does it solve and what did you learn building it?"
              className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none resize-none"
              style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                Stack (separated by ·)
              </label>
              <input
                type="text"
                value={stack}
                onChange={(e) => setStack(e.target.value)}
                placeholder="Python · FastAPI · MySQL"
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                Year
              </label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="2026"
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none font-mono tabular-nums"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
            <div>
              <label className="block font-mono text-[11px] tracking-[0.08em] uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
                Live Demo URL
              </label>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 text-sm border bg-transparent focus:outline-none"
                style={{ borderColor: 'var(--line)', color: 'var(--ink)' }}
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: 'var(--line)' }}>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] border transition-colors cursor-pointer"
              style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] transition-opacity hover:opacity-90 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {editingProject ? 'Save changes' : 'Add to portfolio'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

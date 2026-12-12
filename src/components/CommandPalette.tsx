import { useEffect, useMemo, useRef, useState } from 'react';
import { Command, Play, Search, Terminal, X } from 'lucide-react';
import type { ProjectItem } from '../types';
import { tactileAudio } from '../utils/sound';

interface CommandPaletteProps {
  open: boolean;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem, tab?: 'overview' | 'play') => void;
  onSwitchView: (mode: 'grid' | 'constellation') => void;
  onToggleAudio: () => void;
}

export function CommandPalette({
  open,
  projects,
  onClose,
  onSelectProject,
  onSwitchView,
  onToggleAudio,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q))
    );
  }, [projects, query]);

  if (!open) return null;

  return (
    <div className="palette-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="palette-box" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <Search size={16} className="palette-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, technologies, or interactive demos..."
            className="palette-input"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="palette-section">
          <div className="palette-heading">
            <Terminal size={12} /> PROJECTS ({filtered.length})
          </div>
          {filtered.length === 0 ? (
            <div className="palette-empty">No matching projects for &ldquo;{query}&rdquo;</div>
          ) : (
            <div className="palette-list">
              {filtered.map((p) => (
                <div key={p.id} className="palette-item">
                  <button
                    type="button"
                    className="palette-item-main"
                    onClick={() => {
                      tactileAudio.click(720);
                      onSelectProject(p, 'overview');
                      onClose();
                    }}
                  >
                    <span className="palette-code" style={{ color: p.accent || '#22d3ee' }}>
                      {p.code}
                    </span>
                    <span className="palette-name">{p.title}</span>
                    <span className="palette-sub">{p.tech.slice(0, 3).join(' · ')}</span>
                  </button>
                  {p.interactive && (
                    <button
                      type="button"
                      className="palette-play"
                      onClick={() => {
                        tactileAudio.launch();
                        onSelectProject(p, 'play');
                        onClose();
                      }}
                    >
                      <Play size={11} fill="currentColor" /> Play
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="palette-quick-actions">
          <button
            type="button"
            onClick={() => {
              onSwitchView('grid');
              onClose();
            }}
          >
            <Command size={12} /> Switch to Module Grid
          </button>
          <button
            type="button"
            onClick={() => {
              onSwitchView('constellation');
              onClose();
            }}
          >
            <Command size={12} /> Switch to Constellation Graph
          </button>
          <button
            type="button"
            onClick={() => {
              onToggleAudio();
              onClose();
            }}
          >
            <Command size={12} /> Toggle Tactile Audio
          </button>
        </div>
      </div>
    </div>
  );
}

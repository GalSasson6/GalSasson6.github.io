import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  GripVertical,
  Link2,
  Network,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { CategoryConfig, PortfolioData, ProjectItem, ProjectMention } from '../types';
import { tactileAudio } from '../utils/sound';

interface LayoutEditorModalProps {
  open: boolean;
  data: PortfolioData;
  hasLocalOverrides: boolean;
  onChange: (nextData: PortfolioData) => void;
  onReset: () => void;
  onClose: () => void;
}

export function getProjectCategories(project: ProjectItem): string[] {
  if (project.categories && project.categories.length > 0) {
    return project.categories;
  }
  return project.category ? [project.category] : [];
}

export function LayoutEditorModal({
  open,
  data,
  hasLocalOverrides,
  onChange,
  onReset,
  onClose,
}: LayoutEditorModalProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const assignableCategories: CategoryConfig[] = data.categories.filter((c) => c.id !== 'all');

  const updateProjects = (nextProjects: ProjectItem[]) => {
    const normalized = nextProjects.map((p, idx) => ({
      ...p,
      order: idx + 1,
      code: `MOD-${String(idx + 1).padStart(2, '0')}`,
    }));
    onChange({ ...data, projects: normalized });
  };

  const moveProject = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= data.projects.length) return;
    tactileAudio.click(700);
    const next = [...data.projects];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    updateProjects(next);
  };

  const handleDrop = (targetIdx: number) => {
    if (dragIdx === null || dragIdx === targetIdx) {
      setDragIdx(null);
      setDragOverIdx(null);
      return;
    }
    tactileAudio.click(720);
    const next = [...data.projects];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    updateProjects(next);
    setDragIdx(null);
    setDragOverIdx(null);
  };

  const toggleCategory = (projectIdx: number, catId: string) => {
    tactileAudio.click(740);
    const next = [...data.projects];
    const p = next[projectIdx];
    const current = new Set(getProjectCategories(p));
    if (current.has(catId)) {
      if (current.size === 1) return; // keep at least one category
      current.delete(catId);
    } else {
      current.add(catId);
    }
    const cats = Array.from(current);
    next[projectIdx] = {
      ...p,
      category: cats[0],
      categories: cats,
    };
    onChange({ ...data, projects: next });
  };

  const toggleFlag = (projectIdx: number, key: 'featured' | 'hidden' | 'showInGraph') => {
    tactileAudio.click(660);
    const next = [...data.projects];
    const p = next[projectIdx];
    if (key === 'showInGraph') {
      next[projectIdx] = { ...p, showInGraph: p.showInGraph === false ? true : false };
    } else {
      next[projectIdx] = { ...p, [key]: !p[key] };
    }
    onChange({ ...data, projects: next });
  };

  const updateMentions = (projectIdx: number, nextMentions: ProjectMention[]) => {
    const next = [...data.projects];
    next[projectIdx] = {
      ...next[projectIdx],
      mentions: nextMentions,
    };
    onChange({ ...data, projects: next });
  };

  const addMention = (projectIdx: number) => {
    tactileAudio.click(760);
    const existing = data.projects[projectIdx].mentions || [];
    updateMentions(projectIdx, [...existing, { label: 'LinkedIn Post', url: 'https://' }]);
  };

  const buildExportJson = () => JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    tactileAudio.launch();
    try {
      await navigator.clipboard.writeText(buildExportJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleDownload = () => {
    tactileAudio.launch();
    const blob = new Blob([buildExportJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projects.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Placement and Mentions Editor">
      <div className="editor-modal" onClick={(e) => e.stopPropagation()}>
        <header className="inspector-header">
          <div className="inspector-id">
            <span className="status-led pulse" />
            <span className="module-code">CONFIG // PLACEMENT &amp; MENTIONS</span>
            {hasLocalOverrides && (
              <span className="badge badge-featured">LOCAL PREVIEW ACTIVE</span>
            )}
          </div>

          <div className="editor-top-actions">
            <button type="button" className="mini-btn" onClick={handleCopy}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied JSON' : 'Copy JSON'}
            </button>
            <button type="button" className="mini-btn mini-btn-accent" onClick={handleDownload}>
              <Download size={13} /> Download projects.json
            </button>
            {hasLocalOverrides && (
              <button
                type="button"
                className="mini-btn"
                onClick={() => {
                  tactileAudio.click(540);
                  onReset();
                }}
                title="Discard local browser edits and reload public/data/projects.json"
              >
                <RotateCcw size={13} /> Reset
              </button>
            )}
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close editor">
              <X size={18} />
            </button>
          </div>
        </header>

        <div className="editor-hint-bar">
          Reorder modules, assign each project to <strong>multiple categories</strong>, toggle{' '}
          <strong>Flagship / Graph / Visibility</strong>, or edit external <strong>Mentions &amp; Links</strong>.
          Changes preview live in your browser — download <code>projects.json</code> into{' '}
          <code>public/data/projects.json</code> to save permanently for GitHub Pages.
        </div>

        <div className="editor-list">
          {data.projects.map((project, idx) => {
            const cats = getProjectCategories(project);
            const isHidden = Boolean(project.hidden);
            const inGraph = project.showInGraph !== false;
            const mentions = project.mentions || [];
            const isExpanded = expandedId === project.id;

            return (
              <div
                key={project.id}
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (dragOverIdx !== idx) setDragOverIdx(idx);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDrop(idx);
                }}
                onDragEnd={() => {
                  setDragIdx(null);
                  setDragOverIdx(null);
                }}
                className={`editor-row ${isHidden ? 'is-hidden-row' : ''} ${dragOverIdx === idx && dragIdx !== idx ? 'is-drag-over' : ''}`}
              >
                <div className="editor-row-main">
                  {/* Drag handle + Reorder arrows */}
                  <div className="editor-order">
                    <span className="drag-grip" title="Drag to reorder">
                      <GripVertical size={14} />
                    </span>
                    <button
                      type="button"
                      className="order-btn"
                      disabled={idx === 0}
                      onClick={() => moveProject(idx, -1)}
                      aria-label={`Move ${project.title} up`}
                    >
                      <ArrowUp size={13} />
                    </button>
                    <span className="editor-code" style={{ color: project.accent || '#22d3ee' }}>
                      {project.code}
                    </span>
                    <button
                      type="button"
                      className="order-btn"
                      disabled={idx === data.projects.length - 1}
                      onClick={() => moveProject(idx, 1)}
                      aria-label={`Move ${project.title} down`}
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>

                  {/* Title & category multi-select */}
                  <div className="editor-meta">
                    <div className="editor-title-line">
                      <strong>{project.title}</strong>
                      {isHidden && <span className="badge badge-muted">HIDDEN</span>}
                    </div>
                    <div className="editor-cat-pills">
                      {assignableCategories.map((cat) => {
                        const active = cats.includes(cat.id);
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            className={`cat-toggle-pill ${active ? 'is-on' : ''}`}
                            onClick={() => toggleCategory(idx, cat.id)}
                            title={`Show ${project.title} in ${cat.label}`}
                          >
                            {cat.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Placement & Mention toggles */}
                  <div className="editor-flags">
                    <button
                      type="button"
                      className={`flag-btn ${project.featured ? 'is-amber' : ''}`}
                      onClick={() => toggleFlag(idx, 'featured')}
                      title="Toggle Flagship badge"
                    >
                      <Sparkles size={13} /> Flagship
                    </button>
                    <button
                      type="button"
                      className={`flag-btn ${inGraph ? 'is-cyan' : ''}`}
                      onClick={() => toggleFlag(idx, 'showInGraph')}
                      title="Include in Constellation Graph"
                    >
                      <Network size={13} /> Graph
                    </button>
                    <button
                      type="button"
                      className={`flag-btn ${!isHidden ? 'is-green' : ''}`}
                      onClick={() => toggleFlag(idx, 'hidden')}
                      title={isHidden ? 'Show on site' : 'Hide from site'}
                    >
                      {isHidden ? <EyeOff size={13} /> : <Eye size={13} />}
                      {isHidden ? 'Hidden' : 'Visible'}
                    </button>
                    <button
                      type="button"
                      className={`flag-btn ${isExpanded || mentions.length > 0 ? 'is-cyan' : ''}`}
                      onClick={() => {
                        tactileAudio.click(680);
                        setExpandedId(isExpanded ? null : project.id);
                      }}
                      title="Edit external links & mentions (LinkedIn, GitHub, Blog, etc.)"
                    >
                      <Link2 size={13} /> Mentions ({mentions.length})
                    </button>
                  </div>
                </div>

                {/* Expandable External Mentions / Links editor */}
                {isExpanded && (
                  <div className="mentions-drawer">
                    <div className="mentions-header">
                      <span>EXTERNAL MENTIONS &amp; LINKS FOR {project.title.toUpperCase()}</span>
                      <button type="button" className="mini-btn" onClick={() => addMention(idx)}>
                        <Plus size={12} /> Add Mention Link
                      </button>
                    </div>

                    {mentions.length === 0 ? (
                      <p className="mentions-empty">
                        No custom mentions yet. Click <strong>Add Mention Link</strong> to attach a LinkedIn post, blog post, demo link, or press mention.
                      </p>
                    ) : (
                      <div className="mentions-rows">
                        {mentions.map((m, mIdx) => (
                          <div key={mIdx} className="mention-input-row">
                            <input
                              type="text"
                              value={m.label}
                              placeholder="Label (e.g. LinkedIn Post)"
                              onChange={(e) => {
                                const copy = [...mentions];
                                copy[mIdx] = { ...copy[mIdx], label: e.target.value };
                                updateMentions(idx, copy);
                              }}
                              className="editor-input editor-input-sm"
                            />
                            <input
                              type="url"
                              value={m.url}
                              placeholder="https://..."
                              onChange={(e) => {
                                const copy = [...mentions];
                                copy[mIdx] = { ...copy[mIdx], url: e.target.value };
                                updateMentions(idx, copy);
                              }}
                              className="editor-input"
                            />
                            <button
                              type="button"
                              className="order-btn"
                              onClick={() => {
                                tactileAudio.click(540);
                                updateMentions(
                                  idx,
                                  mentions.filter((_, i) => i !== mIdx)
                                );
                              }}
                              aria-label="Remove mention"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

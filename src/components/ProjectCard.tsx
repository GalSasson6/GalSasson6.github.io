import { useRef, useState } from 'react';
import { ArrowUpRight, Cpu, Film, Lock, Play, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../types';
import { tactileAudio } from '../utils/sound';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem, initialTab?: 'overview' | 'play') => void;
  onHover: (project: ProjectItem | null) => void;
  onTechClick: (tech: string) => void;
  activeTechFilter: string | null;
}

export function ProjectCard({
  project,
  onSelect,
  onHover,
  onTechClick,
  activeTechFilter,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const accent = project.accent || '#22d3ee';
  const hasInteractive = Boolean(project.interactive?.url);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;
    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    }
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onHover(null);
  };

  const handleMouseEnter = () => {
    onHover(project);
    tactileAudio.hover();
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <article
      ref={cardRef}
      className={`module-card ${project.featured ? 'is-featured' : ''}`}
      style={{ '--accent': accent } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        tactileAudio.click(680);
        onSelect(project, 'overview');
      }}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          tactileAudio.click(680);
          onSelect(project, 'overview');
        }
      }}
    >
      <div className="module-spotlight" aria-hidden="true" />

      {/* Top hardware chassis bar */}
      <div className="module-header">
        <div className="module-id-group">
          <span className="status-led" />
          <span className="module-code">{project.code}</span>
          {project.year && <span className="module-year">{project.year}</span>}
        </div>
        <div className="module-badges">
          {project.previewVideo && (
            <span className="badge badge-video">
              <Film size={10} /> VIDEO
            </span>
          )}
          {hasInteractive && (
            <span className="badge badge-playable">
              <Play size={10} fill="currentColor" /> PLAYABLE
            </span>
          )}
          {project.featured && (
            <span className="badge badge-featured">
              <Sparkles size={10} /> FLAGSHIP
            </span>
          )}
          {project.visibility === 'private' && (
            <span className="badge badge-muted" title="Private Repository">
              <Lock size={10} /> PRIVATE
            </span>
          )}
        </div>
      </div>

      {/* Media viewport */}
      <div className={`module-media ${project.thumbnailFit === 'contain' ? 'is-contain' : ''}`}>
        {project.previewVideo ? (
          <video
            ref={videoRef}
            src={project.previewVideo}
            poster={project.thumbnail}
            muted
            loop
            playsInline
            preload="metadata"
            className="media-foreground media-video"
          />
        ) : project.thumbnail && !imgFailed ? (
          <>
            {project.thumbnailFit === 'contain' && (
              <img
                src={project.thumbnail}
                alt=""
                aria-hidden="true"
                className="media-backdrop-blur"
              />
            )}
            <img
              src={project.thumbnail}
              alt={project.title}
              loading="lazy"
              className="media-foreground"
              onError={() => setImgFailed(true)}
            />
          </>
        ) : (
          <div className="module-fallback">
            <Cpu size={28} />
            <span>{project.code} // BLUEPRINT</span>
          </div>
        )}
        <div className="module-scanline" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className="module-body">
        <h3 className="module-title">{project.title}</h3>
        <p className="module-tagline">{project.tagline}</p>

        <div className="tech-row">
          {project.tech.slice(0, 4).map((t) => (
            <button
              key={t}
              type="button"
              className={`tech-pill ${activeTechFilter === t ? 'is-active' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                tactileAudio.click(760);
                onTechClick(t);
              }}
              title={`Filter by ${t}`}
            >
              {t}
            </button>
          ))}
          {project.tech.length > 4 && (
            <span className="tech-pill tech-more">+{project.tech.length - 4}</span>
          )}
        </div>
      </div>

      {/* Footer actions */}
      <div className="module-footer">
        <span className="inspect-hint">
          VIEW PROJECT <ArrowUpRight size={14} />
        </span>

        {hasInteractive && (
          <button
            type="button"
            className="quick-play-btn"
            onClick={(e) => {
              e.stopPropagation();
              tactileAudio.launch();
              onSelect(project, 'play');
            }}
          >
            <Play size={12} fill="currentColor" /> Play
          </button>
        )}
      </div>
    </article>
  );
}

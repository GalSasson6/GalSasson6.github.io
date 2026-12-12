import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gamepad2,
  Github,
  Image as ImageIcon,
  Lock,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  Video,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../types';
import { tactileAudio } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab: 'overview' | 'play';
  onClose: () => void;
  onTechClick: (tech: string) => void;
}

export function ProjectModal({
  project,
  initialTab,
  onClose,
  onTechClick,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'play'>(initialTab);
  const [slideIdx, setSlideIdx] = useState(0);
  const [iframeKey, setIframeKey] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const startPlay = initialTab === 'play' && Boolean(project.interactive);
    setActiveTab(startPlay ? 'play' : 'overview');
    setSlideIdx(0);
    setIframeKey((k) => k + 1);
    setIsExpanded(startPlay && Boolean(project.interactive?.defaultExpanded));
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isExpanded) {
          setIsExpanded(false);
        } else {
          onClose();
        }
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, isExpanded, onClose]);

  if (!project) return null;

  const accent = project.accent || '#22d3ee';
  const screenshots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : project.thumbnail
        ? [{ src: project.thumbnail, caption: project.tagline, frame: 'browser' as const }]
        : [];

  const currentShot = screenshots[slideIdx] || screenshots[0];
  const hasInteractive = Boolean(project.interactive?.url);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className={`inspector-modal ${isExpanded ? 'is-expanded' : ''}`}
        style={{ '--accent': accent } as React.CSSProperties}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top inspector header */}
        <header className="inspector-header">
          <div className="inspector-id">
            <span className="status-led" />
            <span className="module-code">{project.code}</span>
            <span className="inspector-divider">//</span>
            <h2 className="inspector-title">{project.title}</h2>
            {project.year && <span className="module-year">{project.year}</span>}
            {project.visibility === 'private' && (
              <span className="badge badge-muted">
                <Lock size={10} /> PRIVATE REPO
              </span>
            )}
          </div>

          <div className="inspector-actions-top">
            {hasInteractive && (
              <div className="stage-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  className={`stage-tab ${activeTab === 'overview' ? 'is-active' : ''}`}
                  onClick={() => {
                    tactileAudio.click(640);
                    setActiveTab('overview');
                    setIsExpanded(false);
                  }}
                >
                  <ImageIcon size={14} /> Visuals
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'play'}
                  className={`stage-tab stage-tab-play ${activeTab === 'play' ? 'is-active' : ''}`}
                  onClick={() => {
                    tactileAudio.launch();
                    setActiveTab('play');
                    if (project.interactive?.defaultExpanded) setIsExpanded(true);
                  }}
                >
                  <Play size={13} fill="currentColor" /> Interactive Play
                </button>
              </div>
            )}

            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                tactileAudio.click(540);
                onClose();
              }}
              aria-label="Close inspector"
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Main split body */}
        <div className="inspector-grid">
          {/* Left / Top Stage: Interactive Play OR Framed Screenshot Gallery */}
          <div className="inspector-stage" ref={stageRef}>
            {activeTab === 'play' && project.interactive ? (
              <div className="play-viewport">
                <div className="play-toolbar">
                  <div className="play-status">
                    <Gamepad2 size={14} />
                    <span>INTERACTIVE DEMO</span>
                  </div>
                  <div className="play-toolbar-btns">
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => {
                        tactileAudio.click(720);
                        setIframeKey((k) => k + 1);
                      }}
                      title="Reload interactive demo"
                    >
                      <RotateCcw size={13} /> Reset
                    </button>
                    <button
                      type="button"
                      className="mini-btn"
                      onClick={() => {
                        tactileAudio.click(720);
                        setIsExpanded((v) => !v);
                      }}
                      title={isExpanded ? 'Exit wide mode' : 'Expand stage'}
                    >
                      {isExpanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                      {isExpanded ? 'Compact' : 'Expand'}
                    </button>
                  </div>
                </div>

                <div
                  className="iframe-wrap"
                  style={{
                    aspectRatio: isExpanded ? undefined : project.interactive.aspectRatio || '16/10',
                  }}
                >
                  <iframe
                    key={iframeKey}
                    src={project.interactive.url}
                    title={`${project.title} interactive demo`}
                    className="play-iframe"
                    allow="gamepad; autoplay; fullscreen"
                  />
                </div>

                {project.interactive.controlsHint && (
                  <div className="controls-bar">
                    <span>CONTROLS:</span> {project.interactive.controlsHint}
                  </div>
                )}
              </div>
            ) : (
              <div className="gallery-viewport">
                {currentShot ? (
                  <>
                    <div className={`device-frame frame-${currentShot.frame || 'browser'}`}>
                      {(currentShot.frame === 'browser' || !currentShot.frame) && (
                        <div className="browser-chrome">
                          <span className="dot" />
                          <span className="dot" />
                          <span className="dot" />
                          <span className="chrome-url">
                            {project.title}
                          </span>
                        </div>
                      )}
                      {currentShot.frame === 'hardware' && (
                        <div className="hw-bezel-label">
                          <span>TFT // HARDWARE DISPLAY</span>
                          <span className="hw-pwr">PWR OK</span>
                        </div>
                      )}
                      <div className="shot-wrap">
                        {currentShot.type === 'video' || /\.(mp4|webm)$/i.test(currentShot.src) ? (
                          <video
                            key={currentShot.src}
                            src={currentShot.src}
                            poster={currentShot.poster || project.thumbnail}
                            controls
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="shot-video"
                          />
                        ) : (
                          <img src={currentShot.src} alt={currentShot.caption || project.title} />
                        )}
                      </div>
                    </div>

                    <div className="gallery-footer">
                      <p className="shot-caption">
                        {currentShot.caption || project.tagline}
                      </p>
                      {screenshots.length > 1 && (
                        <div className="gallery-nav">
                          <button
                            type="button"
                            className="mini-btn"
                            onClick={() => {
                              tactileAudio.click(640);
                              setSlideIdx((i) => (i - 1 + screenshots.length) % screenshots.length);
                            }}
                            aria-label="Previous screenshot"
                          >
                            <ChevronLeft size={14} />
                          </button>
                          <span className="slide-counter">
                            {slideIdx + 1} / {screenshots.length}
                          </span>
                          <button
                            type="button"
                            className="mini-btn"
                            onClick={() => {
                              tactileAudio.click(640);
                              setSlideIdx((i) => (i + 1) % screenshots.length);
                            }}
                            aria-label="Next screenshot"
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="gallery-empty">
                    No screenshot configured yet — add entries to <code>screenshots</code> in{' '}
                    <code>projects.json</code>.
                  </div>
                )}

                {hasInteractive && (
                  <button
                    type="button"
                    className="launch-banner"
                    onClick={() => {
                      tactileAudio.launch();
                      setActiveTab('play');
                      if (project.interactive?.defaultExpanded) setIsExpanded(true);
                    }}
                  >
                    <Play size={15} fill="currentColor" />
                    <span>{project.interactive?.launchLabel || 'Launch Interactive Play'}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right Panel: Summary, Highlights, Tech, Links */}
          {!isExpanded && (
            <aside className="inspector-info">
              <div className="info-section">
                <div className="section-eyebrow">OVERVIEW</div>
                <p className="inspector-summary">{project.summary}</p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="info-section">
                  <div className="section-eyebrow">HIGHLIGHTS</div>
                  <ul className="highlights-list">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} className="hl-icon" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="info-section">
                <div className="section-eyebrow">TECH STACK</div>
                <div className="tech-row">
                  {project.tech.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="tech-pill"
                      onClick={() => {
                        tactileAudio.click(740);
                        onTechClick(t);
                        onClose();
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="inspector-links">
                {project.links?.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="action-btn action-secondary"
                  >
                    <Github size={15} /> Source Code
                  </a>
                )}
                {project.links?.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer"
                    className="action-btn action-primary"
                  >
                    <ExternalLink size={15} /> Open Live Site
                  </a>
                )}
                {project.links?.video && (
                  <a
                    href={project.links.video}
                    target="_blank"
                    rel="noreferrer"
                    className="action-btn action-secondary"
                  >
                    <Video size={15} /> Watch Demo
                  </a>
                )}
                {project.mentions?.map((m, idx) => (
                  <a
                    key={`${m.label}-${idx}`}
                    href={m.url}
                    target="_blank"
                    rel="noreferrer"
                    className="action-btn action-secondary"
                  >
                    <ExternalLink size={14} /> {m.label}
                  </a>
                ))}
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

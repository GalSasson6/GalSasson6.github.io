import { AnalyticsSettings, track } from './components/AnalyticsSettings';
import { useEffect, useMemo, useState } from 'react';
import {
  Command,
  Github,
  Grid,
  Linkedin,
  Network,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PortfolioData, ProjectCategory, ProjectItem } from './types';
import { OledHud } from './components/OledHud';
import { ProjectCard } from './components/ProjectCard';
import { ConstellationView } from './components/ConstellationView';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { LayoutEditorModal, getProjectCategories } from './components/LayoutEditorModal';
import { tactileAudio } from './utils/sound';

const OVERRIDE_KEY = 'gal_lab_portfolio_override_v6';

export function App() {
  const [baseData, setBaseData] = useState<PortfolioData | null>(null);
  const [data, setData] = useState<PortfolioData | null>(null);
  const [hasLocalOverrides, setHasLocalOverrides] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');
  const [activeTech, setActiveTech] = useState<string | null>(null);
  const [onlyPlayable, setOnlyPlayable] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'constellation'>('grid');
  const [audioOn, setAudioOn] = useState(false);

  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalInitialTab, setModalInitialTab] = useState<'overview' | 'play'>('overview');
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    fetch('./data/projects.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: PortfolioData) => {
        setBaseData(json);
        try {
          const saved = localStorage.getItem(OVERRIDE_KEY);
          if (saved) {
            const parsed = JSON.parse(saved) as PortfolioData;
            if (parsed && Array.isArray(parsed.projects)) {
              setData(parsed);
              setHasLocalOverrides(true);
              return;
            }
          }
        } catch {
          // Ignore invalid localStorage override
        }
        setData(json);
      })
      .catch((err) => setLoadError(err instanceof Error ? err.message : 'Failed to load data'));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('edit') === '1' || window.location.hash === '#edit') {
      setEditorOpen(true);
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setEditorOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleDataEdit = (nextData: PortfolioData) => {
    setData(nextData);
    setHasLocalOverrides(true);
    try {
      localStorage.setItem(OVERRIDE_KEY, JSON.stringify(nextData));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetOverrides = () => {
    try {
      localStorage.removeItem(OVERRIDE_KEY);
    } catch {
      // Ignore
    }
    setHasLocalOverrides(false);
    if (baseData) setData(baseData);
  };

  const toggleAudio = () => {
    const next = !audioOn;
    tactileAudio.enabled = next;
    setAudioOn(next);
    if (next) tactileAudio.click(820);
  };

  const openProject = (project: ProjectItem, tab: 'overview' | 'play' = 'overview') => {
    track('project_open', { project_name: project.title, project_id: project.id, project_tab: tab });
    setModalInitialTab(tab);
    setSelectedProject(project);
  };

  const projects = useMemo(() => {
    const list = (data?.projects ?? []).filter((p) => !p.hidden);
    return [...list].sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999));
  }, [data]);

  const playableCount = useMemo(
    () => projects.filter((p) => Boolean(p.interactive?.url)).length,
    [projects]
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      if (activeCategory !== 'all' && !getProjectCategories(p).includes(activeCategory)) {
        return false;
      }
      if (activeTech && !p.tech.includes(activeTech)) return false;
      if (onlyPlayable && !p.interactive?.url) return false;
      return true;
    });
  }, [projects, activeCategory, activeTech, onlyPlayable]);

  const graphProjects = useMemo(
    () => filteredProjects.filter((p) => p.showInGraph !== false),
    [filteredProjects]
  );

  const handleTechToggle = (tech: string) => {
    setActiveTech((prev) => (prev === tech ? null : tech));
  };

  if (loadError) {
    return (
      <div className="boot-screen">
        <div className="boot-card">
          <div className="module-code">ERR // DATA_LOAD_FAILED</div>
          <p>Could not load <code>./data/projects.json</code>: {loadError}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="boot-screen">
        <div className="boot-card">
          <div className="module-code">BOOT // INITIALIZING WORKBENCH...</div>
        </div>
      </div>
    );
  }

  const { profile, categories } = data;

  return (
    <div className="workbench-app">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />

      {/* Top Cyber Header / Hardware Deck */}
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand-block">
            <div className="brand-badge">
              <span className="status-led pulse" />
              <span>{profile.handle}</span>
            </div>
            <div className="brand-meta">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-sep">/</span>
              <span className="brand-loc">{profile.location || 'ONLINE'}</span>
            </div>
          </div>

          <OledHud
            activeProject={selectedProject || hoveredProject}
            totalCount={projects.length}
            playableCount={playableCount}
            statusText={profile.statusText}
          />

          <div className="topbar-controls">
            <button
              type="button"
              className="hw-btn"
              onClick={() => {
                tactileAudio.click(700);
                setPaletteOpen(true);
              }}
              title="Open Command Palette (Ctrl+K)"
            >
              <Command size={14} />
              <span className="hide-sm">Search</span>
              <kbd>Ctrl K</kbd>
            </button>

            <button
              type="button"
              className={`hw-btn ${audioOn ? 'is-on' : ''}`}
              onClick={toggleAudio}
              title="Toggle subtle tactile synth click sounds"
              aria-pressed={audioOn}
            >
              {audioOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span className="hide-sm">{audioOn ? 'SFX ON' : 'SFX'}</span>
            </button>

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl} onClick={() => track('linkedin_click')}
                target="_blank"
                rel="noreferrer"
                className="hw-btn"
                title="LinkedIn Profile"
              >
                <Linkedin size={14} />
                <span className="hide-sm">LinkedIn</span>
              </a>
            )}

            <a
              href={profile.githubUrl} onClick={() => track('github_click')}
              target="_blank"
              rel="noreferrer"
              className="hw-btn hw-btn-accent"
            >
              <Github size={14} />
              <span className="hide-sm">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <main className="container main-shell">
        {/* Hero Telemetry Banner */}
        <section className="hero-panel">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              {profile.role}
            </div>
            <h1 className="hero-title">
              Selected <span className="text-glow">Engineering</span> Projects
            </h1>
            <p className="hero-bio">{profile.bio}</p>
          </div>

          <div className="hero-stats">
            <div className="stat-box">
              <span className="stat-num">{String(projects.length).padStart(2, '0')}</span>
              <span className="stat-label">PROJECTS</span>
            </div>
            <div className="stat-box stat-box-cyan">
              <span className="stat-num">{String(playableCount).padStart(2, '0')}</span>
              <span className="stat-label">INTERACTIVE</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">
                {String(new Set(projects.flatMap((p) => p.tech)).size).padStart(2, '0')}
              </span>
              <span className="stat-label">TECHNOLOGIES</span>
            </div>
          </div>
        </section>

        {/* Tactile Switch Deck (Categories + Playable toggle + Grid/Graph view switch) */}
        <section className="switch-deck" aria-label="Module controls">
          <div className="switch-group">
            {categories.map((cat) => {
              const count =
                cat.id === 'all'
                  ? projects.length
                  : projects.filter((p) => getProjectCategories(p).includes(cat.id)).length;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`deck-switch ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    tactileAudio.click(640);
                    setActiveCategory(cat.id);
                  }}
                >
                  <span className="switch-led" />
                  <span className="switch-label">{cat.label}</span>
                  <span className="switch-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="deck-right">
            <button
              type="button"
              className={`deck-switch deck-playable ${onlyPlayable ? 'is-active' : ''}`}
              onClick={() => {
                tactileAudio.click(780);
                setOnlyPlayable((v) => !v);
              }}
              aria-pressed={onlyPlayable}
            >
              <Play size={11} fill="currentColor" />
              <span>Playable Only</span>
            </button>

            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={viewMode === 'grid' ? 'is-active' : ''}
                onClick={() => {
                  tactileAudio.click(680);
                  setViewMode('grid');
                }}
                title="Hardware Module Grid"
              >
                <Grid size={14} /> Grid
              </button>
              <button
                type="button"
                className={viewMode === 'constellation' ? 'is-active' : ''}
                onClick={() => {
                  tactileAudio.click(680);
                  setViewMode('constellation');
                }}
                title="Shared Tech Constellation Graph"
              >
                <Network size={14} /> Graph
              </button>
            </div>
          </div>
        </section>

        {/* Active tech filter pill */}
        {activeTech && (
          <div className="active-filter-bar">
            <SlidersHorizontal size={13} />
            <span>
              Filtering by tech: <strong>{activeTech}</strong> ({filteredProjects.length} shown)
            </span>
            <button
              type="button"
              className="clear-filter-btn"
              onClick={() => {
                tactileAudio.click(540);
                setActiveTech(null);
              }}
            >
              <X size={12} /> Clear
            </button>
          </div>
        )}

        {/* Main Showcase Area */}
        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects match the current filters.</p>
            <button
              type="button"
              className="hw-btn hw-btn-accent"
              onClick={() => {
                setActiveCategory('all');
                setActiveTech(null);
                setOnlyPlayable(false);
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <section className="modules-grid" aria-label="Project modules">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={openProject}
                onHover={setHoveredProject}
                onTechClick={handleTechToggle}
                activeTechFilter={activeTech}
              />
            ))}
          </section>
        ) : (
          <ConstellationView
            projects={graphProjects}
            onSelect={openProject}
            onHover={setHoveredProject}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            {profile.name} · B.Sc. Computer Science Portfolio
          </span>
          <div className="footer-right">
            <span>PRESS CTRL+K TO SEARCH</span>
            <AnalyticsSettings />
            <a href={profile.githubUrl} onClick={() => track('github_click')} target="_blank" rel="noreferrer" className="footer-link">
              GitHub
            </a>
            {profile.linkedinUrl && (
              <a href={profile.linkedinUrl} onClick={() => track('linkedin_click')} target="_blank" rel="noreferrer" className="footer-link">
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        initialTab={modalInitialTab}
        onClose={() => setSelectedProject(null)}
        onTechClick={handleTechToggle}
      />

      <CommandPalette
        open={paletteOpen}
        projects={projects}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={openProject}
        onSwitchView={setViewMode}
        onToggleAudio={toggleAudio}
      />

      <LayoutEditorModal
        open={editorOpen}
        data={data}
        hasLocalOverrides={hasLocalOverrides}
        onChange={handleDataEdit}
        onReset={handleResetOverrides}
        onClose={() => setEditorOpen(false)}
      />
    </div>
  );
}

export default App;

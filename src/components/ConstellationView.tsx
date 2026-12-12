import { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import type { ProjectItem } from '../types';
import { tactileAudio } from '../utils/sound';

interface ConstellationViewProps {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem, initialTab?: 'overview' | 'play') => void;
  onHover: (project: ProjectItem | null) => void;
}

interface PositionedNode {
  project: ProjectItem;
  x: number;
  y: number;
}

interface Edge {
  from: PositionedNode;
  to: PositionedNode;
  shared: string[];
}

export function ConstellationView({ projects, onSelect, onHover }: ConstellationViewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [highlightedTech, setHighlightedTech] = useState<string | null>(null);

  const width = 1040;
  const height = 620;

  const { nodes, edges, sharedTechs } = useMemo(() => {
    const cx = width / 2;
    const cy = height / 2;
    const rx = 405;
    const ry = 235;

    const positioned: PositionedNode[] = projects.map((project, idx) => {
      const count = Math.max(projects.length, 1);
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      const ringScale = count >= 10 && idx % 2 === 1 ? 0.66 : 1;
      return {
        project,
        x: cx + Math.cos(angle) * rx * ringScale,
        y: cy + Math.sin(angle) * ry * ringScale,
      };
    });

    const linkList: Edge[] = [];
    const techFreq = new Map<string, number>();

    projects.forEach((p) => {
      p.tech.forEach((t) => techFreq.set(t, (techFreq.get(t) || 0) + 1));
    });

    for (let i = 0; i < positioned.length; i++) {
      for (let j = i + 1; j < positioned.length; j++) {
        const a = positioned[i];
        const b = positioned[j];
        const shared = a.project.tech.filter((t) => b.project.tech.includes(t));
        if (shared.length > 0) {
          linkList.push({ from: a, to: b, shared });
        }
      }
    }

    const common = Array.from(techFreq.entries())
      .filter(([, count]) => count >= 2)
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);

    return { nodes: positioned, edges: linkList, sharedTechs: common };
  }, [projects]);

  const isNodeHighlighted = (node: PositionedNode) => {
    if (highlightedTech) {
      return node.project.tech.includes(highlightedTech);
    }
    if (!hoveredId) return true;
    if (node.project.id === hoveredId) return true;
    return edges.some(
      (e) =>
        (e.from.project.id === hoveredId && e.to.project.id === node.project.id) ||
        (e.to.project.id === hoveredId && e.from.project.id === node.project.id)
    );
  };

  const isEdgeHighlighted = (edge: Edge) => {
    if (highlightedTech) {
      return edge.shared.includes(highlightedTech);
    }
    if (!hoveredId) return false;
    return edge.from.project.id === hoveredId || edge.to.project.id === hoveredId;
  };

  return (
    <section className="constellation-shell">
      <div className="constellation-toolbar">
        <span className="constellation-label">
          SHARED TECHNOLOGIES — HOVER A PROJECT OR SELECT A TAG TO TRACE CONNECTIONS
        </span>
        <div className="constellation-techs">
          <button
            type="button"
            className={`tech-pill ${highlightedTech === null ? 'is-active' : ''}`}
            onClick={() => {
              tactileAudio.click(600);
              setHighlightedTech(null);
            }}
          >
            All Links
          </button>
          {sharedTechs.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`tech-pill ${highlightedTech === tech ? 'is-active' : ''}`}
              onClick={() => {
                tactileAudio.click(740);
                setHighlightedTech(highlightedTech === tech ? null : tech);
              }}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="constellation-stage">
        <svg viewBox={`0 0 ${width} ${height}`} className="constellation-svg">
          {/* Orbital guide rings */}
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={405}
            ry={235}
            fill="none"
            stroke="rgba(148,163,184,0.12)"
            strokeDasharray="6 8"
          />
          <ellipse
            cx={width / 2}
            cy={height / 2}
            rx={268}
            ry={155}
            fill="none"
            stroke="rgba(34,211,238,0.1)"
          />

          {/* Connecting cables */}
          {edges.map((edge, idx) => {
            const active = isEdgeHighlighted(edge);
            const mx = (edge.from.x + edge.to.x) / 2;
            const my = (edge.from.y + edge.to.y) / 2 - 22;
            return (
              <g key={idx}>
                <path
                  d={`M ${edge.from.x} ${edge.from.y} Q ${mx} ${my} ${edge.to.x} ${edge.to.y}`}
                  fill="none"
                  stroke={active ? '#22d3ee' : 'rgba(148, 163, 184, 0.34)'}
                  strokeWidth={active ? 2.4 : 1.25}
                  strokeOpacity={highlightedTech || hoveredId ? (active ? 0.95 : 0.14) : 0.62}
                  className="constellation-edge"
                />
                {active && (
                  <text
                    x={mx}
                    y={my - 4}
                    textAnchor="middle"
                    className="constellation-edge-label"
                  >
                    {edge.shared.join(' · ')}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Interactive HTML project nodes over SVG */}
        {nodes.map((node) => {
          const lit = isNodeHighlighted(node);
          const accent = node.project.accent || '#22d3ee';
          return (
            <button
              key={node.project.id}
              type="button"
              className={`constellation-node ${lit ? 'is-lit' : 'is-dim'}`}
              style={
                {
                  left: `${(node.x / width) * 100}%`,
                  top: `${(node.y / height) * 100}%`,
                  '--accent': accent,
                } as React.CSSProperties
              }
              onMouseEnter={() => {
                setHoveredId(node.project.id);
                onHover(node.project);
                tactileAudio.hover();
              }}
              onMouseLeave={() => {
                setHoveredId(null);
                onHover(null);
              }}
              onClick={() => {
                tactileAudio.click(700);
                onSelect(node.project, 'overview');
              }}
            >
              <div className="cnode-top">
                <span className="status-led" />
                <span>{node.project.code}</span>
                {node.project.interactive && <Play size={10} fill="currentColor" />}
              </div>
              <div className="cnode-title">{node.project.title}</div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../types';

interface OledHudProps {
  activeProject: ProjectItem | null;
  totalCount: number;
  playableCount: number;
  statusText?: string;
}

export function OledHud({ activeProject, totalCount, playableCount, statusText }: OledHudProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let tick = 0;

    const accent = activeProject?.accent || '#22d3ee';
    const topLine = activeProject
      ? `${activeProject.code} // ${activeProject.category.toUpperCase()}`
      : `GAL SASSON // ${totalCount} PROJECTS`;
    const bottomLine = activeProject
      ? (activeProject.oledText || activeProject.title.toUpperCase()).slice(0, 30)
      : (statusText || `${playableCount} INTERACTIVE DEMOS`).slice(0, 30);

    const draw = () => {
      tick += 0.05;
      const w = canvas.width;
      const h = canvas.height;

      // Deep OLED black
      ctx.fillStyle = '#03060a';
      ctx.fillRect(0, 0, w, h);

      // Mini radar / waveform icon on left
      const cx = 24;
      const cy = h / 2;
      const r = 16;
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.52, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating sweep
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(tick) * r, cy + Math.sin(tick) * r);
      ctx.stroke();

      // Blip dot
      const bx = cx + Math.cos(tick * 0.35 + 1.2) * 9;
      const by = cy + Math.sin(tick * 0.35 + 1.2) * 9;
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(bx - 1.5, by - 1.5, 3, 3);

      // Divider
      ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.fillRect(48, 8, 1, h - 16);

      // Crisp telemetry text
      ctx.fillStyle = accent;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(topLine, 58, 22);

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(bottomLine, 58, 41);

      // Equalizer / signal bars on right
      for (let i = 0; i < 4; i++) {
        const barH = 6 + Math.abs(Math.sin(tick * 1.4 + i * 0.9)) * 22;
        ctx.fillStyle = i === 3 ? '#f59e0b' : accent;
        ctx.globalAlpha = activeProject ? 0.9 : 0.45;
        ctx.fillRect(w - 28 + i * 5, h - 10 - barH, 3, barH);
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [activeProject, totalCount, playableCount, statusText]);

  return (
    <div className="oled-shell" title="Live 128×40 OLED Telemetry Strip (hover projects to update)">
      <div className="oled-screws" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="oled-bezel">
        <canvas ref={canvasRef} width={300} height={56} className="oled-canvas" />
      </div>
    </div>
  );
}

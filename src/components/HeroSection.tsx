import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  Eye,
  Mail,
  RotateCcw,
  Pause,
  Play,
  ZoomIn,
  ZoomOut,
  Move,
  ExternalLink,
} from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import type { NavSectionId } from '../types';
import { ThreeSceneEngine, type ScenePreset, type SceneMaterial } from '../engines/threeScene';
import { audioSynth } from '../engines/audioSynth';

interface HeroSectionProps {
  scrollProgress: number;
  onNavigate: (id: NavSectionId) => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  scrollProgress,
  onNavigate,
  onDownloadResume,
  onPreviewResume,
  onOpenContact,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<ThreeSceneEngine | null>(null);
  const fpsRef = useRef<HTMLSpanElement | null>(null);
  const [sceneSupported] = useState(() => {
    if (typeof document === 'undefined') return true;
    try {
      return Boolean(document.createElement('canvas').getContext('2d'));
    } catch {
      return false;
    }
  });
  const [preset, setPreset] = useState<ScenePreset>('architecture');
  const [material, setMaterial] = useState<SceneMaterial>('copper');
  const [explode, setExplode] = useState(0);
  const [spinSpeed, setSpinSpeed] = useState(1);
  const [autoRotate, setAutoRotate] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!sceneSupported) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const engine = new ThreeSceneEngine(canvas, {
      reducedMotion: prefersReducedMotion,
      onDragFeedback: (delta) => audioSynth.playSceneDragTone(delta),
      onFpsUpdate: (fps) => {
        if (fpsRef.current) {
          fpsRef.current.textContent = `${fps} FPS`;
        }
      },
    });

    if (!engine.isSupported()) {
      engine.destroy();
      return;
    }

    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, [sceneSupported]);

  useEffect(() => {
    engineRef.current?.updateScroll(scrollProgress);
  }, [scrollProgress]);

  const handlePresetChange = (next: ScenePreset) => {
    setPreset(next);
    engineRef.current?.setPreset(next);
    audioSynth.playNavigationTone(next === 'architecture' ? 0 : next === 'algorithms' ? 2 : 4);
  };

  const handleMaterialChange = (next: SceneMaterial) => {
    setMaterial(next);
    engineRef.current?.setMaterial(next);
    audioSynth.playNavigationTone(next === 'copper' ? 1 : next === 'wireframe' ? 3 : next === 'hologram' ? 5 : 7);
  };

  const handleSpinSpeedChange = (next: number) => {
    setSpinSpeed(next);
    engineRef.current?.setSpinSpeed(next);
  };

  const handleToggleAutoRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    engineRef.current?.setAutoRotate(next);
  };

  const handleResetView = () => {
    setExplode(0);
    setSpinSpeed(1);
    setMaterial('copper');
    engineRef.current?.resetView();
  };

  const handleExplodeChange = (value: number) => {
    setExplode(value);
    engineRef.current?.setExplodeFactor(value);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative w-full border-b border-editorial px-4 sm:px-8 lg:px-12 xl:px-16 py-10 md:py-16 xl:py-20 bg-[#141416]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
        {/* Left Column: Engineering Identity & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#1A1A1E] border border-white/10 text-[11px] font-mono-code text-white/80">
            <span className="w-2 h-2 rounded-full bg-[#D97736]" aria-hidden="true" />
            <span>{HERO_DATA.status}</span>
          </div>

          <div className="space-y-3">
            <h1
              id="hero-heading"
              className="font-editorial-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.02]"
            >
              {HERO_DATA.name}
            </h1>
            <p className="text-base sm:text-xl font-semibold text-[#D97736] tracking-tight">
              {HERO_DATA.title}
            </p>
          </div>

          <div className="space-y-3 max-w-2xl text-sm sm:text-base text-white/75 leading-relaxed">
            <p>{HERO_DATA.introduction}</p>
            <p className="text-white/65">{HERO_DATA.subIntroduction}</p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 bg-[#D97736] hover:bg-[#e38648] text-black text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadResume}
              className="px-5 py-3 bg-[#1A1A1E] hover:bg-white hover:text-black text-white border border-white/15 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              onClick={onPreviewResume}
              className="px-4 py-3 bg-transparent hover:bg-white/5 text-white/80 hover:text-white border border-white/10 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Preview Resume"
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>

            <button
              type="button"
              onClick={onOpenContact}
              className="px-5 py-3 bg-transparent hover:bg-[#D97736]/15 text-[#D97736] border border-[#D97736]/40 text-xs sm:text-sm font-bold uppercase tracking-wider rounded-sm transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Verified External Links */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-4 text-xs font-mono-code">
            <a
              href={HERO_DATA.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#D97736] transition-colors"
            >
              <span>GitHub: github.com/Arjunbalaji123</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <a
              href={HERO_DATA.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-[#D97736] transition-colors"
            >
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Engineering Topology Scene */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <div className="bg-[#18181C] border border-white/10 rounded-sm overflow-hidden shadow-2xl">
            {/* Scene Top Bar */}
            <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between gap-2 bg-[#141416]/70">
              <div className="flex items-center gap-2 text-[11px] font-mono-code text-white/70">
                <Move className="w-3.5 h-3.5 text-[#D97736]" />
                <span>Interactive 3D System Graph</span>
              </div>
              <div className="flex items-center gap-1">
                <span
                  ref={fpsRef}
                  className="text-[10px] font-mono-code text-white/45 px-1.5 hidden sm:inline"
                  title="Scene frame rate"
                >
                  {autoRotate ? '60 FPS' : 'Static'}
                </span>
                <button
                  type="button"
                  onClick={() => engineRef.current?.adjustZoom(0.1)}
                  aria-label="Zoom in 3D scene"
                  title="Zoom in"
                  className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.adjustZoom(-0.1)}
                  aria-label="Zoom out 3D scene"
                  title="Zoom out"
                  className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleToggleAutoRotate}
                  aria-label={autoRotate ? 'Pause 3D rotation' : 'Resume 3D rotation'}
                  title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
                  className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer"
                >
                  {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset 3D scene orientation"
                  title="Reset orientation"
                  className="p-1.5 text-white/60 hover:text-white hover:bg-white/5 rounded-sm cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Canvas Container */}
            <div className="relative h-[290px] sm:h-[340px] xl:h-[380px] w-full bg-[#121215]">
              {sceneSupported ? (
                <canvas
                  ref={canvasRef}
                  tabIndex={0}
                  aria-label="Interactive 3D software engineering topology. Drag with mouse or touch, or use arrow keys to rotate."
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      engineRef.current?.nudgeRotation(-0.15, 0);
                    } else if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      engineRef.current?.nudgeRotation(0.15, 0);
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      engineRef.current?.nudgeRotation(0, -0.15);
                    } else if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      engineRef.current?.nudgeRotation(0, 0.15);
                    }
                  }}
                  className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <span className="text-xs font-mono-code text-[#D97736] uppercase">
                    Architecture Overview
                  </span>
                  <p className="text-sm text-white/75 max-w-xs">
                    React · Angular · Node.js · Express.js · PostgreSQL · MySQL · Docker
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono-code text-white/45">
                <span>Drag or use Arrow keys to rotate</span>
                <span>CIT · M.Sc. SS</span>
              </div>
            </div>

            {/* Scene Preset, Material, Spin & Explode Controls */}
            <div className="px-3 py-2.5 border-t border-white/10 bg-[#141416]/70 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45">
                  View Layer:
                </span>
                <div className="flex items-center gap-1.5" role="group" aria-label="3D scene view presets">
                  {(
                    [
                      { id: 'architecture', label: 'Architecture' },
                      { id: 'algorithms', label: 'DSA & OOP' },
                      { id: 'fullstack', label: 'Projects' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePresetChange(item.id)}
                      aria-pressed={preset === item.id}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-sm transition-colors cursor-pointer ${
                        preset === item.id
                          ? 'bg-[#D97736] text-black'
                          : 'bg-[#1A1A1E] text-white/65 hover:text-white border border-white/10'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-white/5">
                <span className="text-[10px] font-mono-code uppercase tracking-wider text-white/45">
                  Theme / Speed:
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'copper', label: 'Copper' },
                      { id: 'wireframe', label: 'Cyan' },
                      { id: 'hologram', label: 'Violet' },
                      { id: 'gold', label: 'Amber' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleMaterialChange(m.id)}
                      aria-pressed={material === m.id}
                      aria-label={`Set 3D theme ${m.label}`}
                      className={`px-2 py-0.5 text-[10px] font-mono-code rounded-sm transition-colors cursor-pointer ${
                        material === m.id
                          ? 'bg-white text-black font-semibold'
                          : 'bg-[#1A1A1E] text-white/60 hover:text-white border border-white/10'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                  <span className="text-white/15 px-0.5" aria-hidden="true">|</span>
                  {[0.5, 1, 2].map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => handleSpinSpeedChange(spd)}
                      aria-pressed={spinSpeed === spd}
                      aria-label={`Set 3D spin speed ${spd}x`}
                      className={`px-1.5 py-0.5 text-[10px] font-mono-code rounded-sm transition-colors cursor-pointer ${
                        spinSpeed === spd
                          ? 'bg-[#D97736]/25 text-[#D97736] border border-[#D97736]/50'
                          : 'bg-[#1A1A1E] text-white/55 hover:text-white border border-white/10'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1.5 border-t border-white/5">
                <label
                  htmlFor="scene-explode-range"
                  className="text-[10px] font-mono-code uppercase tracking-wider text-white/45 shrink-0"
                >
                  Explode Nodes:
                </label>
                <input
                  id="scene-explode-range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={explode}
                  onChange={(e) => handleExplodeChange(Number(e.target.value))}
                  className="w-full max-w-[180px] accent-[#D97736] cursor-pointer"
                />
                <span className="text-[10px] font-mono-code text-[#D97736] w-9 text-right">
                  {Math.round(explode * 100)}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/**
 * Dedicated 3D Holographic Radar Custom Cursor Engine.
 * Renders a compact ~46px animated golden-orange radar onto a fixed
 * pointer-events:none HTML5 Canvas overlay, replaces the native cursor
 * on desktop pointers, and restores native cursor on touch/reduced-motion.
 */

type RadarHoverState = 'default' | 'button' | 'project' | 'nav' | 'dense' | 'scene';

interface ClickRipple {
  startTime: number;
  duration: number;
}

interface AmbientParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  phase: number;
}

const CANVAS_SIZE = 72;
const HALF_SIZE = CANVAS_SIZE / 2;
const OUTER_RADIUS = 23; // 46px compact radar diameter
const ACTIVE_CLASS = 'radar-cursor-active';
const CANVAS_ID = 'radar-cursor-canvas';

const AMBIENT_PARTICLES: AmbientParticle[] = [
  { angle: 0.35, radius: 8.5, speed: 0.42, size: 0.85, phase: 0.2 },
  { angle: 1.25, radius: 13.0, speed: -0.3, size: 0.95, phase: 1.4 },
  { angle: 2.15, radius: 17.0, speed: 0.24, size: 0.85, phase: 2.1 },
  { angle: 3.15, radius: 20.5, speed: -0.22, size: 0.9, phase: 3.3 },
  { angle: 4.15, radius: 11.0, speed: 0.36, size: 0.85, phase: 4.1 },
  { angle: 5.15, radius: 19.0, speed: -0.27, size: 0.95, phase: 5.0 },
];

function classifyTarget(target: EventTarget | null): RadarHoverState {
  if (!(target instanceof Element)) return 'default';

  if (target.closest('canvas[aria-label*="3D"]')) {
    return 'scene';
  }
  if (target.closest('header, nav')) {
    return 'nav';
  }
  if (target.closest('button:not([data-radar-preview]), a, [role="button"]')) {
    return 'button';
  }
  if (target.closest('[data-radar-zone="project"]')) {
    return 'project';
  }
  if (target.closest('p, li, input, textarea, select, label, blockquote, code')) {
    return 'dense';
  }
  return 'default';
}

function isTouchOnlyDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  const coarseOnly =
    window.matchMedia('(hover: none)').matches &&
    window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(any-pointer: fine)').matches;
  return coarseOnly;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface RadarCursorHandle {
  destroy: () => void;
  isActive: () => boolean;
}

export function initRadarCursor(): RadarCursorHandle | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;

  const existing = document.getElementById(CANVAS_ID);
  if (existing) existing.remove();
  document.documentElement.classList.remove(ACTIVE_CLASS);

  if (isTouchOnlyDevice() || prefersReducedMotion()) {
    return null;
  }

  const canvas = document.createElement('canvas');
  canvas.id = CANVAS_ID;
  canvas.className = 'radar-cursor-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const ctx = canvas.getContext('2d');
  if (!ctx || typeof window.requestAnimationFrame !== 'function') {
    return null;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = CANVAS_SIZE * dpr;
  canvas.height = CANVAS_SIZE * dpr;
  canvas.style.width = `${CANVAS_SIZE}px`;
  canvas.style.height = `${CANVAS_SIZE}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  document.body.appendChild(canvas);
  document.documentElement.classList.add(ACTIVE_CLASS);

  let rafId = 0;
  let destroyed = false;
  let visible = false;
  let isTouchActive = false;

  let targetX = Math.round(window.innerWidth * 0.5);
  let targetY = Math.round(window.innerHeight * 0.35);
  let currentX = targetX;
  let currentY = targetY;
  let velX = 0;
  let velY = 0;
  let hoverState: RadarHoverState = 'default';
  let smoothSweepOpacity = 1;
  let smoothRingGain = 1;
  const ripples: ClickRipple[] = [];

  const updatePointer = (x: number, y: number, target: EventTarget | null) => {
    if (isTouchActive) {
      isTouchActive = false;
      document.documentElement.classList.add(ACTIVE_CLASS);
    }
    if (!visible) {
      currentX = x;
      currentY = y;
      visible = true;
    }
    targetX = x;
    targetY = y;
    hoverState = classifyTarget(target);
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      isTouchActive = true;
      visible = false;
      document.documentElement.classList.remove(ACTIVE_CLASS);
      return;
    }
    updatePointer(e.clientX, e.clientY, e.target);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isTouchActive) return;
    updatePointer(e.clientX, e.clientY, e.target);
  };

  const handlePointerDown = (e: PointerEvent) => {
    if (e.pointerType === 'touch') {
      isTouchActive = true;
      visible = false;
      document.documentElement.classList.remove(ACTIVE_CLASS);
      return;
    }
    updatePointer(e.clientX, e.clientY, e.target);
    ripples.push({ startTime: performance.now(), duration: 460 });
    if (ripples.length > 4) ripples.shift();
  };

  const handleTouchStart = () => {
    isTouchActive = true;
    visible = false;
    document.documentElement.classList.remove(ACTIVE_CLASS);
  };

  const handleDocumentLeave = () => {
    visible = false;
  };

  const motionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  const handleMotionChange = () => {
    if (motionQuery?.matches) {
      destroy();
    }
  };

  document.addEventListener('pointermove', handlePointerMove, { passive: true });
  document.addEventListener('mousemove', handleMouseMove, { passive: true });
  document.addEventListener('pointerdown', handlePointerDown, { passive: true });
  document.addEventListener('touchstart', handleTouchStart, { passive: true });
  document.addEventListener('mouseleave', handleDocumentLeave, { passive: true });
  window.addEventListener('blur', handleDocumentLeave, { passive: true });
  motionQuery?.addEventListener?.('change', handleMotionChange);

  const render = (now: number) => {
    if (destroyed) return;
    const t = now * 0.001;

    if (!visible || isTouchActive) {
      canvas.style.opacity = '0';
      rafId = window.requestAnimationFrame(render);
      return;
    }

    const dx = targetX - currentX;
    const dy = targetY - currentY;
    currentX += dx * 0.56;
    currentY += dy * 0.56;
    velX = velX * 0.8 + dx * 0.2;
    velY = velY * 0.8 + dy * 0.2;

    canvas.style.opacity = '1';
    canvas.style.transform = `translate3d(${(currentX - HALF_SIZE).toFixed(2)}px, ${(currentY - HALF_SIZE).toFixed(2)}px, 0)`;

    const targetSweep =
      hoverState === 'dense' ? 0.68 : hoverState === 'scene' ? 0.64 : hoverState === 'project' ? 1.12 : 1.0;
    const targetRingGain =
      hoverState === 'button' ? 1.24 : hoverState === 'project' ? 1.15 : hoverState === 'dense' ? 0.82 : hoverState === 'scene' ? 0.78 : 1.0;

    smoothSweepOpacity += (targetSweep - smoothSweepOpacity) * 0.16;
    smoothRingGain += (targetRingGain - smoothRingGain) * 0.16;

    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    const tiltStrength = 0.09 + Math.sin(t * 1.15) * 0.025 + Math.min(0.06, Math.hypot(velX, velY) * 0.003);
    const tiltAngle = Math.sin(t * 0.7) * 0.2 + Math.max(-0.2, Math.min(0.2, velX * 0.01));
    const ySquash = 1 - tiltStrength;

    const depthShiftX = Math.max(-1.4, Math.min(1.4, velX * 0.04));
    const depthShiftY = Math.max(-1.4, Math.min(1.4, velY * 0.04));

    const projectPulse = hoverState === 'project' ? 1 + Math.sin(t * 5.2) * 0.045 : 1;

    // 1. Golden-orange radial illumination halo
    const outerGlow = ctx.createRadialGradient(HALF_SIZE, HALF_SIZE, 1, HALF_SIZE, HALF_SIZE, OUTER_RADIUS + 5);
    outerGlow.addColorStop(0, `rgba(255, 240, 160, ${(0.48 * smoothRingGain).toFixed(3)})`);
    outerGlow.addColorStop(0.26, `rgba(255, 170, 36, ${(0.3 * smoothRingGain).toFixed(3)})`);
    outerGlow.addColorStop(0.6, `rgba(240, 120, 36, ${(0.15 * smoothRingGain).toFixed(3)})`);
    outerGlow.addColorStop(1, 'rgba(201, 91, 18, 0)');
    ctx.fillStyle = outerGlow;
    ctx.beginPath();
    ctx.arc(HALF_SIZE, HALF_SIZE, OUTER_RADIUS + 5, 0, Math.PI * 2);
    ctx.fill();

    // 2. Five layered concentric 3D radar rings (~46px outer diameter)
    const rings = [
      { r: 23.0 * projectPulse, lw: 0.9, alpha: 0.56, color: '201, 91, 18', rot: t * 0.25, dash: [5, 3], depth: 1.0 },
      { r: 18.5 * projectPulse, lw: 0.95, alpha: 0.68, color: '240, 120, 36', rot: -t * 0.38, dash: [9, 3, 2, 3], depth: 0.78 },
      { r: 14.0 * projectPulse, lw: 1.0, alpha: 0.78, color: '255, 170, 36', rot: t * 0.48, dash: [], depth: 0.54 },
      { r: 9.5 * projectPulse, lw: 1.05, alpha: 0.86, color: '255, 213, 74', rot: -t * 0.6, dash: [6, 2.5], depth: 0.3 },
      { r: 5.5 * projectPulse, lw: 1.15, alpha: 0.94, color: '255, 240, 160', rot: t * 0.72, dash: [], depth: 0.12 },
    ];

    for (const ring of rings) {
      const cx = HALF_SIZE - depthShiftX * ring.depth;
      const cy = HALF_SIZE - depthShiftY * ring.depth;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle + ring.rot);
      ctx.beginPath();
      ctx.setLineDash(ring.dash);
      ctx.ellipse(0, 0, ring.r, ring.r * ySquash, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${ring.color}, ${Math.min(0.98, ring.alpha * smoothRingGain).toFixed(3)})`;
      ctx.lineWidth = ring.lw;
      ctx.stroke();
      ctx.restore();
    }

    // 3. Fine technical ticks around outer perimeter
    ctx.save();
    ctx.translate(HALF_SIZE - depthShiftX * 0.85, HALF_SIZE - depthShiftY * 0.85);
    ctx.rotate(tiltAngle + t * 0.16);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const rInner = (isMajor ? 19.8 : 21.3) * projectPulse;
      const rOuter = 23.0 * projectPulse;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * rInner, Math.sin(a) * rInner * ySquash);
      ctx.lineTo(Math.cos(a) * rOuter, Math.sin(a) * rOuter * ySquash);
      ctx.strokeStyle = isMajor
        ? `rgba(255, 240, 160, ${(0.88 * smoothRingGain).toFixed(3)})`
        : `rgba(255, 170, 36, ${(0.4 * smoothRingGain).toFixed(3)})`;
      ctx.lineWidth = isMajor ? 1.05 : 0.65;
      ctx.stroke();
    }
    ctx.restore();

    // 4. Rotating 360-degree triangular radar scanning beam
    const beamLeadAngle = t * 2.25;
    const beamSpan = Math.PI * 0.42;
    const slices = 20;
    const beamRadius = 22.8 * projectPulse;

    ctx.save();
    ctx.translate(HALF_SIZE, HALF_SIZE);
    ctx.scale(1, ySquash);

    for (let s = 0; s < slices; s++) {
      const frac0 = s / slices;
      const frac1 = (s + 1) / slices;
      const a0 = beamLeadAngle - frac1 * beamSpan;
      const a1 = beamLeadAngle - frac0 * beamSpan;
      const falloff = Math.pow(1 - frac0, 1.9);
      const alpha = falloff * 0.56 * smoothSweepOpacity;

      const sliceGrad = ctx.createRadialGradient(0, 0, 1.5, 0, 0, beamRadius);
      sliceGrad.addColorStop(0, `rgba(255, 240, 160, ${Math.min(0.95, alpha * 1.45).toFixed(3)})`);
      sliceGrad.addColorStop(0.32, `rgba(255, 213, 74, ${alpha.toFixed(3)})`);
      sliceGrad.addColorStop(0.68, `rgba(240, 120, 36, ${(alpha * 0.7).toFixed(3)})`);
      sliceGrad.addColorStop(1, 'rgba(201, 91, 18, 0)');

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, beamRadius, a0, a1 + 0.02);
      ctx.closePath();
      ctx.fillStyle = sliceGrad;
      ctx.fill();
    }

    const leadGrad = ctx.createLinearGradient(
      0,
      0,
      Math.cos(beamLeadAngle) * beamRadius,
      Math.sin(beamLeadAngle) * beamRadius
    );
    leadGrad.addColorStop(0, '#FFF0A0');
    leadGrad.addColorStop(0.45, `rgba(255, 213, 74, ${(0.95 * smoothSweepOpacity).toFixed(3)})`);
    leadGrad.addColorStop(1, `rgba(240, 120, 36, ${(0.28 * smoothSweepOpacity).toFixed(3)})`);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(beamLeadAngle) * beamRadius, Math.sin(beamLeadAngle) * beamRadius);
    ctx.strokeStyle = leadGrad;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();

    // 5. Restrained golden ambient particles
    for (const p of AMBIENT_PARTICLES) {
      const a = p.angle + t * p.speed;
      const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.5 + p.phase));
      const px = HALF_SIZE + Math.cos(a) * p.radius;
      const py = HALF_SIZE + Math.sin(a) * p.radius * ySquash;

      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 213, 74, ${(0.58 * pulse * smoothRingGain).toFixed(3)})`;
      ctx.fill();
    }

    // 6. Click expanding golden-orange energy ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const ripple = ripples[i];
      const progress = (now - ripple.startTime) / ripple.duration;
      if (progress >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const eased = 1 - Math.pow(1 - progress, 2.5);
      const r = 4 + eased * 28;
      const alpha = (1 - progress) * 0.92;

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(HALF_SIZE, HALF_SIZE, r, r * ySquash, tiltAngle, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 213, 74, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.5 - progress * 0.85;
      ctx.stroke();
      ctx.restore();
    }

    // 7. Bright central yellow-white pulsing energy core
    const corePulse = 1 + Math.sin(t * 4.2) * 0.14;
    const coreHalo = ctx.createRadialGradient(HALF_SIZE, HALF_SIZE, 0.5, HALF_SIZE, HALF_SIZE, 7.5 * corePulse);
    coreHalo.addColorStop(0, '#FFF0A0');
    coreHalo.addColorStop(0.28, '#FFD54A');
    coreHalo.addColorStop(0.58, 'rgba(255, 170, 36, 0.72)');
    coreHalo.addColorStop(0.84, 'rgba(240, 120, 36, 0.28)');
    coreHalo.addColorStop(1, 'rgba(201, 91, 18, 0)');

    ctx.beginPath();
    ctx.arc(HALF_SIZE, HALF_SIZE, 7.5 * corePulse, 0, Math.PI * 2);
    ctx.fillStyle = coreHalo;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(HALF_SIZE, HALF_SIZE, 2.0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFF0A0';
    ctx.fill();

    rafId = window.requestAnimationFrame(render);
  };

  rafId = window.requestAnimationFrame(render);

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    window.cancelAnimationFrame(rafId);
    document.removeEventListener('pointermove', handlePointerMove);
    document.removeEventListener('mousemove', handleMouseMove);
    document.removeEventListener('pointerdown', handlePointerDown);
    document.removeEventListener('touchstart', handleTouchStart);
    document.removeEventListener('mouseleave', handleDocumentLeave);
    window.removeEventListener('blur', handleDocumentLeave);
    motionQuery?.removeEventListener?.('change', handleMotionChange);
    document.documentElement.classList.remove(ACTIVE_CLASS);
    canvas.remove();
  };

  return {
    destroy,
    isActive: () => !destroyed && document.documentElement.classList.contains(ACTIVE_CLASS),
  };
}

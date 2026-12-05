/**
 * Interactive 3D Engineering Topology Scene Engine.
 * Renders a depth-sorted 3D wireframe polyhedron, 3D particle depth field,
 * exploded satellite nodes, pointer/touch drag rotation, inertia,
 * keyboard nudge support, and reduced-motion / canvas fallbacks.
 */

export type ScenePreset = 'architecture' | 'algorithms' | 'fullstack';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface NodeLabel {
  vertexIndex: number;
  label: string;
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  size: number;
  copper: boolean;
}

const PRESET_LABELS: Record<ScenePreset, NodeLabel[]> = {
  architecture: [
    { vertexIndex: 0, label: 'React / Angular' },
    { vertexIndex: 2, label: 'REST APIs' },
    { vertexIndex: 5, label: 'Node + Express' },
    { vertexIndex: 7, label: 'PostgreSQL' },
    { vertexIndex: 9, label: 'JWT Auth' },
    { vertexIndex: 11, label: 'Docker' },
  ],
  algorithms: [
    { vertexIndex: 0, label: 'Trees & Graphs' },
    { vertexIndex: 2, label: 'Hash Maps' },
    { vertexIndex: 5, label: 'O(log n) Search' },
    { vertexIndex: 7, label: 'OOP Design' },
    { vertexIndex: 9, label: 'C++ / Python' },
    { vertexIndex: 11, label: 'TypeScript' },
  ],
  fullstack: [
    { vertexIndex: 0, label: 'SKILLPROOF' },
    { vertexIndex: 3, label: 'DROP (Angular)' },
    { vertexIndex: 6, label: 'AETHER' },
    { vertexIndex: 8, label: 'PostgreSQL' },
    { vertexIndex: 10, label: 'MySQL' },
  ],
};

function createIcosahedron(): { vertices: Vec3[]; edges: [number, number][] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: [number, number, number][] = [
    [-1, phi, 0],
    [1, phi, 0],
    [-1, -phi, 0],
    [1, -phi, 0],
    [0, -1, phi],
    [0, 1, phi],
    [0, -1, -phi],
    [0, 1, -phi],
    [phi, 0, -1],
    [phi, 0, 1],
    [-phi, 0, -1],
    [-phi, 0, 1],
  ];

  const vertices: Vec3[] = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return { x: x / len, y: y / len, z: z / len };
  });

  const edges: [number, number][] = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const dx = vertices[i].x - vertices[j].x;
      const dy = vertices[i].y - vertices[j].y;
      const dz = vertices[i].z - vertices[j].z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < 1.15) {
        edges.push([i, j]);
      }
    }
  }

  return { vertices, edges };
}

function createParticles(count: number): Particle3D[] {
  const particles: Particle3D[] = [];
  for (let i = 0; i < count; i++) {
    // Deterministic Fibonacci-like distribution so renders stay crisp without jitter
    const t = i / count;
    const angle = i * 2.3999632;
    const r = 1.15 + (i % 5) * 0.28;
    particles.push({
      x: Math.cos(angle) * r,
      y: (t - 0.5) * 2.4,
      z: Math.sin(angle) * r,
      size: 1.1 + (i % 3) * 0.45,
      copper: i % 3 === 0,
    });
  }
  return particles;
}

export class ThreeSceneEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private rafId: number | null = null;
  private geometry = createIcosahedron();
  private particles: Particle3D[] = createParticles(42);

  private rotX = 0.35;
  private rotY = 0.55;
  private velX = 0;
  private velY = 0;
  private zoom = 1;
  private explodeFactor = 0;
  private spinSpeed = 1;
  private autoRotate = true;
  private reducedMotion = false;
  private preset: ScenePreset = 'architecture';

  private isDragging = false;
  private lastX = 0;
  private lastY = 0;
  private resizeObserver: ResizeObserver | null = null;
  private onDragFeedback?: (delta: number) => void;

  constructor(
    canvas: HTMLCanvasElement,
    options?: { reducedMotion?: boolean; onDragFeedback?: (delta: number) => void }
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.reducedMotion = Boolean(options?.reducedMotion);
    if (this.reducedMotion) {
      this.autoRotate = false;
    }
    this.onDragFeedback = options?.onDragFeedback;
    this.bindEvents();
    this.resize();
    this.renderFrame();
    if (!this.reducedMotion) {
      this.loop();
    }
  }

  public isSupported(): boolean {
    return Boolean(this.ctx);
  }

  public setPreset(preset: ScenePreset): void {
    this.preset = preset;
    this.velY += 0.035;
    if (this.reducedMotion) {
      this.renderFrame();
    }
  }

  public setExplodeFactor(factor: number): void {
    this.explodeFactor = Math.max(0, Math.min(1, factor));
    if (this.reducedMotion) {
      this.renderFrame();
    }
  }

  public setSpinSpeed(speed: number): void {
    this.spinSpeed = Math.max(0.25, Math.min(2.5, speed));
  }

  public setAutoRotate(enabled: boolean): void {
    this.autoRotate = this.reducedMotion ? false : enabled;
  }

  public resetView(): void {
    this.rotX = 0.35;
    this.rotY = 0.55;
    this.velX = 0;
    this.velY = 0;
    this.zoom = 1;
    this.explodeFactor = 0;
    this.spinSpeed = 1;
    this.renderFrame();
  }

  public nudgeRotation(dx: number, dy: number): void {
    this.rotY += dx;
    this.rotX += dy;
    this.renderFrame();
  }

  public adjustZoom(delta: number): void {
    this.zoom = Math.max(0.75, Math.min(1.35, this.zoom + delta));
    this.renderFrame();
  }

  public resize(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(240, Math.floor(rect.width));
    const height = Math.max(240, Math.floor(rect.height));
    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    this.renderFrame();
  }

  private handlePointerDown = (e: PointerEvent) => {
    this.isDragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.velX = 0;
    this.velY = 0;
    this.canvas.setPointerCapture(e.pointerId);
  };

  private handlePointerMove = (e: PointerEvent) => {
    if (!this.isDragging) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;

    this.rotY += dx * 0.008;
    this.rotX += dy * 0.008;
    this.velY = dx * 0.0025;
    this.velX = dy * 0.0025;

    if (this.onDragFeedback && Math.abs(dx) + Math.abs(dy) > 3) {
      this.onDragFeedback(dx + dy);
    }

    if (this.reducedMotion) {
      this.renderFrame();
    }
  };

  private handlePointerUp = (e: PointerEvent) => {
    if (!this.isDragging) return;
    this.isDragging = false;
    try {
      this.canvas.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
  };

  private handleResize = () => {
    this.resize();
  };

  private bindEvents(): void {
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    this.canvas.addEventListener('pointermove', this.handlePointerMove);
    this.canvas.addEventListener('pointerup', this.handlePointerUp);
    this.canvas.addEventListener('pointercancel', this.handlePointerUp);
    window.addEventListener('resize', this.handleResize);
    if (typeof ResizeObserver !== 'undefined' && this.canvas.parentElement) {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.canvas.parentElement);
    }
  }

  private project(v: Vec3, width: number, height: number, yawOffset = 0): ProjectedPoint {
    const cosY = Math.cos(this.rotY + yawOffset);
    const sinY = Math.sin(this.rotY + yawOffset);
    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);

    const x1 = v.x * cosY - v.z * sinY;
    const z1 = v.z * cosY + v.x * sinY;

    const y2 = v.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + v.y * sinX;

    const cameraDistance = 3.2;
    const scale = (Math.min(width, height) * 0.3 * this.zoom) / (cameraDistance - z2);

    return {
      x: width / 2 + x1 * scale,
      y: height / 2 + y2 * scale,
      z: z2,
      scale,
    };
  }

  private renderFrame(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;

    ctx.clearRect(0, 0, width, height);

    // Subtle radial backdrop glow
    const grad = ctx.createRadialGradient(
      width / 2,
      height / 2,
      10,
      width / 2,
      height / 2,
      Math.min(width, height) * 0.48
    );
    grad.addColorStop(0, 'rgba(217, 119, 54, 0.14)');
    grad.addColorStop(0.6, 'rgba(217, 119, 54, 0.03)');
    grad.addColorStop(1, 'rgba(20, 20, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Ambient 3D particle field
    for (const pt of this.particles) {
      const p = this.project(pt, width, height, -this.rotY * 0.45);
      const alpha = Math.max(0.12, Math.min(0.55, (p.z + 1.6) / 3.2));
      ctx.beginPath();
      ctx.arc(p.x, p.y, pt.size, 0, Math.PI * 2);
      ctx.fillStyle = pt.copper
        ? `rgba(217, 119, 54, ${alpha.toFixed(2)})`
        : `rgba(240, 240, 242, ${(alpha * 0.65).toFixed(2)})`;
      ctx.fill();
    }

    // Outer orbital ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.37 * this.zoom, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.setLineDash([4, 6]);
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    const radialScale = 1 + this.explodeFactor * 0.38;
    const projected = this.geometry.vertices.map((v) =>
      this.project(
        { x: v.x * radialScale, y: v.y * radialScale, z: v.z * radialScale },
        width,
        height
      )
    );

    // Depth-sort edges
    const sortedEdges = [...this.geometry.edges]
      .map(([a, b]) => ({
        a,
        b,
        depth: (projected[a].z + projected[b].z) * 0.5,
      }))
      .sort((e1, e2) => e1.depth - e2.depth);

    for (const edge of sortedEdges) {
      const p1 = projected[edge.a];
      const p2 = projected[edge.b];
      const alpha = Math.max(0.14, Math.min(0.75, (edge.depth + 1.2) / 2.2));

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle =
        edge.depth > 0.15
          ? `rgba(217, 119, 54, ${alpha.toFixed(2)})`
          : `rgba(240, 240, 242, ${(alpha * 0.45).toFixed(2)})`;
      ctx.lineWidth = edge.depth > 0.15 ? 1.5 : 1;
      ctx.stroke();
    }

    // Inner octahedron core (stays anchored while outer shell explodes)
    const coreVerts: Vec3[] = [
      { x: 0.42, y: 0, z: 0 },
      { x: -0.42, y: 0, z: 0 },
      { x: 0, y: 0.42, z: 0 },
      { x: 0, y: -0.42, z: 0 },
      { x: 0, y: 0, z: 0.42 },
      { x: 0, y: 0, z: -0.42 },
    ].map((c) => this.project(c, width, height, -this.rotY * 0.35) as unknown as Vec3);

    const coreEdges: [number, number][] = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2],
    ];

    ctx.beginPath();
    for (const [a, b] of coreEdges) {
      ctx.moveTo(coreVerts[a].x, coreVerts[a].y);
      ctx.lineTo(coreVerts[b].x, coreVerts[b].y);
    }
    ctx.strokeStyle = 'rgba(217, 119, 54, 0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Draw vertices sorted back-to-front
    const labelMap = new Map<number, string>();
    for (const item of PRESET_LABELS[this.preset]) {
      labelMap.set(item.vertexIndex, item.label);
    }

    const sortedVerts = projected
      .map((p, index) => ({ ...p, index }))
      .sort((a, b) => a.z - b.z);

    for (const v of sortedVerts) {
      const isFront = v.z > 0;
      const radius = isFront ? 4.2 : 2.8;
      const label = labelMap.get(v.index);

      ctx.beginPath();
      ctx.arc(v.x, v.y, label ? radius + 1.5 : radius, 0, Math.PI * 2);
      ctx.fillStyle = label ? '#D97736' : isFront ? '#F0F0F2' : 'rgba(240, 240, 242, 0.35)';
      ctx.fill();

      if (label && v.z > -0.35) {
        ctx.save();
        ctx.font = '600 10px "Plus Jakarta Sans", sans-serif';
        const paddingX = 7;
        const textWidth = ctx.measureText(label).width;
        const boxW = textWidth + paddingX * 2;
        const boxH = 20;
        const offsetX = v.x >= width / 2 ? 10 : -(boxW + 10);
        const offsetY = -10;

        ctx.fillStyle = 'rgba(20, 20, 22, 0.88)';
        ctx.strokeStyle = 'rgba(217, 119, 54, 0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(v.x + offsetX, v.y + offsetY, boxW, boxH, 3);
        } else {
          ctx.rect(v.x + offsetX, v.y + offsetY, boxW, boxH);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F0F0F2';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, v.x + offsetX + paddingX, v.y + offsetY + boxH / 2 + 0.5);
        ctx.restore();
      }
    }
  }

  private loop = () => {
    if (!this.isDragging) {
      if (this.autoRotate) {
        this.rotY += 0.0045 * this.spinSpeed;
        this.rotX += 0.0012 * this.spinSpeed;
      }
      this.rotY += this.velY;
      this.rotX += this.velX;
      this.velX *= 0.94;
      this.velY *= 0.94;
    }

    this.renderFrame();
    this.rafId = window.requestAnimationFrame(this.loop);
  };

  public destroy(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
    }
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointermove', this.handlePointerMove);
    this.canvas.removeEventListener('pointerup', this.handlePointerUp);
    this.canvas.removeEventListener('pointercancel', this.handlePointerUp);
    window.removeEventListener('resize', this.handleResize);
  }
}

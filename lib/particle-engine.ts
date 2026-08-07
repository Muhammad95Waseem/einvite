export type ParticleShape = "star" | "dot" | "petal" | "spark";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rotation: number;
  vr: number;
  shape: ParticleShape;
  color: string;
  gravity: number;
  drag: number;
}

export interface SpawnOptions {
  x: number;
  y: number;
  count: number;
  shapes: ParticleShape[];
  colors: string[];
  speed?: [number, number];
  size?: [number, number];
  life?: [number, number];
  spread?: number; // radians, full circle = Math.PI * 2
  gravity?: number;
  angleOffset?: number;
}

function drawStar(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const outerAngle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    const innerAngle = outerAngle + Math.PI / 5;
    const ox = Math.cos(outerAngle) * size;
    const oy = Math.sin(outerAngle) * size;
    const ix = Math.cos(innerAngle) * size * 0.42;
    const iy = Math.sin(innerAngle) * size * 0.42;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
}

function drawPetal(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
  ctx.closePath();
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle, alpha: number) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = p.color;

  switch (p.shape) {
    case "star":
      drawStar(ctx, p.size);
      ctx.fill();
      break;
    case "petal":
      drawPetal(ctx, p.size);
      ctx.fill();
      break;
    case "spark":
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1, p.size * 0.35);
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.lineTo(p.size, 0);
      ctx.stroke();
      break;
    case "dot":
    default:
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
  }
  ctx.restore();
}

/**
 * One engine per canvas. Call `spawn` to add particles; the internal
 * requestAnimationFrame loop starts on first spawn and stops itself the
 * moment there are no particles left — no idle loop, no leaks.
 */
export class ParticleEngine {
  private ctx: CanvasRenderingContext2D | null = null;
  private particles: Particle[] = [];
  private rafId: number | null = null;
  private lastTime = 0;
  private width = 0;
  private height = 0;
  private reduced = false;

  setContext(ctx: CanvasRenderingContext2D | null, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }

  setReducedMotion(reduced: boolean) {
    this.reduced = reduced;
  }

  spawn(options: SpawnOptions) {
    if (this.reduced) return; // skip decorative particles entirely
    const {
      x,
      y,
      count,
      shapes,
      colors,
      speed = [60, 160],
      size = [3, 7],
      life = [500, 900],
      spread = Math.PI * 2,
      gravity = 220,
      angleOffset = -Math.PI / 2,
    } = options;

    for (let i = 0; i < count; i++) {
      const angle = angleOffset + (Math.random() - 0.5) * spread;
      const velocity = speed[0] + Math.random() * (speed[1] - speed[0]);
      const maxLife = life[0] + Math.random() * (life[1] - life[0]);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: maxLife,
        maxLife,
        size: size[0] + Math.random() * (size[1] - size[0]),
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 6,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity,
        drag: 0.985,
      });
    }

    // Cap total particles so rapid repeated spawns (e.g. scratching fast)
    // never accumulate into something expensive to draw.
    if (this.particles.length > 140) {
      this.particles.splice(0, this.particles.length - 140);
    }

    this.ensureLoop();
  }

  private ensureLoop() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  private tick = (time: number) => {
    const dt = Math.min(32, time - this.lastTime) / 1000;
    this.lastTime = time;
    const ctx = this.ctx;

    if (ctx) {
      ctx.clearRect(0, 0, this.width, this.height);
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life -= dt * 1000;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += p.gravity * dt;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vr * dt;

        const t = p.life / p.maxLife;
        const alpha = t > 0.25 ? Math.min(1, (1 - t) * 4) : t * 4; // fade in then out
        drawParticle(ctx, p, Math.max(0, Math.min(1, alpha)));
      }
    }

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(this.tick);
    } else {
      if (ctx) ctx.clearRect(0, 0, this.width, this.height);
      this.rafId = null;
    }
  };

  destroy() {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.particles = [];
    if (this.ctx) this.ctx.clearRect(0, 0, this.width, this.height);
  }
}

import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Subtle living architectural backdrop (blueprint dot/grid + drifting petrol-teal glow + light sweep)
 * shown gently behind all light sections across the website.
 */
export const AmbientBackdrop = () => (
  <div className="ambient-backdrop" aria-hidden="true">
    <div className="ambient-glow ambient-glow-1" />
    <div className="ambient-glow ambient-glow-2" />
    <div className="ambient-glow ambient-glow-3" />
    <div className="ambient-beam-sweep" />
  </div>
);

/**
 * Ultra-thin scroll progress beam locked under the fixed Navbar.
 */
export const ScrollProgressRail = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
};

/**
 * Subtle cursor-following radial spotlight + magnetic hover physics for primary CTAs.
 */
export const CursorSpotlight = () => {
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let gx = mx;
    let gy = my;
    let active = false;
    let rafId;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (glowRef.current) glowRef.current.style.opacity = '1';
      }
    };

    const onLeave = () => {
      active = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    // Magnetic micro-pull for buttons
    const buttons = [];
    const bindButtons = () => {
      document.querySelectorAll('.btn-primary, .btn-white').forEach((btn) => {
        if (btn.dataset.magBound) return;
        btn.dataset.magBound = '1';
        const onBtnMove = (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
          btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
        };
        const onBtnLeave = () => {
          btn.style.translate = '0px 0px';
        };
        btn.addEventListener('mousemove', onBtnMove);
        btn.addEventListener('mouseleave', onBtnLeave);
        buttons.push({ btn, onBtnMove, onBtnLeave });
      });
    };

    bindButtons();
    const mut = new MutationObserver(bindButtons);
    mut.observe(document.body, { childList: true, subtree: true });

    const tick = () => {
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      mut.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      buttons.forEach(({ btn, onBtnMove, onBtnLeave }) => {
        btn.removeEventListener('mousemove', onBtnMove);
        btn.removeEventListener('mouseleave', onBtnLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-spotlight-glow" aria-hidden="true" />
      <div ref={dotRef} className="cursor-spotlight-ring" aria-hidden="true" />
    </>
  );
};

/**
 * Interactive 3D perspective tilt card with cursor-tracking glare highlight.
 */
export const TiltCard3D = ({
  children,
  className = '',
  style = {},
  maxTilt = 8,
  glare = true,
  glareColor = 'rgba(15, 76, 84, 0.12)',
}) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setTransform(`perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px)`);
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 1 });
    }
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card-3d ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        ...style,
      }}
    >
      {glare && (
        <div
          className="tilt-glare"
          aria-hidden="true"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle 280px at ${glarePos.x}% ${glarePos.y}%, ${glareColor}, transparent 70%)`,
          }}
        />
      )}
      <div className="tilt-card-content">{children}</div>
    </div>
  );
};

/**
 * Scroll-triggered 3D perspective entrance wrapper.
 */
export const ScrollReveal3D = ({
  children,
  className = '',
  style = {},
  delay = 0,
}) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-3d ${visible ? 'is-visible' : ''} ${className}`}
      style={{
        transitionDelay: `${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Lightweight 3D rotating particle constellation canvas background.
 */
export const ParticleMeshBg = ({ dark = false, density = 42, className = '' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    let angle = 0;

    const particles = Array.from({ length: density }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / density);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        r: 1.4 + (i % 3) * 0.7,
      };
    });

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      angle += 0.0024;

      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(0.32);
      const sinX = Math.sin(0.32);

      const radius = Math.min(width, height) * 0.44;
      const cx = dark ? width * 0.5 : width * 0.76;
      const cy = height * 0.5;
      const fov = 560;

      const projected = particles.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = fov / (fov + z2 * radius + 220);
        return {
          sx: cx + x1 * radius * scale * 1.15,
          sy: cy + y2 * radius * scale * 1.05,
          z: z2,
          scale,
          r: p.r * scale * 1.4,
        };
      });

      const lineColor = dark ? '167, 220, 226' : '15, 76, 84';
      const dotColor = dark ? '226, 236, 238' : '15, 76, 84';

      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * (dark ? 0.24 : 0.1);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.1, (pt.z + 1.3) / 2.3) * (dark ? 0.65 : 0.34);
        ctx.fillStyle = `rgba(${dotColor}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [dark, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`particle-canvas-3d ${className}`}
      aria-hidden="true"
    />
  );
};

/**
 * Pure CSS 3D spinning wireframe glass cube accent.
 */
export const Cube3D = ({ size = 84, dark = false, className = '', style = {} }) => {
  const half = size / 2;
  const faceStyle = {
    width: `${size}px`,
    height: `${size}px`,
    borderColor: dark ? 'rgba(167, 220, 226, 0.35)' : 'rgba(15, 76, 84, 0.26)',
    background: dark
      ? 'linear-gradient(135deg, rgba(31, 122, 134, 0.16), rgba(11, 17, 18, 0.08))'
      : 'linear-gradient(135deg, rgba(15, 76, 84, 0.08), rgba(250, 250, 248, 0.32))',
  };

  return (
    <div
      className={`cube-3d-wrapper ${className}`}
      style={{ width: `${size}px`, height: `${size}px`, ...style }}
      aria-hidden="true"
    >
      <div className="cube-3d">
        <div className="cube-face" style={{ ...faceStyle, transform: `translateZ(${half}px)` }} />
        <div className="cube-face" style={{ ...faceStyle, transform: `rotateY(180deg) translateZ(${half}px)` }} />
        <div className="cube-face" style={{ ...faceStyle, transform: `rotateY(90deg) translateZ(${half}px)` }} />
        <div className="cube-face" style={{ ...faceStyle, transform: `rotateY(-90deg) translateZ(${half}px)` }} />
        <div className="cube-face" style={{ ...faceStyle, transform: `rotateX(90deg) translateZ(${half}px)` }} />
        <div className="cube-face" style={{ ...faceStyle, transform: `rotateX(-90deg) translateZ(${half}px)` }} />
      </div>
    </div>
  );
};

/**
 * Interactive 60fps 3D Geodesic Orbital Globe with live signal pulses.
 * Directly inspired by Austrix's metallic orbital "A" emblem.
 */
export const OrbitalGlobeCanvas = ({ size = 280 }) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ vx: 0, vy: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = size / 2;
    const cy = size / 2;
    const R = size * 0.36;

    // Pre-generate Fibonacci sphere points
    const count = 110;
    const nodes = Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        phase: i * 0.37,
      };
    });

    // Ring points for tilted metallic orbital ring
    const ringCount = 96;
    const makeRing = (tiltX, tiltZ, radiusScale) =>
      Array.from({ length: ringCount }, (_, i) => {
        const a = (i / ringCount) * Math.PI * 2;
        const x0 = Math.cos(a) * radiusScale;
        const y0 = 0;
        const z0 = Math.sin(a) * radiusScale;
        // Tilt X
        const y1 = y0 * Math.cos(tiltX) - z0 * Math.sin(tiltX);
        const z1 = y0 * Math.sin(tiltX) + z0 * Math.cos(tiltX);
        // Tilt Z
        const x2 = x0 * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
        const y2 = x0 * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
        return { x: x2, y: y2, z: z1, a };
      });

    const ringA = makeRing(1.08, -0.42, 1.38);
    const ringB = makeRing(1.22, 0.58, 1.24);

    let rotY = 0;
    let rotX = 0.25;
    let time = 0;
    let rafId;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const project = (x, y, z) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 + z2);
      return {
        sx: cx + x1 * R * perspective,
        sy: cy + y2 * R * perspective,
        z: z2,
        scale: perspective,
      };
    };

    const drawRing = (ring, speed, colorRgb, showSatellite) => {
      const pts = ring.map((p) => project(p.x, p.y, p.z));
      ctx.lineWidth = 1.2;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const depth = (a.z + b.z) * 0.5;
        const alpha = depth < 0 ? 0.52 : 0.14;
        ctx.strokeStyle = `rgba(${colorRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }
      if (showSatellite) {
        const idx = Math.floor(((time * speed) % 1) * pts.length);
        const sat = pts[idx];
        const glow = ctx.createRadialGradient(sat.sx, sat.sy, 0, sat.sx, sat.sy, 11);
        glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
        glow.addColorStop(0.35, 'rgba(167, 220, 226, 0.7)');
        glow.addColorStop(1, 'rgba(31, 122, 134, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sat.sx, sat.sy, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, size, size);

        // Ambient core glow
        const coreGlow = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.18);
        coreGlow.addColorStop(0, 'rgba(31, 122, 134, 0.34)');
        coreGlow.addColorStop(0.55, 'rgba(15, 76, 84, 0.12)');
        coreGlow.addColorStop(1, 'rgba(11, 17, 18, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.18, 0, Math.PI * 2);
        ctx.fill();

        // Subtle rim sphere outline
        const rim = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R);
        rim.addColorStop(0, 'rgba(226, 236, 238, 0.08)');
        rim.addColorStop(0.85, 'rgba(15, 76, 84, 0.08)');
        rim.addColorStop(1, 'rgba(167, 220, 226, 0.22)');
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.fill();

        if (!reduced) {
          time += 0.012;
          rotY += 0.006 + pointerRef.current.vx * 0.025;
          rotX += (0.25 + pointerRef.current.vy * 0.45 - rotX) * 0.06;
        }

        // Back orbital ring
        drawRing(ringB, 0.19, '167, 220, 226', true);

        // Project nodes & sort back-to-front
        const proj = nodes
          .map((n) => ({ ...project(n.x, n.y, n.z), phase: n.phase }))
          .sort((a, b) => b.z - a.z);

        // Geodesic connections for front hemisphere
        ctx.lineWidth = 0.7;
        for (let i = 0; i < proj.length; i++) {
          const a = proj[i];
          if (a.z > 0.35) continue;
          for (let j = i + 1; j < proj.length; j++) {
            const b = proj[j];
            if (b.z > 0.35) continue;
            const dx = a.sx - b.sx;
            const dy = a.sy - b.sy;
            const d = dx * dx + dy * dy;
            if (d < 920) {
              const alpha = (1 - d / 920) * (a.z < 0 ? 0.32 : 0.1);
              ctx.strokeStyle = `rgba(167, 220, 226, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        // Nodes with subtle breathing pulse
        for (const p of proj) {
          const pulse = 0.85 + Math.sin(time * 2.2 + p.phase) * 0.25;
          const depthAlpha = Math.max(0.14, Math.min(1, (1.15 - p.z) * 0.58));
          const rad = (p.z < 0 ? 2.1 : 1.15) * p.scale * pulse;
          ctx.fillStyle =
            p.z < -0.55
              ? `rgba(255, 255, 255, ${depthAlpha.toFixed(3)})`
              : `rgba(167, 220, 226, ${depthAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
          ctx.fill();
        }

        // Front orbital ring with glowing satellite
        drawRing(ringA, 0.28, '226, 236, 238', true);
      }

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => cancelAnimationFrame(rafId);
  }, [size]);

  const handleMove = (e) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.vx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.vy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const handleLeave = () => {
    pointerRef.current.vx = 0;
    pointerRef.current.vy = 0;
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        maxWidth: '100%',
        display: 'block',
        margin: '0 auto',
        cursor: 'grab',
      }}
      aria-label="Interactive 3D orbital globe visual"
    />
  );
};

/**
 * Infinite smooth marquee ribbon showcasing capabilities & ventures.
 */
export const InfiniteMarquee = ({ items }) => {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-shell" aria-hidden="true">
      <div className="marquee-track">
        {doubled.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-diamond" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

const HERO_SLIDES = [
  {
    id: 'architecture',
    kicker: 'Austrix Systems // 01',
    title: 'All-in-One Software Studio',
    status: 'Live',
    type: 'globe',
    footerLabel: 'Built for Growth',
    footerTitle: 'Web · App · SaaS · ERP',
    ctaLabel: 'Start Project',
    ctaTo: '/contact',
  },
  {
    id: 'edutechno',
    kicker: 'Flagship SaaS // 02',
    title: 'EduTechno — AI School OS',
    status: 'SaaS',
    logo: '/logos/edutechno.png',
    summary: 'Cloud-based white-labeled School ERP unifying directors, teachers, parents, and students.',
    chips: ['Director OS', 'Fee & Ledger', 'One-Tap Attendance', 'EVA AI Insights'],
    footerLabel: 'In-House Product',
    footerTitle: 'edutechno.in',
    ctaLabel: 'Explore',
    ctaHref: 'https://www.edutechno.in/',
  },
  {
    id: 'kdit',
    kicker: 'Client System // 03',
    title: 'Karna Digit — 3-Portal HRMS',
    status: 'Live',
    logo: '/logos/karnadigit.png',
    summary: 'Corporate website with full Admin HR/Payroll and mobile Employee Self-Service portal.',
    chips: ['Attendance', 'Leave & LWP', 'PF & TDS', 'PDF Payslips'],
    footerLabel: 'Client Deliverable',
    footerTitle: 'karnadigititservices.in',
    ctaLabel: 'Visit Site',
    ctaHref: 'https://karnadigititservices.in',
  },
  {
    id: 'sunsy',
    kicker: 'Client System // 04',
    title: 'Sunsy Solar — Digital Suite',
    status: 'Live',
    logo: '/logos/sunsysolar.jpg',
    summary: 'Solar brand website with field sales automation and a dedicated mobile app for on-ground teams.',
    chips: ['Web Platform', 'Field Automation', 'Mobile Sales App', '100% Support'],
    footerLabel: 'Client Deliverable',
    footerTitle: 'sunsysolar.com',
    ctaLabel: 'Visit Site',
    ctaHref: 'https://www.sunsysolar.com/',
  },
  {
    id: 'bfsi',
    kicker: 'Group Venture // 05',
    title: 'Austrix BFSI Academy',
    status: 'Venture',
    wideLogo: '/logos/austrixbfsi.svg',
    summary: 'Our BFSI training & talent division partnering with India’s leading education organizations.',
    chips: ['Manipal', 'ITM Skills', 'NIIT', 'Adda247'],
    footerLabel: 'BFSI Division',
    footerTitle: 'austrixbfsiacademy.in',
    ctaLabel: 'Visit Site',
    ctaHref: 'https://austrixbfsiacademy.in/',
  },
];

const SLIDE_INTERVAL_MS = 4200;

/**
 * Unique interactive 3D stacked card-deck slideshow for the Hero section.
 * Features auto-play (pause on hover), mouse tilt, side-card depth fan,
 * click-to-focus, prev/next arrows, and live progress bar.
 */
export const HeroScene3D = () => {
  const sceneRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [rot, setRot] = useState({ x: 4, y: -6 });
  const touchStartX = useRef(null);

  const total = HERO_SLIDES.length;

  const goTo = (index) => {
    setActive(((index % total) + total) % total);
  };

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, total, active]);

  const handleMouseMove = (e) => {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRot({
      x: 5 - (py - 0.5) * 12,
      y: -5 + (px - 0.5) * 16,
    });
  };

  const handleMouseLeave = () => {
    setPaused(false);
    setRot({ x: 4, y: -6 });
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? active + 1 : active - 1);
    }
    touchStartX.current = null;
    setPaused(false);
  };

  const getOffset = (idx) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getCardStyle = (offset) => {
    if (offset === 0) {
      return {
        transform: `translate3d(0, 0, 56px) rotateY(0deg) scale(1)`,
        opacity: 1,
        zIndex: 5,
        filter: 'none',
        pointerEvents: 'auto',
      };
    }
    if (offset === 1) {
      return {
        transform: `translate3d(84px, 12px, -68px) rotateY(-22deg) scale(0.86)`,
        opacity: 0.62,
        zIndex: 3,
        filter: 'brightness(0.76)',
        pointerEvents: 'auto',
        cursor: 'pointer',
      };
    }
    if (offset === -1) {
      return {
        transform: `translate3d(-84px, 12px, -68px) rotateY(22deg) scale(0.86)`,
        opacity: 0.62,
        zIndex: 3,
        filter: 'brightness(0.76)',
        pointerEvents: 'auto',
        cursor: 'pointer',
      };
    }
    return {
      transform: `translate3d(${offset > 0 ? 120 : -120}px, 24px, -160px) rotateY(${offset > 0 ? -30 : 30}deg) scale(0.72)`,
      opacity: 0,
      zIndex: 1,
      pointerEvents: 'none',
    };
  };

  return (
    <div
      ref={sceneRef}
      className="hero-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Orbital rings */}
      <div className="hero-3d-ring hero-3d-ring-1" aria-hidden="true" />
      <div className="hero-3d-ring hero-3d-ring-2" aria-hidden="true" />

      {/* 3D Carousel Perspective Deck */}
      <div
        className="hero-deck-wrapper"
        style={{
          transform: `perspective(1400px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        <div className="hero-deck-viewport">
          {HERO_SLIDES.map((slide, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;

            return (
              <div
                key={slide.id}
                className={`hero-deck-card ${isActive ? 'is-active' : ''}`}
                style={getCardStyle(offset)}
                onClick={!isActive ? () => goTo(idx) : undefined}
                aria-hidden={!isActive}
              >
                <div className={isActive ? 'beam-border-shell hero-deck-beam' : 'hero-deck-plain-shell'}>
                  <div className="hero-3d-main-card hero-deck-inner">
                    {/* Header */}
                    <div className="hero-3d-card-header" style={{ marginBottom: '14px' }}>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.62rem', color: '#A7DCE2', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                          {slide.kicker}
                        </div>
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.04rem', fontWeight: 700, color: '#FFFFFF', marginTop: '2px' }}>
                          {slide.title}
                        </div>
                      </div>
                      <span className="hero-3d-live-pill">
                        <span className="hero-3d-live-dot" /> {slide.status}
                      </span>
                    </div>

                    {/* Body */}
                    {slide.type === 'globe' ? (
                      <div className="hero-globe-frame" style={{ marginBottom: '14px' }}>
                        <OrbitalGlobeCanvas size={204} />
                        <div className="hero-globe-telemetry">
                          <span>NAGPUR, IN</span>
                          <span>ALL SOFTWARE</span>
                          <span>LIVE</span>
                        </div>
                      </div>
                    ) : (
                      <div className="hero-slide-content-box">
                        <div className="hero-slide-brand-row">
                          {slide.wideLogo ? (
                            <div className="hero-slide-wide-logo-box">
                              <img src={slide.wideLogo} alt={`${slide.title} logo`} />
                            </div>
                          ) : (
                            <div className="hero-slide-logo-box">
                              <img src={slide.logo} alt={`${slide.title} logo`} />
                            </div>
                          )}
                          <span className="hero-slide-index-tag">
                            {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                          </span>
                        </div>

                        <p className="hero-slide-summary">{slide.summary}</p>

                        <div className="hero-slide-chips">
                          {slide.chips.map((chip) => (
                            <span key={chip} className="hero-slide-chip">
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer */}
                    <div className="hero-3d-card-footer">
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', color: '#A7DCE2', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {slide.footerLabel}
                        </div>
                        <div style={{ fontSize: '0.84rem', color: 'white', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {slide.footerTitle}
                        </div>
                      </div>
                      {slide.ctaTo ? (
                        <Link
                          to={slide.ctaTo}
                          className="hero-3d-portal-btn"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          {slide.ctaLabel} <ArrowUpRight size={13} />
                        </Link>
                      ) : (
                        <a
                          href={slide.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hero-3d-portal-btn"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          {slide.ctaLabel} <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>

                    {/* Auto-advance progress bar */}
                    {isActive && (
                      <div className="hero-slide-progress-track" aria-hidden="true">
                        <div
                          key={`prog-${active}-${paused ? 'p' : 'r'}`}
                          className="hero-slide-progress-bar"
                          style={{
                            animationDuration: `${SLIDE_INTERVAL_MS}ms`,
                            animationPlayState: paused ? 'paused' : 'running',
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Slideshow Controls */}
      <div className="hero-deck-controls" aria-label="3D slideshow controls">
        <button
          type="button"
          className="hero-deck-arrow"
          onClick={() => goTo(active - 1)}
          aria-label="Previous slide"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="hero-deck-dots">
          {HERO_SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              className={`hero-deck-dot ${i === active ? 'is-active' : ''}`}
              aria-label={`Go to slide ${i + 1}: ${s.title}`}
            />
          ))}
        </div>

        <span className="hero-deck-counter">
          {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <button
          type="button"
          className="hero-deck-arrow"
          onClick={() => goTo(active + 1)}
          aria-label="Next slide"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

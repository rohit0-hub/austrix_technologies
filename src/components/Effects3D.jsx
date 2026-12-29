import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';

/**
 * Interactive 3D perspective tilt card with cursor-tracking glare highlight.
 */
export const TiltCard3D = ({
  children,
  className = '',
  style = {},
  maxTilt = 8,
  glare = true,
  glareColor = 'rgba(37, 99, 235, 0.14)',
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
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
        r: 1.5 + (i % 3) * 0.75,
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
      angle += 0.0028;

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
          r: p.r * scale * 1.45,
        };
      });

      const lineColor = dark ? '96, 165, 250' : '37, 99, 235';
      const dotColor = dark ? '147, 197, 253' : '37, 99, 235';

      // Connecting lines
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 115) {
            const alpha = (1 - dist / 115) * (dark ? 0.24 : 0.12);
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Nodes
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const alpha = Math.max(0.12, (pt.z + 1.3) / 2.3) * (dark ? 0.65 : 0.36);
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
    borderColor: dark ? 'rgba(96, 165, 250, 0.45)' : 'rgba(37, 99, 235, 0.28)',
    background: dark
      ? 'linear-gradient(135deg, rgba(59, 130, 246, 0.16), rgba(15, 23, 42, 0.08))'
      : 'linear-gradient(135deg, rgba(37, 99, 235, 0.10), rgba(255, 255, 255, 0.35))',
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
 * Flagship interactive 3D software ecosystem visual for the Hero section.
 */
export const HeroScene3D = () => {
  const sceneRef = useRef(null);
  const [rot, setRot] = useState({ x: 8, y: -12 });

  const handleMouseMove = (e) => {
    const el = sceneRef.current;
    if (!el) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setRot({
      x: 10 - (py - 0.5) * 18,
      y: -10 + (px - 0.5) * 22,
    });
  };

  const handleMouseLeave = () => {
    setRot({ x: 8, y: -12 });
  };

  return (
    <div
      ref={sceneRef}
      className="hero-3d-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Orbital rings */}
      <div className="hero-3d-ring hero-3d-ring-1" aria-hidden="true" />
      <div className="hero-3d-ring hero-3d-ring-2" aria-hidden="true" />

      {/* 3D Spinning Cube Accent */}
      <div className="hero-3d-cube-anchor" aria-hidden="true">
        <Cube3D size={56} />
      </div>

      {/* Main 3D tilted stack */}
      <div
        className="hero-3d-stack"
        style={{
          transform: `perspective(1200px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {/* Back Architecture Layer */}
        <div className="hero-3d-backplate" aria-hidden="true">
          <div className="hero-3d-back-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-3d-code-lines">
            <div style={{ width: '62%' }} />
            <div style={{ width: '84%' }} />
            <div style={{ width: '48%' }} />
            <div style={{ width: '74%' }} />
          </div>
        </div>

        {/* Main Front Glass Dashboard Card */}
        <div className="hero-3d-main-card">
          <div className="hero-3d-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div className="hero-3d-icon-box">
                <Layers size={18} />
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#93C5FD', fontWeight: 600, letterSpacing: '0.7px', textTransform: 'uppercase' }}>
                  Austrix IT Engine
                </div>
                <div style={{ fontSize: '1.02rem', fontWeight: 700, color: '#FFFFFF' }}>
                  Digital Product Suite
                </div>
              </div>
            </div>
            <span className="hero-3d-live-pill">
              <span className="hero-3d-live-dot" /> Live
            </span>
          </div>

          {/* Animated Wave Graph SVG */}
          <div className="hero-3d-chart">
            <svg viewBox="0 0 320 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <defs>
                <linearGradient id="austrixAreaGrad" x1="0" y1="0" x2="0" y2="88" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="austrixLineGrad" x1="0" y1="0" x2="320" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="50%" stopColor="#93C5FD" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              <path
                d="M0 68 C42 66, 56 42, 96 46 C136 50, 150 28, 196 34 C242 40, 258 14, 320 18 L320 88 L0 88 Z"
                fill="url(#austrixAreaGrad)"
              />
              <path
                d="M0 68 C42 66, 56 42, 96 46 C136 50, 150 28, 196 34 C242 40, 258 14, 320 18"
                stroke="url(#austrixLineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                className="hero-3d-line-anim"
              />
              <circle cx="96" cy="46" r="4" fill="#60A5FA" />
              <circle cx="196" cy="34" r="4" fill="#93C5FD" />
              <circle cx="312" cy="18" r="5" fill="#38BDF8" className="hero-3d-pulse-dot" />
            </svg>
          </div>

          {/* 3D Module Grid */}
          <div className="hero-3d-modules">
            {[
              { icon: <Globe size={15} />, label: 'Web Apps' },
              { icon: <Smartphone size={15} />, label: 'Mobile Apps' },
              { icon: <Cpu size={15} />, label: 'CRM Systems' },
              { icon: <Code2 size={15} />, label: 'Cloud APIs' },
            ].map((m) => (
              <div key={m.label} className="hero-3d-module-item">
                <span style={{ color: '#60A5FA' }}>{m.icon}</span>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          {/* Recent Delivery Footer */}
          <div className="hero-3d-card-footer">
            <div>
              <div style={{ fontSize: '0.7rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Featured Delivery
              </div>
              <div style={{ fontSize: '0.86rem', color: 'white', fontWeight: 600 }}>
                Sunsy Solar CRM &amp; Sales App
              </div>
            </div>
            <a
              href="https://www.sunsysolar.in/login"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-3d-portal-btn"
            >
              Open Portal
            </a>
          </div>
        </div>

        {/* Floating Satellite 3D Badges */}
        <div className="hero-3d-float-badge hero-3d-badge-top">
          <CheckCircle2 size={16} color="#10B981" />
          <span>On-Time Delivery</span>
        </div>

        <div className="hero-3d-float-badge hero-3d-badge-bottom">
          <ShieldCheck size={16} color="#2563EB" />
          <span>100% Dedicated Support</span>
        </div>

        <div className="hero-3d-float-chip" aria-hidden="true">
          <Sparkles size={14} color="#60A5FA" />
          <span>Modern Tech Stack</span>
        </div>
      </div>
    </div>
  );
};

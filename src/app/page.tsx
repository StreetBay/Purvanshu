"use client";

import { Box, Container, Typography, Grid } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const roles = [
  'UI Architect',
  'Frontend Lead',
  'React Specialist',
  'Angular Expert',
  'Design Systems Engineer',
  'AI-Augmented Developer',
];

const stats = [
  { value: '12+', label: 'Years Experience', sub: 'Enterprise UI' },
  { value: '3',   label: 'Global Enterprises', sub: 'Citi · TCS · STL' },
  { value: '30+', label: 'Modules Delivered', sub: 'Zero-downtime' },
  { value: '3×',  label: 'Award Winner', sub: 'Excellence Awards' },
];

const techStack = [
  { name: 'React',          color: '#61DAFB' },
  { name: 'Angular',        color: '#DD0031' },
  { name: 'TypeScript',     color: '#3178C6' },
  { name: 'Next.js',        color: '#ffffff' },
  { name: 'RxJS',           color: '#B7178C' },
  { name: 'Ag-Grid',        color: '#FF7043' },
  { name: 'Node.js',        color: '#68A063' },
  { name: 'WebSockets',     color: '#00F5D4' },
  { name: 'Vitest',         color: '#6E9F18' },
  { name: 'Docker',         color: '#2496ED' },
  { name: 'Jenkins',        color: '#D33833' },
  { name: 'GitHub Copilot', color: '#FF4D6D' },
];

const expertise = [
  {
    tag: '01',
    title: 'React Architecture',
    desc: 'Scalable component hierarchies, state management (Redux/Zustand/Context), performance optimization, and framework migration (Angular → React) with zero downtime.',
    tags: ['React 18', 'Next.js', 'Redux', 'Vite'],
    accent: '#FF4D6D',
  },
  {
    tag: '02',
    title: 'Angular Mastery',
    desc: 'Enterprise Angular apps from RxJS-driven reactive patterns to modular architecture. Delivered mission-critical modules for Citi TTS and Morgan Stanley.',
    tags: ['Angular', 'RxJS', 'NgRx', 'AG Grid'],
    accent: '#00F5D4',
  },
  {
    tag: '03',
    title: 'Design Systems',
    desc: 'Building and enforcing shared component libraries and design tokens. Ensuring cross-team UI consistency, accessibility (WCAG), and brand fidelity.',
    tags: ['MUI', 'Storybook', 'WCAG', 'Tokens'],
    accent: '#FFB347',
  },
  {
    tag: '04',
    title: 'AI-Augmented Dev',
    desc: 'Integrating GitHub Copilot and GenAI tools into team workflows. Proficient in agentic AI patterns that accelerate delivery cycles by 30%+.',
    tags: ['Copilot', 'GenAI', 'Agentic AI', 'LLMs'],
    accent: '#6C63FF',
  },
  {
    tag: '05',
    title: 'Team Leadership',
    desc: 'Leading cross-functional agile UI teams. Sprint planning, PR reviews, CI/CD pipeline ownership, mentoring junior engineers, and stakeholder communication.',
    tags: ['Agile', 'Jira', 'Bitbucket', 'Scrum'],
    accent: '#FF4D6D',
  },
  {
    tag: '06',
    title: 'Performance & Quality',
    desc: 'Core Web Vitals optimization, bundle analysis, Vitest/Jest coverage enforcement, SonarQube quality gates, and Jenkins/Docker CI/CD pipelines.',
    tags: ['Vitest', 'SonarQube', 'Docker', 'Jenkins'],
    accent: '#00F5D4',
  },
];

/* ── TYPEWRITER ── */
function useTypewriter(words: string[], speed = 80) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setDisplay(current.slice(0, charIdx - 1));
        if (charIdx === 0) {
          setDeleting(false);
          setWordIdx((w) => (w + 1) % words.length);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed]);

  return display;
}

/* ── SCRAMBLE TEXT ── */
function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text);
  const [hovered, setHovered] = useState(false);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';

  const scramble = () => {
    setHovered(true);
    let iter = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, i) => {
            if (i < iter) return text[i];
            return ch === ' ' ? ' ' : chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      iter += 1 / 2;
      if (iter >= text.length) {
        setDisplay(text);
        clearInterval(interval);
        setHovered(false);
      }
    }, 30);
  };

  return (
    <Box
      component="span"
      onMouseEnter={scramble}
      sx={{ cursor: 'default', display: 'inline-block' }}
      className={className}
    >
      {display}
    </Box>
  );
}

/* ── ANIMATED COUNTER ── */
function AnimatedCounter({ target }: { target: string }) {
  const [count, setCount] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasRun.current) {
        hasRun.current = true;
        const num = parseInt(target.replace(/\D/g, ''));
        const suffix = target.replace(/[\d]/g, '');
        if (isNaN(num)) { setCount(target); return; }
        let start = 0;
        const steps = 40;
        const step = num / steps;
        const timer = setInterval(() => {
          start += step;
          if (start >= num) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start) + suffix);
        }, 1200 / steps);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}</span>;
}

export default function Home() {
  const role = useTypewriter(roles, 75);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  /* ── PARTICLE CANVAS ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string }[] = [];
    const colors = ['255,77,109', '108,99,255', '0,245,212'];
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.2 + 0.4,
        alpha: Math.random() * 0.35 + 0.08,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255,77,109,${0.08 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    window.addEventListener('resize', resize, { passive: true });
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
  }, []);

  /* ── MARQUEE CONTENT (doubled for seamless loop) ── */
  const marqueeItems = [...techStack, ...techStack];

  return (
    <Box>

      {/* ════════════════════════════════════
          HERO
      ════════════════════════════════════ */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: '92vh', md: '90vh' },
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'var(--bg)',
        }}
      >
        {/* Particles */}
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
        />

        {/* Blobs */}
        <Box className="blob-container" aria-hidden="true">
          <Box className="blob blob-coral" />
          <Box className="blob blob-indigo" />
          <Box className="blob blob-cyan" />
        </Box>

        {/* Dot grid */}
        <Box className="dot-grid" aria-hidden="true" sx={{ zIndex: 0, opacity: 0.6 }} />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 6, md: 4 } }}>
          <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }} component="div">

            {/* ── Left: Main text ── */}
            <Grid size={{ xs: 12, md: 7 }}>

              {/* Status badge */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  px: 2,
                  py: 0.75,
                  borderRadius: '6px',
                  border: '1px solid rgba(255,77,109,0.25)',
                  background: 'rgba(255,77,109,0.06)',
                  mb: 4,
                  fontSize: '0.75rem',
                  fontFamily: '"Fira Code", monospace',
                  color: '#FF4D6D',
                  letterSpacing: '0.04em',
                }}
              >
                <Box className="status-dot" />
                Open to Senior Architect &amp; Lead Roles
              </Box>

              {/* Name */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3rem', sm: '4rem', md: '5.5rem' },
                  fontWeight: 700,
                  mb: 2,
                  lineHeight: 0.95,
                  color: 'var(--text-primary)',
                }}
              >
                <ScrambleText text="Purvanshu" />
                <br />
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #FF4D6D 0%, #6C63FF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Kamdar
                </Box>
              </Typography>

              {/* Typewriter role */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 4,
                  minHeight: 48,
                }}
              >
                <Box
                  component="span"
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: { xs: '1rem', md: '1.25rem' },
                    color: 'rgba(242,242,255,0.35)',
                    mr: 0.5,
                  }}
                >
                  &gt;
                </Box>
                <Typography
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    color: '#FF4D6D',
                    fontWeight: 500,
                  }}
                >
                  {role}
                </Typography>
                <Box className="typewriter-cursor" />
              </Box>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  color: 'var(--text-muted)',
                  fontSize: { xs: '1rem', md: '1.05rem' },
                  maxWidth: 580,
                  mb: 5,
                  lineHeight: 1.8,
                }}
              >
                12+ years crafting enterprise-grade UIs at{' '}
                <Box component="span" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>Citicorp (Citi TTS)</Box>,{' '}
                <Box component="span" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>Morgan Stanley via TCS</Box>, and{' '}
                <Box component="span" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>Sterlite Technologies</Box>.
                {' '}Specialising in React &amp; Angular architecture, design systems, and AI-augmented development.
              </Typography>

              {/* CTAs */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box
                  component={Link}
                  href="/projects"
                  aria-label="View Purvanshu's case studies"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.5,
                    px: 3.5,
                    py: 1.5,
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                    color: '#fff',
                    fontFamily: '"Satoshi", sans-serif',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    boxShadow: '0 4px 24px rgba(255,77,109,0.4)',
                    transition: 'all 0.18s ease',
                    '&:hover': {
                      boxShadow: '0 8px 32px rgba(255,77,109,0.55)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  View Case Studies
                  <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </Box>

                <Box
                  component="a"
                  href="https://linkedin.com/in/purvanshu"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on LinkedIn"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.5,
                    px: 3.5,
                    py: 1.5,
                    borderRadius: '8px',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    fontFamily: '"Satoshi", sans-serif',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    border: '1px solid rgba(255,255,255,0.12)',
                    transition: 'all 0.18s ease',
                    '&:hover': {
                      borderColor: '#FF4D6D',
                      color: '#FF4D6D',
                      boxShadow: '0 0 20px rgba(255,77,109,0.15)',
                    },
                  }}
                >
                  LinkedIn Profile
                  <OpenInNewIcon sx={{ fontSize: 16 }} />
                </Box>
              </Box>
            </Grid>

            {/* ── Right: Code snippet card ── */}
            <Grid size={{ xs: 12, md: 5 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  background: '#0d0d1e',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  p: '0',
                  overflow: 'hidden',
                  boxShadow: '0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,77,109,0.1)',
                  position: 'relative',
                }}
              >
                {/* Window chrome */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 1.5,
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(255,255,255,0.02)',
                  }}
                >
                  {['#FF5F57', '#FFBD2E', '#28C840'].map((c, i) => (
                    <Box key={i} sx={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
                  ))}
                  <Box sx={{ ml: 1.5, fontFamily: '"Fira Code", monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)' }}>
                    architect.ts
                  </Box>
                </Box>

                {/* Code body */}
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    p: 3,
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.8rem',
                    lineHeight: 2,
                    overflow: 'hidden',
                  }}
                >
                  <Box component="span" sx={{ color: '#6C63FF' }}>const </Box>
                  <Box component="span" sx={{ color: '#FF4D6D' }}>architect</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}> = {'{'}</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>{'  '}name</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>: </Box>
                  <Box component="span" sx={{ color: '#00F5D4' }}>&quot;Purvanshu Kamdar&quot;</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>{'  '}role</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>: </Box>
                  <Box component="span" sx={{ color: '#00F5D4' }}>&quot;AVP - UI @ Citi&quot;</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>{'  '}exp</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>: </Box>
                  <Box component="span" sx={{ color: '#FFB347' }}>12</Box>
                  <Box component="span" sx={{ color: 'rgba(127,140,173,0.6)' }}>,  {'//'} years</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>{'  '}stack</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>: [</Box>{'\n'}
                  <Box component="span" sx={{ color: '#00F5D4' }}>{'    '}&quot;React&quot;</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>, </Box>
                  <Box component="span" sx={{ color: '#00F5D4' }}>&quot;Angular&quot;</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: '#00F5D4' }}>{'    '}&quot;TypeScript&quot;</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>, </Box>
                  <Box component="span" sx={{ color: '#00F5D4' }}>&quot;GenAI&quot;</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>{'  '}],</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>{'  '}awards</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>: </Box>
                  <Box component="span" sx={{ color: '#FFB347' }}>3</Box>
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.5)' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: 'rgba(242,242,255,0.3)' }}>{'}'}</Box>
                </Box>

                {/* Glow accent */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -40,
                    right: -40,
                    width: 180,
                    height: 180,
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255,77,109,0.15), transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>

        {/* Scroll hint */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 36,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 1,
            opacity: 0.35,
            animation: 'scrollHint 2.4s ease-in-out infinite',
            '@keyframes scrollHint': {
              '0%, 100%': { transform: 'translateX(-50%) translateY(0)', opacity: 0.35 },
              '50%':       { transform: 'translateX(-50%) translateY(6px)', opacity: 0.6 },
            },
          }}
          aria-hidden="true"
        >
          <Box
            sx={{
              width: 22,
              height: 36,
              borderRadius: '11px',
              border: '1px solid rgba(255,255,255,0.25)',
              display: 'flex',
              justifyContent: 'center',
              pt: 1,
            }}
          >
            <Box
              sx={{
                width: 3,
                height: 8,
                borderRadius: '2px',
                background: '#FF4D6D',
                animation: 'scrollDot 2.4s ease-in-out infinite',
                '@keyframes scrollDot': {
                  '0%, 100%': { transform: 'translateY(0)', opacity: 0.8 },
                  '50%':       { transform: 'translateY(8px)', opacity: 0.2 },
                },
              }}
            />
          </Box>
        </Box>
      </Box>

      {/* ════════════════════════════════════
          STATS
      ════════════════════════════════════ */}
      <Box
        sx={{
          py: { xs: 8, md: 10 },
          background: 'var(--bg-surface)',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={0} component="div">
            {stats.map((stat, i) => (
              <Grid
                size={{ xs: 6, md: 3 }}
                key={i}
                sx={{
                  p: { xs: 3, md: 5 },
                  borderRight: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  borderBottom: { xs: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none', md: 'none' },
                  textAlign: 'center',
                  position: 'relative',
                  cursor: 'default',
                  transition: 'background 0.3s ease',
                  '&:hover': { background: 'rgba(255,77,109,0.03)' },
                  '&:hover .stat-outline': { color: 'var(--coral)', WebkitTextStroke: '0px transparent' },
                }}
              >
                {/* number */}
                <Box className="stat-outline">
                  <AnimatedCounter target={stat.value} />
                </Box>
                <Typography
                  sx={{
                    color: 'var(--text-primary)',
                    fontFamily: '"Clash Display", sans-serif',
                    fontWeight: 600,
                    fontSize: { xs: '0.85rem', md: '1rem' },
                    mt: 1,
                    mb: 0.5,
                  }}
                >
                  {stat.label}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.7rem',
                    color: 'var(--text-dim)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {stat.sub}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ════════════════════════════════════
          WHAT I BUILD
      ════════════════════════════════════ */}
      <Box sx={{ py: { xs: 8, md: 14 }, background: 'var(--bg)' }}>
        <Container maxWidth="lg">
          {/* Section header */}
          <Box sx={{ mb: { xs: 6, md: 10 } }}>
            <Box className="section-label" sx={{ mb: 2.5 }}>
              Expertise
            </Box>
            <Grid container spacing={4} sx={{ alignItems: 'flex-end' }} component="div">
              <Grid size={{ xs: 12, md: 7 }}>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '3.5rem' },
                    color: 'var(--text-primary)',
                    lineHeight: 1.05,
                  }}
                >
                  What I Build{' '}
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(135deg, #FF4D6D, #6C63FF)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    &amp; Lead
                  </Box>
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 5 }}>
                <Typography
                  sx={{
                    color: 'var(--text-muted)',
                    fontSize: '0.95rem',
                    lineHeight: 1.75,
                    borderLeft: '2px solid rgba(255,77,109,0.3)',
                    pl: 2.5,
                  }}
                >
                  From component libraries to full-scale migrations — I architect, build, and lead teams that ship.
                </Typography>
              </Grid>
            </Grid>
          </Box>

          {/* Cards */}
          <Grid container spacing={2} component="div">
            {expertise.map((item, i) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
                <Box
                  className="glass-card"
                  sx={{
                    p: 3.5,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    cursor: 'default',
                    borderLeft: `3px solid ${item.accent} !important`,
                  }}
                >
                  {/* Tag number */}
                  <Box
                    sx={{
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.68rem',
                      color: item.accent,
                      letterSpacing: '0.1em',
                      opacity: 0.7,
                    }}
                  >
                    {item.tag}
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      color: 'var(--text-primary)',
                      fontFamily: '"Clash Display", sans-serif',
                      fontWeight: 600,
                      fontSize: '1.1rem',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: 'var(--text-muted)',
                      fontSize: '0.88rem',
                      lineHeight: 1.75,
                      flexGrow: 1,
                    }}
                  >
                    {item.desc}
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                    {item.tags.map((t) => (
                      <Box
                        key={t}
                        component="span"
                        sx={{
                          display: 'inline-flex',
                          px: 1.25,
                          py: 0.4,
                          borderRadius: '4px',
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.68rem',
                          background: `${item.accent}12`,
                          color: item.accent,
                          border: `1px solid ${item.accent}28`,
                          transition: 'all 0.18s ease',
                          '&:hover': {
                            background: `${item.accent}22`,
                            border: `1px solid ${item.accent}55`,
                          },
                        }}
                      >
                        {t}
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ════════════════════════════════════
          TECH MARQUEE
      ════════════════════════════════════ */}
      <Box
        sx={{
          py: { xs: 5, md: 6 },
          background: 'var(--bg-surface)',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {/* Label */}
        <Container maxWidth="lg" sx={{ mb: 4 }}>
          <Box className="section-label">Technology Stack</Box>
        </Container>

        {/* Row 1 — left scroll */}
        <Box sx={{ overflow: 'hidden', mb: 1 }}>
          <Box className="marquee-track">
            {marqueeItems.map((tech, i) => (
              <Box
                key={i}
                className="marquee-item"
                sx={{ '&:hover': { color: tech.color } }}
              >
                <Box
                  className="marquee-dot"
                  sx={{ background: tech.color, boxShadow: `0 0 6px ${tech.color}66` }}
                />
                {tech.name}
              </Box>
            ))}
          </Box>
        </Box>

        {/* Row 2 — right scroll */}
        <Box sx={{ overflow: 'hidden' }}>
          <Box className="marquee-track marquee-track-reverse">
            {[...marqueeItems].reverse().map((tech, i) => (
              <Box
                key={i}
                className="marquee-item"
                sx={{ '&:hover': { color: tech.color } }}
              >
                <Box
                  className="marquee-dot"
                  sx={{ background: tech.color, boxShadow: `0 0 6px ${tech.color}66` }}
                />
                {tech.name}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ════════════════════════════════════
          CTA
      ════════════════════════════════════ */}
      <Box
        sx={{
          py: { xs: 10, md: 16 },
          position: 'relative',
          overflow: 'hidden',
          background: 'var(--bg)',
        }}
      >
        {/* Mesh gradient bg */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(at 25% 40%, rgba(255,77,109,0.14) 0px, transparent 55%),
              radial-gradient(at 75% 60%, rgba(108,99,255,0.14) 0px, transparent 55%),
              radial-gradient(at 50% 10%, rgba(0,245,212,0.07) 0px, transparent 45%)
            `,
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />

        {/* Grid overlay */}
        <Box className="grid-overlay" aria-hidden="true" sx={{ opacity: 0.4 }} />

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          {/* Overline */}
          <Box className="section-label" sx={{ justifyContent: 'center', mb: 4 }}>
            Let&apos;s collaborate
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', sm: '3rem', md: '4rem' },
              color: 'var(--text-primary)',
              mb: 3,
              lineHeight: 1.05,
            }}
          >
            Looking for a{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #FF4D6D, #6C63FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Senior UI Leader?
            </Box>
          </Typography>

          <Typography
            sx={{
              color: 'var(--text-muted)',
              fontSize: { xs: '1rem', md: '1.1rem' },
              maxWidth: 520,
              mx: 'auto',
              mb: 6,
              lineHeight: 1.8,
            }}
          >
            Whether you need to architect a product from scratch, modernise legacy frontend, or scale a UI team — let&apos;s talk.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box
              component={Link}
              href="/contact"
              aria-label="Get in touch with Purvanshu"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                px: 4,
                py: 1.75,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                color: '#fff',
                fontFamily: '"Satoshi", sans-serif',
                fontWeight: 600,
                fontSize: '1rem',
                textDecoration: 'none',
                boxShadow: '0 4px 28px rgba(255,77,109,0.45)',
                transition: 'all 0.18s ease',
                '&:hover': {
                  boxShadow: '0 8px 40px rgba(255,77,109,0.6)',
                  transform: 'translateY(-3px)',
                },
              }}
            >
              Get in Touch
              <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </Box>

            <Box
              component={Link}
              href="/experience"
              aria-label="View Purvanshu's experience"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                px: 4,
                py: 1.75,
                borderRadius: '10px',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontFamily: '"Satoshi", sans-serif',
                fontWeight: 600,
                fontSize: '1rem',
                textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.12)',
                transition: 'all 0.18s ease',
                '&:hover': {
                  borderColor: '#FF4D6D',
                  color: '#FF4D6D',
                  boxShadow: '0 0 24px rgba(255,77,109,0.15)',
                },
              }}
            >
              View Experience
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

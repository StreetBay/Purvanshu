"use client";

import { Box, Container, Typography, Button, Grid, Chip } from '@mui/material';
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
  { value: '3', label: 'Global Enterprises', sub: 'Citi · TCS · STL' },
  { value: '30+', label: 'Modules Delivered', sub: 'Zero-downtime' },
  { value: '3×', label: 'Award Winner', sub: 'Excellence Awards' },
];

const techStack = [
  { name: 'React', color: '#61DAFB' },
  { name: 'Angular', color: '#DD0031' },
  { name: 'TypeScript', color: '#3178C6' },
  { name: 'Next.js', color: '#ffffff' },
  { name: 'RxJS', color: '#B7178C' },
  { name: 'Ag-Grid', color: '#FF7043' },
  { name: 'Node.js', color: '#68A063' },
  { name: 'WebSockets', color: '#B388FF' },
  { name: 'Vitest', color: '#6E9F18' },
  { name: 'Docker', color: '#2496ED' },
  { name: 'Jenkins', color: '#D33833' },
  { name: 'GitHub Copilot', color: '#B388FF' },
];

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

function AnimatedCounter({ target }: { target: string }) {
  const [count, setCount] = useState(target);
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
        const duration = 1200;
        const steps = 40;
        const step = num / steps;
        const interval = duration / steps;
        const timer = setInterval(() => {
          start += step;
          if (start >= num) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start) + suffix);
        }, interval);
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

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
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
        ctx.fillStyle = `rgba(179,136,255,${p.alpha})`;
        ctx.fill();
      });
      // Draw lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(103,80,164,${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', handleResize); };
  }, []);

  return (
    <Box>
      {/* ===== HERO ===== */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: '92vh', md: '88vh' },
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #0D0D1A 0%, #1A1033 50%, #0D0D1A 100%)',
        }}
      >
        {/* Animated canvas particles */}
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        />
        {/* Blob backgrounds */}
        <Box className="blob-container" aria-hidden="true">
          <Box className="blob blob-1" />
          <Box className="blob blob-2" />
          <Box className="blob blob-3" />
        </Box>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 6, md: 4 } }}>
          <Grid container spacing={4} component="div">
            <Grid size={{ xs: 12, md: 8 }}>
              {/* Status badge */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.75,
                  borderRadius: '100px',
                  border: '1px solid rgba(103,80,164,0.4)',
                  background: 'rgba(103,80,164,0.1)',
                  mb: 3,
                  fontSize: '0.82rem',
                  fontFamily: '"JetBrains Mono", monospace',
                  color: '#B388FF',
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: '#4CAF50',
                    boxShadow: '0 0 8px #4CAF50',
                    animation: 'cursorBlink 2s ease-in-out infinite',
                  }}
                />
                Open to Senior Architect & Lead Roles
              </Box>

              {/* Main headline */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.6rem', sm: '3.5rem', md: '5rem' },
                  fontWeight: 800,
                  mb: 2,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: '#E6E1E5',
                }}
              >
                Purvanshu
                <br />
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Kamdar
                </Box>
              </Typography>

              {/* Typewriter */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 4,
                  minHeight: 48,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: { xs: '1.1rem', md: '1.4rem' },
                    color: '#938F99',
                    fontWeight: 400,
                  }}
                >
                  &gt;&nbsp;
                  <Box component="span" sx={{ color: '#B388FF', fontWeight: 600 }}>
                    {role}
                  </Box>
                  <Box
                    component="span"
                    className="typewriter-cursor"
                    sx={{ ml: 0.5 }}
                  />
                </Typography>
              </Box>

              <Typography
                variant="body1"
                sx={{
                  color: '#938F99',
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  maxWidth: 620,
                  mb: 5,
                  lineHeight: 1.75,
                }}
              >
                12+ years crafting enterprise-grade UIs at{' '}
                <Box component="span" sx={{ color: '#B388FF', fontWeight: 600 }}>Citicorp (Citi TTS)</Box>,{' '}
                <Box component="span" sx={{ color: '#B388FF', fontWeight: 600 }}>Morgan Stanley via TCS</Box>, and{' '}
                <Box component="span" sx={{ color: '#B388FF', fontWeight: 600 }}>Sterlite Technologies</Box>.
                Specialising in React & Angular architecture, design systems, and AI-augmented development.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/projects"
                  endIcon={<ArrowForwardIcon />}
                  aria-label="View Purvanshu's case studies"
                  sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
                >
                  View Case Studies
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  component="a"
                  href="https://linkedin.com/in/purvanshu"
                  target="_blank"
                  rel="noopener noreferrer"
                  endIcon={<OpenInNewIcon fontSize="small" />}
                  aria-label="Connect on LinkedIn"
                  sx={{ px: 4, py: 1.5, fontSize: '1rem' }}
                >
                  LinkedIn Profile
                </Button>
              </Box>
            </Grid>

            {/* Right side floating code card */}
            <Grid size={{ xs: 12, md: 4 }} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                sx={{
                  background: 'rgba(20,18,28,0.9)',
                  border: '1px solid rgba(103,80,164,0.3)',
                  borderRadius: '20px',
                  p: 3,
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '0.82rem',
                  lineHeight: 1.9,
                  boxShadow: '0 0 60px rgba(103,80,164,0.2)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                  {['#FF5F57', '#FFBD2E', '#28C840'].map((c, i) => (
                    <Box key={i} sx={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
                  ))}
                </Box>
                <Box component="pre" sx={{ m: 0, color: '#938F99', fontSize: '0.78rem' }}>
                  <Box component="span" sx={{ color: '#6699CC' }}>const </Box>
                  <Box component="span" sx={{ color: '#B388FF' }}>architect</Box>
                  <Box component="span" sx={{ color: '#E6E1E5' }}> = {'{'}</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'  '}name</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>: </Box>
                  <Box component="span" sx={{ color: '#98C379' }}>"Purvanshu Kamdar"</Box>
                  <Box component="span" sx={{ color: '#E6E1E5' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'  '}role</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>: </Box>
                  <Box component="span" sx={{ color: '#98C379' }}>"AVP - UI @ Citi"</Box>
                  <Box component="span" sx={{ color: '#E6E1E5' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'  '}exp</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>: </Box>
                  <Box component="span" sx={{ color: '#D19A66' }}>12</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>,  </Box>
                  <Box component="span" sx={{ color: '#5C6370' }}>// years</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'  '}stack</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>: [</Box>{'\n'}
                  <Box component="span" sx={{ color: '#98C379' }}>{'    '}"React"</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>, </Box>
                  <Box component="span" sx={{ color: '#98C379' }}>"Angular"</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: '#98C379' }}>{'    '}"TypeScript"</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>, </Box>
                  <Box component="span" sx={{ color: '#98C379' }}>"GenAI"</Box>{'\n'}
                  <Box component="span" sx={{ color: '#938F99' }}>{'  '}],</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'  '}awards</Box>
                  <Box component="span" sx={{ color: '#938F99' }}>: </Box>
                  <Box component="span" sx={{ color: '#D19A66' }}>3</Box>
                  <Box component="span" sx={{ color: '#E6E1E5' }}>,</Box>{'\n'}
                  <Box component="span" sx={{ color: '#E6E1E5' }}>{'}'}</Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ===== STATS ===== */}
      <Box sx={{ py: { xs: 6, md: 8 }, background: '#0D0D1A' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} component="div">
            {stats.map((stat, i) => (
              <Grid size={{ xs: 6, md: 3 }} key={i}>
                <Box
                  className="glass-card stat-card"
                  sx={{ p: 3, textAlign: 'center', cursor: 'default' }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"Space Grotesk", sans-serif',
                      fontWeight: 800,
                      fontSize: { xs: '2rem', md: '2.8rem' },
                      background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      lineHeight: 1,
                      mb: 0.5,
                    }}
                  >
                    <AnimatedCounter target={stat.value} />
                  </Typography>
                  <Typography sx={{ color: '#E6E1E5', fontWeight: 600, fontSize: '0.9rem', mb: 0.25 }}>
                    {stat.label}
                  </Typography>
                  <Typography sx={{ color: '#938F99', fontSize: '0.78rem', fontFamily: '"JetBrains Mono", monospace' }}>
                    {stat.sub}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===== WHAT I DO ===== */}
      <Box sx={{ py: { xs: 6, md: 10 }, background: 'linear-gradient(180deg, #0D0D1A, #120D22)' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography
              variant="overline"
              sx={{ color: '#6750A4', letterSpacing: '0.2em', mb: 1, display: 'block' }}
            >
              Expertise
            </Typography>
            <Typography variant="h2" sx={{ color: '#E6E1E5', mb: 2, fontSize: { xs: '1.9rem', md: '2.8rem' } }}>
              What I Build &amp;{' '}
              <Box component="span" sx={{ background: 'linear-gradient(135deg, #6750A4, #B388FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Lead
              </Box>
            </Typography>
            <Typography sx={{ color: '#938F99', maxWidth: 560, mx: 'auto', fontSize: '1rem' }}>
              From component libraries to full-scale migrations — I architect, build, and lead teams that ship.
            </Typography>
          </Box>

          <Grid container spacing={3} component="div">
            {[
              {
                emoji: '⚛️',
                title: 'React Architecture',
                desc: 'Scalable component hierarchies, state management (Redux/Zustand/Context), performance optimization, and framework migration (Angular → React) with zero downtime.',
                tags: ['React 18', 'Next.js', 'Redux', 'Vite'],
              },
              {
                emoji: '🅰️',
                title: 'Angular Mastery',
                desc: 'Enterprise Angular apps from RxJS-driven reactive patterns to modular architecture. Delivered mission-critical modules for Citi TTS and Morgan Stanley.',
                tags: ['Angular', 'RxJS', 'NgRx', 'AG Grid'],
              },
              {
                emoji: '🧩',
                title: 'Design Systems',
                desc: 'Building and enforcing shared component libraries and design tokens. Ensuring cross-team UI consistency, accessibility (WCAG), and brand fidelity.',
                tags: ['MUI', 'Storybook', 'WCAG', 'Tokens'],
              },
              {
                emoji: '🤖',
                title: 'AI-Augmented Dev',
                desc: 'Integrating GitHub Copilot and GenAI tools into team workflows. Proficient in agentic AI patterns that accelerate delivery cycles by 30%+.',
                tags: ['Copilot', 'GenAI', 'Agentic AI', 'LLMs'],
              },
              {
                emoji: '👥',
                title: 'Team Leadership',
                desc: 'Leading cross-functional agile UI teams. Sprint planning, PR reviews, CI/CD pipeline ownership, mentoring junior engineers, and stakeholder communication.',
                tags: ['Agile', 'Jira', 'Bitbucket', 'Scrum'],
              },
              {
                emoji: '⚡',
                title: 'Performance & Quality',
                desc: 'Core Web Vitals optimization, bundle analysis, Vitest/Jest coverage enforcement, SonarQube quality gates, and Jenkins/Docker CI/CD pipelines.',
                tags: ['Vitest', 'SonarQube', 'Docker', 'Jenkins'],
              },
            ].map((item, i) => (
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
                  }}
                >
                  <Typography sx={{ fontSize: '2rem' }}>{item.emoji}</Typography>
                  <Typography variant="h6" sx={{ color: '#E6E1E5', fontWeight: 700, fontSize: '1.05rem' }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: '#938F99', fontSize: '0.9rem', lineHeight: 1.7, flexGrow: 1 }}>
                    {item.desc}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {item.tags.map((t) => (
                      <Chip
                        key={t}
                        label={t}
                        size="small"
                        sx={{
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '0.72rem',
                          bgcolor: 'rgba(103,80,164,0.1)',
                          color: '#B388FF',
                          border: '1px solid rgba(103,80,164,0.3)',
                          height: 24,
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ===== TECH STACK ===== */}
      <Box sx={{ py: { xs: 6, md: 8 }, background: '#0D0D1A' }}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: '#6750A4', letterSpacing: '0.2em', display: 'block', textAlign: 'center', mb: 4 }}
          >
            Technology Stack
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, justifyContent: 'center' }}>
            {techStack.map((tech) => (
              <Box
                key={tech.name}
                className="skill-chip"
                component="span"
                sx={{
                  '&:hover': { borderColor: tech.color, color: tech.color, boxShadow: `0 0 16px ${tech.color}44` },
                }}
              >
                {tech.name}
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ===== CTA ===== */}
      <Box sx={{ py: { xs: 8, md: 12 }, background: 'linear-gradient(135deg, #1A1033, #0D0D1A)' }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography
            variant="h2"
            sx={{
              color: '#E6E1E5',
              mb: 2,
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 800,
            }}
          >
            Looking for a{' '}
            <Box component="span" sx={{ background: 'linear-gradient(135deg, #6750A4, #B388FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Senior UI Leader?
            </Box>
          </Typography>
          <Typography sx={{ color: '#938F99', mb: 5, fontSize: '1.05rem', maxWidth: 520, mx: 'auto' }}>
            Whether you need to architect a product from scratch, modernise legacy frontend, or scale a UI team — let&apos;s talk.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/contact"
              aria-label="Get in touch with Purvanshu"
              sx={{ px: 5, py: 1.5, fontSize: '1.05rem' }}
            >
              Get in Touch
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/experience"
              aria-label="View Purvanshu's experience"
              sx={{ px: 5, py: 1.5, fontSize: '1.05rem' }}
            >
              View Experience
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

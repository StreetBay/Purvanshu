"use client";

import { Box, Container, Typography, Grid, Button } from '@mui/material';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const caseStudies = [
  {
    emoji: '🏦',
    domain: 'BFSI · Fintech',
    client: 'Citicorp (Citi TTS)',
    title: 'Angular → React Platform Migration',
    subtitle: 'Treasury & Trade Solutions — Global Enterprise Scale',
    overview:
      'Spearheaded the architectural migration of Citi\'s Treasury & Trade Solutions (TTS) platform from Angular to React — a globally critical financial product used by thousands of analysts to manage high-value securities, forecasting, and international trade flows.',
    challenge:
      'The legacy Angular codebase had accumulated significant technical debt across distributed teams in multiple geographies. The migration needed to happen with zero downtime on a live, business-critical financial platform.',
    impact: [
      'Delivered Securities, Forecasting, AV, Payment, HVC, ALT, and Blinkey modules with no production outages.',
      'Enforced UI consistency and WCAG accessibility across all modules via Citi\'s enterprise design system library.',
      'Integrated WebSockets for real-time data streaming across financial dashboards.',
      'Adopted GitHub Copilot and internal GenAI tools — boosted team velocity by 30%.',
      'Received the Citi Gratitude Award for outstanding delivery leadership.',
    ],
    tech: ['React 18', 'TypeScript', 'Ag-Grid', 'WebSockets', 'Vitest', 'Vite', 'Docker', 'Jenkins', 'GitHub Copilot'],
    accentColor: '#FF4D6D',
    year: '2022 – Present',
    index: '01',
  },
  {
    emoji: '📈',
    domain: 'Financial Advisory',
    client: 'Morgan Stanley via TCS',
    title: 'Financial Advisory Suite — Full UI Architecture',
    subtitle: 'Enterprise Angular App for Wealth Management Advisors',
    overview:
      'Led the complete frontend architecture and delivery of Morgan Stanley\'s Financial Advisory product — a comprehensive suite used by hundreds of wealth advisors to analyse portfolios, run repricing simulations, and manage client advisory workflows.',
    challenge:
      'The suite required extremely complex data-intensive UIs — large grids with thousands of rows, multi-step workflows, and advisor-specific guided training flows — all while maintaining enterprise-grade code quality.',
    impact: [
      'Architected Tour-Based Training system that reduced advisor onboarding time by 40%.',
      'Built Repricing Tool and MAV Tool from scratch — custom AG Grid integrations with complex business logic.',
      'Earned multiple formal client appreciation letters for delivery quality and stakeholder engagement.',
      'Awarded Star of the Quarter for exceptional team leadership and delivery management.',
      'Trained internal teams and clients on Angular best practices and framework paradigms.',
    ],
    tech: ['Angular 11+', 'RxJS', 'AG Grid', 'TypeScript', 'JavaScript', 'Jira', 'Agile Scrum'],
    accentColor: '#6C63FF',
    year: '2019 – 2022',
    index: '02',
  },
  {
    emoji: '📡',
    domain: 'Telecom · BSS-OSS',
    client: 'Sterlite Technologies (STL)',
    title: 'MSO Framework — Telecom BSS-OSS Base Product',
    subtitle: 'Multi-Service Operator UI Framework for Global Telecom Clients',
    overview:
      'Sole UI SME responsible for designing and building the MSO (Multi-Service Operator) Angular framework — the foundational UI product that served as the base platform for multiple international telecommunications providers across their Business Support Systems.',
    challenge:
      'Building a highly customisable, white-label UI framework that could support the vastly different needs of multiple telecom clients, each with enormous operational datasets and complex traversal workflows.',
    impact: [
      'Designed the complete MSO framework architecture — modular, extensible, and client-configurable.',
      'Built performant custom Grid, Traversal Engine, and Store Management systems for massive telecom datasets.',
      'Framework deployed across multiple international telecom operators as the core BSS product.',
      'Established UI patterns and documentation that reduced client onboarding from weeks to days.',
      'Received the Spot Award for Excellence for outstanding technical contribution.',
    ],
    tech: ['Angular', 'AngularJS', 'HTML5', 'CSS3', 'JavaScript', 'Telecom BSS-OSS'],
    accentColor: '#FFB347',
    year: '2016 – 2018',
    index: '03',
  },
  {
    emoji: '🏛️',
    domain: 'Government',
    client: 'TCS (Government Projects)',
    title: 'Government Portal Modernisation & CSS Framework',
    subtitle: 'AngularJS Migration & Custom Design System',
    overview:
      'Developed accessible, compliant user interfaces for critical Government domain projects, including building a proprietary CSS framework that standardised the design language across multiple agency applications, and migrating legacy jQuery applications to AngularJS.',
    challenge:
      'Government projects demanded strict accessibility compliance, high reliability, and consistent UX across a fragmented set of legacy systems — all while engaging directly with government clients on requirements.',
    impact: [
      'Created a custom CSS framework adopted across multiple government agency applications.',
      'Migrated multiple legacy jQuery projects to AngularJS — significant performance and maintainability gains.',
      'Directly engaged with government clients for requirements gathering and live solution presentations.',
      'Delivered projects on schedule across a multi-agency portfolio.',
    ],
    tech: ['AngularJS', 'jQuery', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    accentColor: '#00F5D4',
    year: '2014 – 2016',
    index: '04',
  },
];

function RevealBox({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    };
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { show(); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    observer.observe(el);
    const fallback = setTimeout(show, 1200 + delay);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, [delay]);

  return (
    <Box
      ref={ref}
      style={{
        opacity: 0,
        transform: 'translateY(40px)',
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </Box>
  );
}

export default function Projects() {
  return (
    <Box sx={{ minHeight: '100vh', background: 'var(--bg)', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">

        {/* ── Header ── */}
        <RevealBox>
          <Box sx={{ mb: { xs: 8, md: 12 }, maxWidth: 760 }}>
            <Box className="section-label" sx={{ mb: 3 }}>Case Studies</Box>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.4rem', md: '4rem' },
                fontWeight: 700,
                color: 'var(--text-primary)',
                mb: 2.5,
                lineHeight: 1.0,
              }}
            >
              Enterprise UI{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #FF4D6D, #6C63FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Delivered
              </Box>
            </Typography>
            <Typography
              sx={{
                color: 'var(--text-muted)',
                fontSize: '1rem',
                lineHeight: 1.8,
                borderLeft: '2px solid rgba(255,77,109,0.35)',
                pl: 2.5,
              }}
            >
              Real architectural decisions, measurable outcomes, and technical leadership across Banking,
              Financial Advisory, Telecom, and Government — at some of the world&apos;s most demanding organisations.
            </Typography>
          </Box>
        </RevealBox>

        {/* ── Case Studies ── */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 5, md: 6 } }}>
          {caseStudies.map((study, idx) => (
            <RevealBox key={idx} delay={idx * 60}>
              <Box
                className="glass-card"
                sx={{
                  overflow: 'hidden',
                  borderLeft: `3px solid ${study.accentColor} !important`,
                  '&:hover': {
                    borderColor: `${study.accentColor} !important`,
                    boxShadow: `0 0 0 1px ${study.accentColor}22, 0 32px 64px rgba(0,0,0,0.45)`,
                  },
                }}
              >
                <Grid container component="div">
                  {/* ── Left panel ── */}
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box
                      sx={{
                        p: { xs: 3, md: 4 },
                        height: '100%',
                        background: `linear-gradient(135deg, ${study.accentColor}0d, ${study.accentColor}04)`,
                        borderRight: { md: `1px solid rgba(255,255,255,0.05)` },
                        borderBottom: { xs: '1px solid rgba(255,255,255,0.05)', md: 'none' },
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5,
                        position: 'relative',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Big index number background */}
                      <Box
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          top: -10,
                          right: -8,
                          fontFamily: '"Clash Display", sans-serif',
                          fontWeight: 700,
                          fontSize: '7rem',
                          lineHeight: 1,
                          color: study.accentColor,
                          opacity: 0.06,
                          letterSpacing: '-0.05em',
                          userSelect: 'none',
                          pointerEvents: 'none',
                        }}
                      >
                        {study.index}
                      </Box>

                      {/* Emoji */}
                      <Box sx={{ fontSize: '2.5rem', lineHeight: 1 }}>{study.emoji}</Box>

                      {/* Domain chip */}
                      <Box>
                        <Box
                          component="span"
                          sx={{
                            display: 'inline-flex',
                            px: 1.25,
                            py: 0.4,
                            borderRadius: '5px',
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.68rem',
                            background: `${study.accentColor}14`,
                            color: study.accentColor,
                            border: `1px solid ${study.accentColor}30`,
                            mb: 1.5,
                          }}
                        >
                          {study.domain}
                        </Box>
                        <Typography
                          sx={{
                            color: 'var(--text-muted)',
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.72rem',
                            mb: 0.5,
                          }}
                        >
                          {study.client}
                        </Typography>
                        <Typography
                          sx={{
                            color: 'var(--text-dim)',
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.68rem',
                          }}
                        >
                          {study.year}
                        </Typography>
                      </Box>

                      <Typography
                        variant="h5"
                        sx={{
                          color: 'var(--text-primary)',
                          fontFamily: '"Clash Display", sans-serif',
                          fontWeight: 600,
                          fontSize: { xs: '1.1rem', md: '1.2rem' },
                          lineHeight: 1.25,
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {study.title}
                      </Typography>

                      <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.6 }}>
                        {study.subtitle}
                      </Typography>
                    </Box>
                  </Grid>

                  {/* ── Right content ── */}
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Box sx={{ p: { xs: 3, md: 4 } }}>
                      {/* Overview */}
                      <Box
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: study.accentColor,
                          mb: 1,
                        }}
                      >
                        // Overview
                      </Box>
                      <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8, mb: 3 }}>
                        {study.overview}
                      </Typography>

                      {/* Challenge */}
                      <Box
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: study.accentColor,
                          mb: 1,
                        }}
                      >
                        // The Challenge
                      </Box>
                      <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8, mb: 3 }}>
                        {study.challenge}
                      </Typography>

                      {/* Impact */}
                      <Box
                        sx={{
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: study.accentColor,
                          mb: 1.5,
                        }}
                      >
                        // Impact &amp; Outcomes
                      </Box>
                      <Box sx={{ mb: 3 }}>
                        {study.impact.map((point, pi) => (
                          <Box
                            key={pi}
                            sx={{
                              display: 'flex',
                              gap: 1.5,
                              mb: 1.25,
                              '&:last-child': { mb: 0 },
                            }}
                          >
                            <Box
                              component="span"
                              sx={{
                                color: study.accentColor,
                                flexShrink: 0,
                                fontSize: '0.85rem',
                                mt: '3px',
                                lineHeight: 1.6,
                                fontWeight: 700,
                              }}
                            >
                              ✦
                            </Box>
                            <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.75 }}>
                              {point}
                            </Typography>
                          </Box>
                        ))}
                      </Box>

                      {/* Tech tags */}
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                        {study.tech.map((t) => (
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
                              background: 'rgba(0,245,212,0.07)',
                              color: '#00F5D4',
                              border: '1px solid rgba(0,245,212,0.18)',
                              transition: 'all 0.18s ease',
                              '&:hover': {
                                background: 'rgba(0,245,212,0.14)',
                                border: '1px solid rgba(0,245,212,0.38)',
                              },
                            }}
                          >
                            {t}
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </RevealBox>
          ))}
        </Box>

        {/* ── CTA ── */}
        <RevealBox delay={100}>
          <Box
            sx={{
              mt: { xs: 10, md: 14 },
              p: { xs: 4, md: 6 },
              borderRadius: '20px',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              background: 'var(--bg-surface)',
              border: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {/* Mesh glow */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: `
                  radial-gradient(at 20% 50%, rgba(255,77,109,0.1) 0px, transparent 60%),
                  radial-gradient(at 80% 50%, rgba(108,99,255,0.1) 0px, transparent 60%)
                `,
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Box className="section-label" sx={{ justifyContent: 'center', mb: 3 }}>
                Let&apos;s talk
              </Box>
              <Typography
                variant="h4"
                sx={{
                  color: 'var(--text-primary)',
                  fontFamily: '"Clash Display", sans-serif',
                  fontWeight: 700,
                  fontSize: { xs: '1.8rem', md: '2.4rem' },
                  mb: 2,
                  letterSpacing: '-0.02em',
                }}
              >
                Want to See More?
              </Typography>
              <Typography sx={{ color: 'var(--text-muted)', mb: 4.5, maxWidth: 480, mx: 'auto', fontSize: '0.95rem', lineHeight: 1.75 }}>
                These are highlights from 12+ years of enterprise delivery. I&apos;m happy to discuss specific
                projects, architecture decisions, or technical challenges in detail.
              </Typography>
              <Button
                variant="contained"
                size="large"
                component={Link}
                href="/contact"
                aria-label="Get in touch to discuss case studies"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 5, py: 1.5, fontSize: '0.95rem' }}
              >
                Let&apos;s Discuss Your Project
              </Button>
            </Box>
          </Box>
        </RevealBox>
      </Container>
    </Box>
  );
}

"use client";

import { Box, Container, Typography, Chip, Grid, Button } from '@mui/material';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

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
      '✦  Delivered Securities, Forecasting, AV, Payment, HVC, ALT, and Blinkey modules with no production outages.',
      '✦  Enforced UI consistency and WCAG accessibility across all modules via Citi\'s enterprise design system library.',
      '✦  Integrated WebSockets for real-time data streaming across financial dashboards.',
      '✦  Adopted GitHub Copilot and internal GenAI tools — boosted team velocity by 30%.',
      '✦  Received the Citi Gratitude Award for outstanding delivery leadership.',
    ],
    tech: ['React 18', 'TypeScript', 'Ag-Grid', 'WebSockets', 'Vitest', 'Vite', 'Docker', 'Jenkins', 'GitHub Copilot'],
    color: '#4CAF50',
    year: '2022 – Present',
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
      '✦  Architected Tour-Based Training system that reduced advisor onboarding time by 40%.',
      '✦  Built Repricing Tool and MAV Tool from scratch — custom AG Grid integrations with complex business logic.',
      '✦  Earned multiple formal client appreciation letters for delivery quality and stakeholder engagement.',
      '✦  Awarded Star of the Quarter for exceptional team leadership and delivery management.',
      '✦  Trained internal teams and clients on Angular best practices and framework paradigms.',
    ],
    tech: ['Angular 11+', 'RxJS', 'AG Grid', 'TypeScript', 'JavaScript', 'Jira', 'Agile Scrum'],
    color: '#2196F3',
    year: '2019 – 2022',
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
      '✦  Designed the complete MSO framework architecture — modular, extensible, and client-configurable.',
      '✦  Built performant custom Grid, Traversal Engine, and Store Management systems for massive telecom datasets.',
      '✦  Framework deployed across multiple international telecom operators as the core BSS product.',
      '✦  Established UI patterns and documentation that reduced client onboarding from weeks to days.',
      '✦  Received the Spot Award for Excellence for outstanding technical contribution.',
    ],
    tech: ['Angular', 'AngularJS', 'HTML5', 'CSS3', 'JavaScript', 'Telecom BSS-OSS'],
    color: '#FF9800',
    year: '2016 – 2018',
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
      '✦  Created a custom CSS framework adopted across multiple government agency applications.',
      '✦  Migrated multiple legacy jQuery projects to AngularJS — significant performance and maintainability gains.',
      '✦  Directly engaged with government clients for requirements gathering and live solution presentations.',
      '✦  Delivered projects on schedule across a multi-agency portfolio.',
    ],
    tech: ['AngularJS', 'jQuery', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    color: '#9C27B0',
    year: '2014 – 2016',
  },
];

const domainColors: Record<string, string> = {
  'BFSI · Fintech': '#4CAF50',
  'Financial Advisory': '#2196F3',
  'Telecom · BSS-OSS': '#FF9800',
  'Government': '#9C27B0',
};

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
      ([entry]) => {
        if (entry.isIntersecting) { show(); observer.disconnect(); }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    // Fallback: show after delay + 1.2s regardless of scroll position
    const fallback = setTimeout(show, 1200 + delay);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, [delay]);

  return (
    <Box
      ref={ref}
      style={{
        opacity: 0,
        transform: 'translateY(40px)',
        transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
    >
      {children}
    </Box>
  );
}


export default function Projects() {
  return (
    <Box sx={{ minHeight: '100vh', background: '#0D0D1A', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 6, md: 10 }, maxWidth: 720 }}>
          <Typography
            variant="overline"
            sx={{ color: '#6750A4', letterSpacing: '0.2em', display: 'block', mb: 1.5 }}
          >
            Case Studies
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.2rem', md: '3.5rem' },
              fontWeight: 800,
              color: '#E6E1E5',
              mb: 2,
            }}
          >
            Enterprise UI{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Delivered
            </Box>
          </Typography>
          <Typography sx={{ color: '#938F99', fontSize: '1rem', lineHeight: 1.7 }}>
            Real architectural decisions, measurable outcomes, and technical leadership across Banking,
            Financial Advisory, Telecom, and Government — at some of the world&apos;s most demanding organisations.
          </Typography>
        </Box>

        {/* Case Studies */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 5, md: 7 } }}>
          {caseStudies.map((study, idx) => (
            <RevealBox key={idx} delay={idx * 60}>
              <Box
                className="glass-card"
                sx={{
                  overflow: 'hidden',
                  border: `1px solid ${study.color}22`,
                  '&:hover': { borderColor: `${study.color}55`, boxShadow: `0 0 40px ${study.color}18` },
                }}
              >
                <Grid container component="div">
                  {/* Left accent panel */}
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box
                      sx={{
                        p: { xs: 3, md: 4 },
                        height: '100%',
                        background: `linear-gradient(135deg, ${study.color}14, ${study.color}06)`,
                        borderRight: { md: `1px solid ${study.color}22` },
                        borderBottom: { xs: `1px solid ${study.color}22`, md: 'none' },
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                      }}
                    >
                      <Typography sx={{ fontSize: '3rem' }}>{study.emoji}</Typography>
                      <Box>
                        <Chip
                          label={study.domain}
                          size="small"
                          sx={{
                            bgcolor: `${study.color}15`,
                            color: study.color,
                            border: `1px solid ${study.color}40`,
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: '0.72rem',
                            mb: 1.5,
                          }}
                        />
                        <Typography
                          sx={{
                            color: '#938F99',
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: '0.78rem',
                            mb: 0.5,
                          }}
                        >
                          {study.client}
                        </Typography>
                        <Typography
                          sx={{
                            color: '#938F99',
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: '0.75rem',
                          }}
                        >
                          {study.year}
                        </Typography>
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          color: '#E6E1E5',
                          fontWeight: 700,
                          fontSize: { xs: '1.1rem', md: '1.25rem' },
                          lineHeight: 1.3,
                        }}
                      >
                        {study.title}
                      </Typography>
                      <Typography sx={{ color: '#938F99', fontSize: '0.82rem' }}>
                        {study.subtitle}
                      </Typography>
                    </Box>
                  </Grid>

                  {/* Right content */}
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Box sx={{ p: { xs: 3, md: 4 } }}>
                      <Typography
                        sx={{
                          color: '#B388FF',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.12em',
                          mb: 1,
                          fontFamily: '"Space Grotesk", sans-serif',
                        }}
                      >
                        Overview
                      </Typography>
                      <Typography sx={{ color: '#938F99', fontSize: '0.92rem', lineHeight: 1.75, mb: 3 }}>
                        {study.overview}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#B388FF',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.12em',
                          mb: 1,
                          fontFamily: '"Space Grotesk", sans-serif',
                        }}
                      >
                        The Challenge
                      </Typography>
                      <Typography sx={{ color: '#938F99', fontSize: '0.92rem', lineHeight: 1.75, mb: 3 }}>
                        {study.challenge}
                      </Typography>

                      <Typography
                        sx={{
                          color: '#B388FF',
                          fontWeight: 600,
                          fontSize: '0.8rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.12em',
                          mb: 1.5,
                          fontFamily: '"Space Grotesk", sans-serif',
                        }}
                      >
                        Impact & Outcomes
                      </Typography>
                      <Box sx={{ mb: 3 }}>
                        {study.impact.map((point, pi) => (
                          <Typography
                            key={pi}
                            sx={{
                              color: '#938F99',
                              fontSize: '0.9rem',
                              lineHeight: 1.7,
                              mb: 0.75,
                              pl: 0,
                            }}
                          >
                            {point}
                          </Typography>
                        ))}
                      </Box>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {study.tech.map((t) => (
                          <Chip
                            key={t}
                            label={t}
                            size="small"
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: '0.72rem',
                              bgcolor: 'rgba(103,80,164,0.08)',
                              color: '#B388FF',
                              border: '1px solid rgba(103,80,164,0.25)',
                              height: 24,
                              '&:hover': { bgcolor: 'rgba(103,80,164,0.2)' },
                              transition: 'all 0.2s ease',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </RevealBox>
          ))}
        </Box>

        {/* CTA */}
        <RevealBox delay={100}>
          <Box
            sx={{
              mt: { xs: 8, md: 12 },
              p: { xs: 4, md: 6 },
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(103,80,164,0.12), rgba(179,136,255,0.06))',
              border: '1px solid rgba(103,80,164,0.25)',
              borderRadius: '24px',
            }}
          >
            <Typography variant="h4" sx={{ color: '#E6E1E5', fontWeight: 700, mb: 2 }}>
              Want to See More?
            </Typography>
            <Typography sx={{ color: '#938F99', mb: 4, maxWidth: 480, mx: 'auto' }}>
              These are highlights from 12+ years of enterprise delivery. I&apos;m happy to discuss specific
              projects, architecture decisions, or technical challenges in detail.
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/contact"
              aria-label="Get in touch to discuss case studies"
              sx={{ px: 5, py: 1.5 }}
            >
              Let&apos;s Discuss Your Project
            </Button>
          </Box>
        </RevealBox>
      </Container>
    </Box>
  );
}

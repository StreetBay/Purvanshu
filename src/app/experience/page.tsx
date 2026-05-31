"use client";

import { Box, Container, Typography, Grid } from '@mui/material';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { useEffect, useRef } from 'react';

const experiences = [
  {
    role: 'Assistant Vice President – UI (AVP)',
    company: 'Citicorp Services India Pvt Ltd (CSIPL)',
    period: 'Nov 2022 – Present',
    domain: 'BFSI · Fintech',
    current: true,
    award: 'Citi Gratitude Award',
    highlights: [
      'Led the Angular → React migration of Citi\'s Treasury & Trade Solutions (TTS) platform — a globally critical financial product handling billions in transactions.',
      'Delivered high-impact Securities and Forecasting modules powered by Ag-Grid, enforcing UI consistency and WCAG accessibility via Citi\'s enterprise design system.',
      'Integrated WebSockets for real-time market data streams; maintained rigorous test coverage with Vitest to eliminate technical debt.',
      'Mentored cross-functional Scrum UI teams; streamlined CI/CD pipelines via Bitbucket, Jenkins, Docker, Vite, and uDeploy.',
      'Pioneered GenAI adoption — integrating GitHub Copilot and Citi\'s internal AI tools to boost team velocity by 30%+.',
    ],
    tech: ['React', 'Angular', 'TypeScript', 'Ag-Grid', 'WebSockets', 'Vitest', 'Vite', 'Docker', 'Jenkins', 'GitHub Copilot', 'GenAI'],
    accentColor: '#FF4D6D',
  },
  {
    role: 'Technology Specialist – UI (Contract via Xoriant)',
    company: 'Citicorp Services India Pvt Ltd (CSIPL)',
    period: 'Feb 2022 – Nov 2022',
    domain: 'BFSI · Fintech',
    current: false,
    award: '',
    highlights: [
      'Joined the pilot team that shaped UI development standards for Citi TTS in a new Angular architecture.',
      'Delivered core TTS Forecasting modules with scalable and maintainable UI architecture from day one.',
      'Collaborated with cross-regional product and backend teams to translate complex financial logic into intuitive interfaces.',
      'Promoted to a direct CSIPL AVP-UI role based on consistently exceptional delivery and cross-team impact.',
    ],
    tech: ['Angular', 'RxJS', 'TypeScript', 'Jira', 'SonarQube', 'Agile'],
    accentColor: '#00F5D4',
  },
  {
    role: 'UI Lead – IT Analyst (Client: Morgan Stanley)',
    company: 'Tata Consultancy Services (TCS)',
    period: 'Jan 2019 – Feb 2022',
    domain: 'Financial Advisory',
    current: false,
    award: 'Star of the Quarter',
    highlights: [
      'Led a cross-functional UI team for Morgan Stanley\'s Financial Advisory Product — managed Jira, sprint delivery, and direct client stakeholder engagement.',
      'Architected and built Tour-Based Training, Repricing Tool, and MAV Tool from scratch using Angular, AG Grid, and RxJS.',
      'Earned multiple client appreciation awards for proactive stakeholder demos, high-quality deliverables, and business-centric UX solutions.',
      'Delivered internal and external training sessions on Angular and modern frontend best practices.',
    ],
    tech: ['Angular', 'RxJS', 'AG Grid', 'JavaScript', 'TypeScript', 'Jira', 'Agile Scrum'],
    accentColor: '#6C63FF',
  },
  {
    role: 'UI SME – Software Engineer',
    company: 'Sterlite Technologies Limited (STL)',
    period: 'Jul 2016 – Dec 2018',
    domain: 'Telecom · BSS-OSS',
    current: false,
    award: 'Spot Award for Excellence',
    highlights: [
      'Served as Subject Matter Expert in Telecom BSS-OSS solutions — sole UI SME shaping the product\'s frontend direction.',
      'Architected the MSO (Multi-Service Operator) framework with Angular — the foundational UI layer deployed across multiple international telecom clients.',
      'Built complex data-handling systems including custom Grid, Traversal Engine, and Store Management.',
      'Led, trained, and mentored UI development teams; delivered multiple product prototypes for enterprise clients.',
    ],
    tech: ['Angular', 'AngularJS', 'HTML5', 'CSS3', 'JavaScript', 'Telecom BSS'],
    accentColor: '#FFB347',
  },
  {
    role: 'UI Developer (Associate via Aargee Staffing)',
    company: 'Tata Consultancy Services (TCS)',
    period: 'Aug 2014 – Jun 2016',
    domain: 'Government',
    current: false,
    award: '',
    highlights: [
      'Built highly accessible user interfaces for Government domain projects with strict compliance requirements.',
      'Created and implemented a proprietary CSS framework that standardised design language across multiple agency applications.',
      'Migrated legacy jQuery projects to AngularJS, significantly improving performance and maintainability.',
      'Engaged directly with government clients for requirements analysis and live solution presentations.',
    ],
    tech: ['JavaScript', 'jQuery', 'AngularJS', 'CSS3', 'HTML5', 'Bootstrap'],
    accentColor: '#00F5D4',
  },
  {
    role: 'Web Developer',
    company: 'Freelance',
    period: 'Jul 2013 – Aug 2014',
    domain: 'Freelance',
    current: false,
    award: '',
    highlights: [
      'Delivered 10+ client projects using HTML5, CSS3, JavaScript, jQuery, and Bootstrap.',
      'Managed end-to-end client communication, requirements analysis, and custom solution delivery.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap'],
    accentColor: '#7F8CAD',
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
      ([entry]) => {
        if (entry.isIntersecting) { show(); observer.disconnect(); }
      },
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
        transform: 'translateY(32px)',
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </Box>
  );
}

export default function Experience() {
  return (
    <Box sx={{ minHeight: '100vh', background: 'var(--bg)', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">

        {/* ── Page header ── */}
        <RevealBox>
          <Box sx={{ mb: { xs: 8, md: 12 }, maxWidth: 760 }}>
            <Box className="section-label" sx={{ mb: 3 }}>Career Journey</Box>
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
              12+ Years of{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #FF4D6D, #6C63FF)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Enterprise UI
              </Box>{' '}
              Excellence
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
              From government portals to global banking platforms — a consistent record of architectural leadership,
              cross-team collaboration, and award-winning delivery across BFSI, Telecom, and Government.
            </Typography>
          </Box>
        </RevealBox>

        {/* ── Timeline ── */}
        <Box sx={{ position: 'relative' }}>
          {/* Vertical rail */}
          <Box
            sx={{
              display: { xs: 'none', sm: 'block' },
              position: 'absolute',
              left: 10,
              top: 10,
              bottom: 0,
              width: 1,
              background: 'linear-gradient(to bottom, #FF4D6D 0%, rgba(255,77,109,0.05) 100%)',
            }}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 5 } }}>
            {experiences.map((exp, idx) => (
              <RevealBox key={idx} delay={idx * 80}>
                <Box sx={{ display: 'flex', gap: { xs: 0, sm: 4 }, alignItems: 'flex-start' }}>

                  {/* Dot */}
                  <Box
                    sx={{
                      display: { xs: 'none', sm: 'flex' },
                      alignItems: 'flex-start',
                      flexShrink: 0,
                      pt: '6px',
                    }}
                  >
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        borderRadius: '50%',
                        border: `2px solid ${exp.accentColor}`,
                        background: exp.current ? exp.accentColor : 'var(--bg)',
                        boxShadow: exp.current
                          ? `0 0 20px ${exp.accentColor}80`
                          : `0 0 8px ${exp.accentColor}44`,
                        ml: '-9px',
                        flexShrink: 0,
                        zIndex: 1,
                        position: 'relative',
                        transition: 'box-shadow 0.3s ease',
                      }}
                    />
                  </Box>

                  {/* Card */}
                  <Box
                    className="glass-card"
                    sx={{
                      flex: 1,
                      p: { xs: 3, md: 4 },
                      borderLeft: `3px solid ${exp.accentColor} !important`,
                      boxShadow: exp.current
                        ? `0 0 0 1px ${exp.accentColor}22, 0 32px 64px rgba(0,0,0,0.35)`
                        : 'none',
                    }}
                  >
                    <Grid container spacing={2} component="div" sx={{ mb: 3 }}>
                      {/* Left: role + company */}
                      <Grid size={{ xs: 12, sm: 8 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 0.75 }}>
                          <Typography
                            variant="h5"
                            sx={{
                              color: 'var(--text-primary)',
                              fontFamily: '"Clash Display", sans-serif',
                              fontWeight: 600,
                              fontSize: { xs: '1rem', md: '1.15rem' },
                              letterSpacing: '-0.01em',
                            }}
                          >
                            {exp.role}
                          </Typography>
                          {exp.current && (
                            <Box
                              sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.75,
                                px: 1.25,
                                py: 0.4,
                                borderRadius: '6px',
                                background: 'rgba(255,77,109,0.1)',
                                border: '1px solid rgba(255,77,109,0.3)',
                                fontFamily: '"Fira Code", monospace',
                                fontSize: '0.65rem',
                                color: '#FF4D6D',
                                letterSpacing: '0.05em',
                              }}
                            >
                              <Box className="status-dot" sx={{ width: '5px !important', height: '5px !important' }} />
                              Current
                            </Box>
                          )}
                        </Box>
                        <Typography
                          sx={{
                            color: exp.accentColor,
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            mb: 0.25,
                          }}
                        >
                          {exp.company}
                        </Typography>
                      </Grid>

                      {/* Right: period + domain */}
                      <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                        <Typography
                          sx={{
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            mb: 1,
                          }}
                        >
                          {exp.period}
                        </Typography>
                        <Box
                          component="span"
                          sx={{
                            display: 'inline-flex',
                            px: 1.25,
                            py: 0.35,
                            borderRadius: '5px',
                            fontFamily: '"Fira Code", monospace',
                            fontSize: '0.68rem',
                            background: `${exp.accentColor}12`,
                            color: exp.accentColor,
                            border: `1px solid ${exp.accentColor}28`,
                          }}
                        >
                          {exp.domain}
                        </Box>
                      </Grid>
                    </Grid>

                    {/* Award */}
                    {exp.award && (
                      <Box className="award-badge" sx={{ mb: 3 }}>
                        <WorkspacePremiumIcon sx={{ fontSize: 14, color: 'var(--amber)' }} />
                        {exp.award}
                      </Box>
                    )}

                    {/* Highlights */}
                    <Box component="ul" sx={{ pl: 0, m: 0, listStyle: 'none', mb: 3 }}>
                      {exp.highlights.map((h, hi) => (
                        <Box
                          component="li"
                          key={hi}
                          sx={{
                            display: 'flex',
                            gap: 1.5,
                            mb: 1.5,
                            '&:last-child': { mb: 0 },
                          }}
                        >
                          <Box
                            component="span"
                            sx={{
                              color: exp.accentColor,
                              fontWeight: 700,
                              flexShrink: 0,
                              fontSize: '0.85rem',
                              mt: '3px',
                              lineHeight: 1.6,
                            }}
                          >
                            ›
                          </Box>
                          <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.75 }}>
                            {h}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {/* Tech tags */}
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {exp.tech.map((t) => (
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
                </Box>
              </RevealBox>
            ))}
          </Box>
        </Box>

        {/* ── Education ── */}
        <RevealBox delay={100}>
          <Box sx={{ mt: { xs: 10, md: 14 } }}>
            <Box className="section-label" sx={{ mb: 4 }}>Education</Box>
            <Box
              className="glass-card"
              sx={{
                p: { xs: 3, md: 4 },
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                flexWrap: 'wrap',
                borderLeft: '3px solid #6C63FF !important',
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #6C63FF, #FF4D6D)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0,
                }}
              >
                🎓
              </Box>
              <Box>
                <Typography
                  sx={{
                    color: 'var(--text-primary)',
                    fontFamily: '"Clash Display", sans-serif',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    mb: 0.5,
                  }}
                >
                  Master of Computer Applications (MCA)
                </Typography>
                <Typography
                  sx={{
                    color: '#6C63FF',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    mb: 0.5,
                  }}
                >
                  Nirma University, Ahmedabad, India
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Fira Code", monospace',
                    fontSize: '0.75rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  2010 – 2013
                </Typography>
              </Box>
            </Box>
          </Box>
        </RevealBox>
      </Container>
    </Box>
  );
}

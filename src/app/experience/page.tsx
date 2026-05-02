"use client";

import { Box, Container, Typography, Chip, Grid } from '@mui/material';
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
  },
];

const domainColors: Record<string, string> = {
  'BFSI · Fintech': '#4CAF50',
  'Financial Advisory': '#2196F3',
  'Telecom · BSS-OSS': '#FF9800',
  'Government': '#9C27B0',
  'Freelance': '#607D8B',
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
    // Fallback: show after 1.2s regardless
    const fallback = setTimeout(show, 1200 + delay);
    return () => { observer.disconnect(); clearTimeout(fallback); };
  }, [delay]);

  return (
    <Box
      ref={ref}
      style={{
        opacity: 0,
        transform: 'translateY(32px)',
        transition: `opacity 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms, transform 0.7s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
      }}
    >
      {children}
    </Box>
  );
}

export default function Experience() {
  return (
    <Box sx={{ minHeight: '100vh', background: '#0D0D1A', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 6, md: 10 }, maxWidth: 720 }}>
          <Typography
            variant="overline"
            sx={{ color: '#6750A4', letterSpacing: '0.2em', display: 'block', mb: 1.5 }}
          >
            Career Journey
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
            12+ Years of{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Enterprise UI
            </Box>{' '}
            Excellence
          </Typography>
          <Typography sx={{ color: '#938F99', fontSize: '1rem', lineHeight: 1.7 }}>
            From government portals to global banking platforms — a consistent record of architectural leadership,
            cross-team collaboration, and award-winning delivery across BFSI, Telecom, and Government.
          </Typography>
        </Box>

        {/* Timeline */}
        <Box sx={{ position: 'relative' }}>
          {/* Vertical line */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 12, md: 20 },
              top: 8,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(to bottom, #6750A4, rgba(103,80,164,0.05))',
              display: { xs: 'none', sm: 'block' },
            }}
          />

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 4, md: 5 } }}>
            {experiences.map((exp, idx) => {
              const dotColor = exp.current ? '#B388FF' : '#6750A4';
              return (
                <RevealBox key={idx} delay={idx * 80}>
                  <Box sx={{ display: 'flex', gap: { xs: 0, sm: 4 } }}>
                    {/* Timeline dot */}
                    <Box
                      sx={{
                        display: { xs: 'none', sm: 'flex' },
                        flexDirection: 'column',
                        alignItems: 'center',
                        flexShrink: 0,
                        mt: '6px',
                      }}
                    >
                      <Box
                        sx={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          border: `3px solid ${dotColor}`,
                          background: exp.current ? dotColor : '#0D0D1A',
                          boxShadow: exp.current ? `0 0 16px ${dotColor}` : `0 0 8px ${dotColor}66`,
                          zIndex: 1,
                          flexShrink: 0,
                          ml: '-10px',
                        }}
                      />
                    </Box>

                    {/* Card */}
                    <Box
                      className="glass-card"
                      sx={{
                        flex: 1,
                        p: { xs: 3, md: 4 },
                        border: exp.current
                          ? '1px solid rgba(179,136,255,0.4)'
                          : '1px solid rgba(103,80,164,0.2)',
                        boxShadow: exp.current ? '0 0 40px rgba(103,80,164,0.15)' : 'none',
                      }}
                    >
                      {/* Top row */}
                      <Grid container spacing={2} sx={{ mb: 2.5 }} component="div">
                        <Grid size={{ xs: 12, sm: 8 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap', mb: 0.75 }}>
                            <Typography
                              variant="h5"
                              sx={{
                                color: '#E6E1E5',
                                fontWeight: 700,
                                fontSize: { xs: '1rem', md: '1.2rem' },
                              }}
                            >
                              {exp.role}
                            </Typography>
                            {exp.current && (
                              <Chip
                                label="Current"
                                size="small"
                                sx={{
                                  bgcolor: 'rgba(103,80,164,0.2)',
                                  color: '#B388FF',
                                  border: '1px solid rgba(179,136,255,0.4)',
                                  fontFamily: '"JetBrains Mono", monospace',
                                  fontSize: '0.7rem',
                                  height: 22,
                                  animation: 'cursorBlink 2s ease-in-out infinite',
                                }}
                              />
                            )}
                          </Box>
                          <Typography
                            sx={{
                              color: '#B388FF',
                              fontWeight: 600,
                              fontSize: '0.95rem',
                              mb: 0.5,
                            }}
                          >
                            {exp.company}
                          </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 4 }} sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                          <Typography
                            sx={{
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: '0.8rem',
                              color: '#938F99',
                              mb: 0.75,
                            }}
                          >
                            {exp.period}
                          </Typography>
                          <Chip
                            label={exp.domain}
                            size="small"
                            sx={{
                              bgcolor: `${domainColors[exp.domain]}15`,
                              color: domainColors[exp.domain] || '#B388FF',
                              border: `1px solid ${domainColors[exp.domain]}40`,
                              fontFamily: '"JetBrains Mono", monospace',
                              fontSize: '0.72rem',
                              height: 24,
                            }}
                          />
                        </Grid>
                      </Grid>

                      {/* Award badge */}
                      {exp.award && (
                        <Box
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.75,
                            px: 1.5,
                            py: 0.5,
                            mb: 2.5,
                            borderRadius: '8px',
                            background: 'rgba(255,193,7,0.08)',
                            border: '1px solid rgba(255,193,7,0.25)',
                          }}
                        >
                          <WorkspacePremiumIcon sx={{ color: '#FFC107', fontSize: 16 }} />
                          <Typography
                            sx={{
                              color: '#FFC107',
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              fontFamily: '"Space Grotesk", sans-serif',
                            }}
                          >
                            {exp.award}
                          </Typography>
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
                                color: '#6750A4',
                                fontWeight: 700,
                                flexShrink: 0,
                                fontSize: '1rem',
                                mt: '2px',
                              }}
                            >
                              ▸
                            </Box>
                            <Typography sx={{ color: '#938F99', fontSize: '0.9rem', lineHeight: 1.7 }}>
                              {h}
                            </Typography>
                          </Box>
                        ))}
                      </Box>

                      {/* Tech chips */}
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {exp.tech.map((t) => (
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
                              '&:hover': {
                                bgcolor: 'rgba(103,80,164,0.2)',
                                border: '1px solid rgba(103,80,164,0.5)',
                              },
                              transition: 'all 0.2s ease',
                            }}
                          />
                        ))}
                      </Box>
                    </Box>
                  </Box>
                </RevealBox>
              );
            })}
          </Box>
        </Box>

        {/* Education */}
        <RevealBox delay={100}>
          <Box sx={{ mt: { xs: 8, md: 12 } }}>
            <Typography
              variant="overline"
              sx={{ color: '#6750A4', letterSpacing: '0.2em', display: 'block', mb: 4 }}
            >
              Education
            </Typography>
            <Box
              className="glass-card"
              sx={{ p: { xs: 3, md: 4 }, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}
            >
              <Box
                sx={{
                  width: 56, height: 56, borderRadius: '14px',
                  background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', flexShrink: 0,
                }}
              >
                🎓
              </Box>
              <Box>
                <Typography sx={{ color: '#E6E1E5', fontWeight: 700, fontSize: '1.05rem', mb: 0.25 }}>
                  Master of Computer Applications (MCA)
                </Typography>
                <Typography sx={{ color: '#B388FF', fontWeight: 600, fontSize: '0.9rem', mb: 0.25 }}>
                  Nirma University, Ahmedabad, India
                </Typography>
                <Typography sx={{ color: '#938F99', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>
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

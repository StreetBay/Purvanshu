"use client";

import { Box, Container, Typography, Grid } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useState } from 'react';

const contactInfo = [
  {
    icon: <LinkedInIcon sx={{ fontSize: 20 }} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/purvanshu',
    href: 'https://linkedin.com/in/purvanshu',
    color: '#0A66C2',
  },
  {
    icon: <LocationOnOutlinedIcon sx={{ fontSize: 20 }} />,
    label: 'Location',
    value: 'India (Open to Remote & Relocation)',
    href: null,
    color: '#FF4D6D',
  },
  {
    icon: <WorkOutlinedIcon sx={{ fontSize: 20 }} />,
    label: 'Availability',
    value: 'Open to Senior Architect & Lead Roles',
    href: null,
    color: '#22c55e',
  },
];

const opportunities = [
  { tag: '01', title: 'Senior UI / Frontend Architect', desc: 'Designing scalable component architectures, design systems, and migration strategies for enterprise products.' },
  { tag: '02', title: 'Engineering Lead / UI Lead', desc: 'Leading cross-functional frontend teams, mentoring engineers, and driving agile delivery across sprints.' },
  { tag: '03', title: 'Principal Frontend Engineer', desc: 'Setting technical direction, owning code quality standards, and collaborating with C-suite and product stakeholders.' },
  { tag: '04', title: 'Consulting / Freelance', desc: 'Short-term or project-based UI architecture, code reviews, team workshops, and framework migrations.' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Portfolio Enquiry');
    const body = encodeURIComponent(
      `Hi Purvanshu,\n\nName: ${form.name}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.open(`mailto:purvanshu.kamdar@gmail.com?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'var(--bg)', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">

        {/* ── Page header ── */}
        <Box sx={{ mb: { xs: 8, md: 12 }, maxWidth: 720 }}>
          <Box className="section-label" sx={{ mb: 3 }}>Get in Touch</Box>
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
            Let&apos;s Build{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #FF4D6D, #6C63FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Something Great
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
            Whether you&apos;re hiring for a senior architect role, need to modernise your frontend architecture,
            or want to discuss a technical challenge — I&apos;m happy to connect.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 5, md: 7 }} component="div">

          {/* ── Left column ── */}
          <Grid size={{ xs: 12, md: 5 }}>

            {/* Contact links */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 6 }}>
              {contactInfo.map((item, i) => (
                <Box
                  key={i}
                  component={item.href ? 'a' : 'div'}
                  href={item.href || undefined}
                  target={item.href ? '_blank' : undefined}
                  rel={item.href ? 'noopener noreferrer' : undefined}
                  aria-label={item.href ? `Visit Purvanshu's ${item.label} profile` : item.label}
                  className="glass-card"
                  sx={{
                    p: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    textDecoration: 'none',
                    cursor: item.href ? 'pointer' : 'default',
                    borderLeft: `3px solid ${item.color} !important`,
                  }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: '10px',
                      background: `${item.color}14`,
                      border: `1px solid ${item.color}28`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: item.color,
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: '"Fira Code", monospace',
                        fontSize: '0.65rem',
                        color: 'var(--text-dim)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.14em',
                        mb: 0.4,
                      }}
                    >
                      {item.label}
                    </Typography>
                    <Typography sx={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.88rem' }}>
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* Open to */}
            <Box className="section-label" sx={{ mb: 3 }}>Open To</Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {opportunities.map((op, i) => (
                <Box
                  key={i}
                  sx={{
                    display: 'flex',
                    gap: 2,
                    p: 2.5,
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.06)',
                    background: 'var(--bg-surface)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(255,77,109,0.25)',
                      background: 'rgba(255,77,109,0.04)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      fontFamily: '"Fira Code", monospace',
                      fontSize: '0.65rem',
                      color: '#FF4D6D',
                      opacity: 0.6,
                      flexShrink: 0,
                      mt: '2px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {op.tag}
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        color: 'var(--text-primary)',
                        fontFamily: '"Clash Display", sans-serif',
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        mb: 0.5,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {op.title}
                    </Typography>
                    <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6 }}>
                      {op.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* ── Right column — form ── */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              className="glass-card"
              sx={{
                p: { xs: 3, md: 5 },
                borderLeft: '3px solid #FF4D6D !important',
              }}
            >
              {submitted ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  {/* Success icon */}
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      background: 'rgba(34,197,94,0.1)',
                      border: '1px solid rgba(34,197,94,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                      mx: 'auto',
                      mb: 3,
                    }}
                  >
                    ✓
                  </Box>
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'var(--text-primary)',
                      fontFamily: '"Clash Display", sans-serif',
                      fontWeight: 700,
                      mb: 1.5,
                    }}
                  >
                    Your mail client is ready!
                  </Typography>
                  <Typography sx={{ color: 'var(--text-muted)', mb: 4, fontSize: '0.9rem' }}>
                    I&apos;ll respond via LinkedIn or email. Looking forward to connecting!
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Box
                      component="button"
                      onClick={() => setSubmitted(false)}
                      sx={{
                        px: 3,
                        py: 1.25,
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.12)',
                        background: 'transparent',
                        color: 'var(--text-primary)',
                        fontFamily: '"Satoshi", sans-serif',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                        '&:hover': { borderColor: '#FF4D6D', color: '#FF4D6D' },
                      }}
                    >
                      Send Another
                    </Box>
                    <Box
                      component="a"
                      href="https://linkedin.com/in/purvanshu"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        py: 1.25,
                        borderRadius: '8px',
                        background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                        color: '#fff',
                        fontFamily: '"Satoshi", sans-serif',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        textDecoration: 'none',
                        boxShadow: '0 4px 16px rgba(255,77,109,0.3)',
                        transition: 'all 0.18s ease',
                        '&:hover': { boxShadow: '0 8px 24px rgba(255,77,109,0.5)', transform: 'translateY(-1px)' },
                      }}
                    >
                      <LinkedInIcon sx={{ fontSize: 18 }} />
                      Connect on LinkedIn
                    </Box>
                  </Box>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  <Typography
                    variant="h5"
                    sx={{
                      color: 'var(--text-primary)',
                      fontFamily: '"Clash Display", sans-serif',
                      fontWeight: 700,
                      fontSize: '1.5rem',
                      mb: 0.75,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    Send a Message
                  </Typography>
                  <Typography sx={{ color: 'var(--text-muted)', fontSize: '0.85rem', mb: 4.5, lineHeight: 1.6 }}>
                    Prefer LinkedIn? Connect at{' '}
                    <Box
                      component="a"
                      href="https://linkedin.com/in/purvanshu"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: '#FF4D6D',
                        textDecoration: 'none',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      linkedin.com/in/purvanshu
                    </Box>
                  </Typography>

                  {/* Fields */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {/* Row 1 */}
                    <Grid container spacing={3} component="div">
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Box sx={{ position: 'relative' }}>
                          <Box
                            component="label"
                            htmlFor="contact-name"
                            sx={{
                              display: 'block',
                              fontFamily: '"Fira Code", monospace',
                              fontSize: '0.65rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--text-dim)',
                              mb: 1,
                            }}
                          >
                            Your Name *
                          </Box>
                          <Box
                            component="input"
                            id="contact-name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Alex Johnson"
                            sx={{
                              width: '100%',
                              background: 'transparent',
                              border: 'none',
                              borderBottom: '1px solid rgba(255,255,255,0.1)',
                              color: 'var(--text-primary)',
                              fontFamily: '"Satoshi", sans-serif',
                              fontSize: '0.95rem',
                              padding: '10px 0',
                              outline: 'none',
                              transition: 'border-color 0.18s ease',
                              borderRadius: 0,
                              '&::placeholder': { color: 'var(--text-dim)' },
                              '&:focus': { borderBottomColor: '#FF4D6D' },
                            }}
                          />
                        </Box>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <Box sx={{ position: 'relative' }}>
                          <Box
                            component="label"
                            htmlFor="contact-company"
                            sx={{
                              display: 'block',
                              fontFamily: '"Fira Code", monospace',
                              fontSize: '0.65rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--text-dim)',
                              mb: 1,
                            }}
                          >
                            Company / Organisation
                          </Box>
                          <Box
                            component="input"
                            id="contact-company"
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="e.g. Acme Corp"
                            sx={{
                              width: '100%',
                              background: 'transparent',
                              border: 'none',
                              borderBottom: '1px solid rgba(255,255,255,0.1)',
                              color: 'var(--text-primary)',
                              fontFamily: '"Satoshi", sans-serif',
                              fontSize: '0.95rem',
                              padding: '10px 0',
                              outline: 'none',
                              transition: 'border-color 0.18s ease',
                              borderRadius: 0,
                              '&::placeholder': { color: 'var(--text-dim)' },
                              '&:focus': { borderBottomColor: '#FF4D6D' },
                            }}
                          />
                        </Box>
                      </Grid>
                    </Grid>

                    {/* Subject */}
                    <Box>
                      <Box
                        component="label"
                        htmlFor="contact-subject"
                        sx={{
                          display: 'block',
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.65rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--text-dim)',
                          mb: 1,
                        }}
                      >
                        Subject *
                      </Box>
                      <Box
                        component="input"
                        id="contact-subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Senior UI Architect Opportunity"
                        sx={{
                          width: '100%',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(255,255,255,0.1)',
                          color: 'var(--text-primary)',
                          fontFamily: '"Satoshi", sans-serif',
                          fontSize: '0.95rem',
                          padding: '10px 0',
                          outline: 'none',
                          transition: 'border-color 0.18s ease',
                          borderRadius: 0,
                          '&::placeholder': { color: 'var(--text-dim)' },
                          '&:focus': { borderBottomColor: '#FF4D6D' },
                        }}
                      />
                    </Box>

                    {/* Message */}
                    <Box>
                      <Box
                        component="label"
                        htmlFor="contact-message"
                        sx={{
                          display: 'block',
                          fontFamily: '"Fira Code", monospace',
                          fontSize: '0.65rem',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          color: 'var(--text-dim)',
                          mb: 1,
                        }}
                      >
                        Message *
                      </Box>
                      <Box
                        component="textarea"
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell me about the role, project, or how I can help..."
                        sx={{
                          width: '100%',
                          background: 'transparent',
                          border: 'none',
                          borderBottom: '1px solid rgba(255,255,255,0.1)',
                          color: 'var(--text-primary)',
                          fontFamily: '"Satoshi", sans-serif',
                          fontSize: '0.95rem',
                          padding: '10px 0',
                          outline: 'none',
                          resize: 'none',
                          transition: 'border-color 0.18s ease',
                          borderRadius: 0,
                          '&::placeholder': { color: 'var(--text-dim)' },
                          '&:focus': { borderBottomColor: '#FF4D6D' },
                        }}
                      />
                    </Box>

                    {/* Buttons */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Box
                        component="button"
                        type="submit"
                        aria-label="Send message to Purvanshu"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 1.5,
                          width: '100%',
                          py: 1.75,
                          borderRadius: '10px',
                          border: 'none',
                          background: 'linear-gradient(135deg, #FF4D6D, #FF8E53)',
                          color: '#fff',
                          fontFamily: '"Satoshi", sans-serif',
                          fontWeight: 600,
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                          boxShadow: '0 4px 20px rgba(255,77,109,0.35)',
                          transition: 'all 0.18s ease',
                          '&:hover': {
                            boxShadow: '0 8px 32px rgba(255,77,109,0.5)',
                            transform: 'translateY(-1px)',
                          },
                        }}
                      >
                        Send via Email Client
                        <ArrowForwardIcon sx={{ fontSize: 18 }} />
                      </Box>

                      <Box
                        component="a"
                        href="https://linkedin.com/in/purvanshu"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Connect with Purvanshu on LinkedIn"
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 1.5,
                          width: '100%',
                          py: 1.75,
                          borderRadius: '10px',
                          border: '1px solid rgba(255,255,255,0.1)',
                          background: 'transparent',
                          color: 'var(--text-muted)',
                          fontFamily: '"Satoshi", sans-serif',
                          fontWeight: 600,
                          fontSize: '0.9rem',
                          textDecoration: 'none',
                          transition: 'all 0.18s ease',
                          '&:hover': {
                            borderColor: '#FF4D6D',
                            color: '#FF4D6D',
                            background: 'rgba(255,77,109,0.04)',
                          },
                        }}
                      >
                        <LinkedInIcon sx={{ fontSize: 18 }} />
                        Connect on LinkedIn (Fastest Response)
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

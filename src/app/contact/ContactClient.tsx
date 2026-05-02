"use client";

import { Box, Container, Typography, Button, TextField, Grid } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import WorkOutlinedIcon from '@mui/icons-material/WorkOutlined';
import { useState } from 'react';

const contactInfo = [
  {
    icon: <LinkedInIcon sx={{ fontSize: 22 }} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/purvanshu',
    href: 'https://linkedin.com/in/purvanshu',
    color: '#0A66C2',
  },
  {
    icon: <LocationOnOutlinedIcon sx={{ fontSize: 22 }} />,
    label: 'Location',
    value: 'India (Open to Remote & Relocation)',
    href: null,
    color: '#B388FF',
  },
  {
    icon: <WorkOutlinedIcon sx={{ fontSize: 22 }} />,
    label: 'Availability',
    value: 'Open to Senior Architect & Lead Roles',
    href: null,
    color: '#4CAF50',
  },
];

const opportunities = [
  { emoji: '🏗️', title: 'Senior UI / Frontend Architect', desc: 'Designing scalable component architectures, design systems, and migration strategies for enterprise products.' },
  { emoji: '👥', title: 'Engineering Lead / UI Lead', desc: 'Leading cross-functional frontend teams, mentoring engineers, and driving agile delivery across sprints.' },
  { emoji: '🔭', title: 'Principal Frontend Engineer', desc: 'Setting technical direction, owning code quality standards, and collaborating with C-suite and product stakeholders.' },
  { emoji: '🤝', title: 'Consulting / Freelance', desc: 'Short-term or project-based UI architecture, code reviews, team workshops, and framework migrations.' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', subject: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build mailto link
    const subject = encodeURIComponent(form.subject || 'Portfolio Enquiry');
    const body = encodeURIComponent(
      `Hi Purvanshu,\n\nName: ${form.name}\nCompany: ${form.company}\n\n${form.message}`
    );
    window.open(`mailto:purvanshu.kamdar@gmail.com?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#0D0D1A', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 6, md: 10 }, maxWidth: 680 }}>
          <Typography
            variant="overline"
            sx={{ color: '#6750A4', letterSpacing: '0.2em', display: 'block', mb: 1.5 }}
          >
            Get in Touch
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, fontWeight: 800, color: '#E6E1E5', mb: 2 }}
          >
            Let&apos;s Build{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(135deg, #6750A4, #B388FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Something Great
            </Box>
          </Typography>
          <Typography sx={{ color: '#938F99', fontSize: '1rem', lineHeight: 1.75 }}>
            Whether you&apos;re hiring for a senior architect role, need to modernise your frontend architecture,
            or want to discuss a technical challenge — I&apos;m happy to connect.
          </Typography>
        </Box>

        <Grid container spacing={5} component="div">
          {/* Left column */}
          <Grid size={{ xs: 12, md: 5 }}>
            {/* Contact links */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 5 }}>
              {contactInfo.map((item, i) => (
                <Box
                  key={i}
                  className="glass-card"
                  component={item.href ? 'a' : 'div'}
                  href={item.href || undefined}
                  target={item.href ? '_blank' : undefined}
                  rel={item.href ? 'noopener noreferrer' : undefined}
                  aria-label={item.href ? `Visit Purvanshu's ${item.label} profile` : item.label}
                  sx={{
                    p: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    textDecoration: 'none',
                    cursor: item.href ? 'pointer' : 'default',
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: `${item.color}18`,
                      border: `1px solid ${item.color}33`,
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
                        color: '#938F99',
                        fontSize: '0.72rem',
                        fontFamily: '"JetBrains Mono", monospace',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        mb: 0.25,
                      }}
                    >
                      {item.label}
                    </Typography>
                    <Typography sx={{ color: '#E6E1E5', fontWeight: 600, fontSize: '0.9rem' }}>
                      {item.value}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>

            {/* What I'm open to */}
            <Typography
              variant="overline"
              sx={{ color: '#6750A4', letterSpacing: '0.15em', display: 'block', mb: 2.5 }}
            >
              Open To
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {opportunities.map((op, i) => (
                <Box
                  key={i}
                  sx={{
                    display: 'flex',
                    gap: 2,
                    p: 2,
                    borderRadius: '14px',
                    border: '1px solid rgba(103,80,164,0.15)',
                    background: 'rgba(103,80,164,0.05)',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(103,80,164,0.35)',
                      background: 'rgba(103,80,164,0.1)',
                    },
                  }}
                >
                  <Typography sx={{ fontSize: '1.3rem', flexShrink: 0 }}>{op.emoji}</Typography>
                  <Box>
                    <Typography sx={{ color: '#E6E1E5', fontWeight: 600, fontSize: '0.88rem', mb: 0.25 }}>
                      {op.title}
                    </Typography>
                    <Typography sx={{ color: '#938F99', fontSize: '0.8rem', lineHeight: 1.5 }}>
                      {op.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Right column — form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              className="glass-card"
              sx={{ p: { xs: 3, md: 4.5 }, border: '1px solid rgba(103,80,164,0.25)' }}
            >
              {submitted ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <Typography sx={{ fontSize: '3.5rem', mb: 2 }}>✅</Typography>
                  <Typography variant="h5" sx={{ color: '#E6E1E5', fontWeight: 700, mb: 1.5 }}>
                    Your mail client is ready!
                  </Typography>
                  <Typography sx={{ color: '#938F99', mb: 4 }}>
                    I&apos;ll respond via LinkedIn or email. Looking forward to connecting!
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={() => setSubmitted(false)}
                    sx={{ mr: 2 }}
                  >
                    Send Another
                  </Button>
                  <Button
                    variant="contained"
                    component="a"
                    href="https://linkedin.com/in/purvanshu"
                    target="_blank"
                    rel="noopener noreferrer"
                    startIcon={<LinkedInIcon />}
                  >
                    Connect on LinkedIn
                  </Button>
                </Box>
              ) : (
                <Box component="form" onSubmit={handleSubmit}>
                  <Typography variant="h5" sx={{ color: '#E6E1E5', fontWeight: 700, mb: 0.5 }}>
                    Send a Message
                  </Typography>
                  <Typography sx={{ color: '#938F99', fontSize: '0.88rem', mb: 4 }}>
                    Prefer LinkedIn? Connect at{' '}
                    <Box
                      component="a"
                      href="https://linkedin.com/in/purvanshu"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: '#B388FF', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      linkedin.com/in/purvanshu
                    </Box>
                  </Typography>

                  <Grid container spacing={2.5} component="div">
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        id="contact-name"
                        label="Your Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        variant="outlined"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        id="contact-company"
                        label="Company / Organisation"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        variant="outlined"
                      />
                    </Grid>
                    <Grid size={12}>
                      <TextField
                        fullWidth
                        id="contact-subject"
                        label="Subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        placeholder="e.g. Senior UI Architect Opportunity"
                      />
                    </Grid>
                    <Grid size={12}>
                      <TextField
                        fullWidth
                        id="contact-message"
                        label="Message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        multiline
                        rows={5}
                        variant="outlined"
                        placeholder="Tell me about the role, project, or how I can help..."
                      />
                    </Grid>
                    <Grid size={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        fullWidth
                        aria-label="Send message to Purvanshu"
                        sx={{ py: 1.5, fontSize: '1rem' }}
                      >
                        Send via Email Client →
                      </Button>
                    </Grid>
                    <Grid size={12}>
                      <Button
                        variant="outlined"
                        size="large"
                        fullWidth
                        component="a"
                        href="https://linkedin.com/in/purvanshu"
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={<LinkedInIcon />}
                        aria-label="Connect with Purvanshu on LinkedIn"
                        sx={{ py: 1.5 }}
                      >
                        Connect on LinkedIn (Fastest Response)
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

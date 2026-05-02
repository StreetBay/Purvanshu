import { Box, Container, Typography, Button, Grid, Card, CardContent, Avatar } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import SpeedOutlinedIcon from '@mui/icons-material/SpeedOutlined';
import ArchitectureOutlinedIcon from '@mui/icons-material/ArchitectureOutlined';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Purvanshu Kamdar | Overview',
  description: 'UI/Frontend Architect with 12+ years of experience transforming complex enterprise requirements into high-performance web applications.',
};

export default function Home() {
  return (
    <Box sx={{ pb: 10 }}>
      {/* Hero Section */}
      <Box sx={{ 
        bgcolor: 'primary.main', 
        color: 'white', 
        py: { xs: 10, md: 16 },
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background pattern */}
        <Box sx={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          opacity: 0.05,
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '32px 32px'
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ 
                display: 'inline-block', 
                px: 2, 
                py: 0.5, 
                bgcolor: 'rgba(255,255,255,0.1)', 
                borderRadius: 4, 
                mb: 3,
                fontSize: '0.875rem',
                fontWeight: 600,
                letterSpacing: 1,
                textTransform: 'uppercase'
              }}>
                UI / Frontend Architect
              </Box>
              <Typography variant="h1" sx={{ 
                fontSize: { xs: '3rem', md: '4.5rem' }, 
                mb: 3, 
                lineHeight: 1.1,
                textWrap: 'balance'
              }}>
                Bridging the Gap Between <Box component="span" sx={{ color: '#63b3ed' }}>Vision</Box> and <Box component="span" sx={{ color: '#63b3ed' }}>Execution</Box>
              </Typography>
              <Typography variant="h5" sx={{ 
                mb: 5, 
                color: 'rgba(255,255,255,0.8)', 
                fontWeight: 400,
                lineHeight: 1.6,
                maxWidth: '700px',
                textWrap: 'balance'
              }}>
                I am Purvanshu Kamdar, a specialist with over 12 years of experience leading UI transformations for global enterprises across Banking, Telecom, and Government sectors.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Link href="/projects" passHref legacyBehavior>
                  <Button 
                    variant="contained" 
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ 
                      bgcolor: 'white', 
                      color: 'primary.main',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': {
                        bgcolor: '#f7fafc'
                      }
                    }}
                  >
                    View Case Studies
                  </Button>
                </Link>
                <Link href="/contact" passHref legacyBehavior>
                  <Button 
                    variant="outlined" 
                    size="large"
                    sx={{ 
                      color: 'white',
                      borderColor: 'rgba(255,255,255,0.3)',
                      px: 4,
                      py: 1.5,
                      fontSize: '1.1rem',
                      '&:hover': {
                        borderColor: 'white',
                        bgcolor: 'rgba(255,255,255,0.1)'
                      }
                    }}
                  >
                    Get in Touch
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Metrics Section */}
      <Box sx={{ mt: -6, mb: 10, position: 'relative', zIndex: 2 }}>
        <Container maxWidth="lg">
          <Card elevation={0} sx={{ borderRadius: 4 }}>
            <CardContent sx={{ p: 5 }}>
              <Grid container spacing={4} sx={{ textAlign: 'center' }}>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="h3" color="primary.main" gutterBottom sx={{ fontWeight: 700 }}>12+</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Years Experience</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="h3" color="primary.main" gutterBottom sx={{ fontWeight: 700 }}>30+</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Enterprise Projects</Typography>
                </Grid>
                <Grid size={{ xs: 12, sm: 4 }}>
                  <Typography variant="h3" color="primary.main" gutterBottom sx={{ fontWeight: 700 }}>100%</Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1 }}>Delivery Success</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Container>
      </Box>

      {/* Value Proposition */}
      <Container maxWidth="lg" sx={{ mb: 10 }}>
        <Box sx={{ textAlign: 'center', mb: 8, maxWidth: '800px', mx: 'auto' }}>
          <Typography variant="h2" gutterBottom color="text.primary">Core Competencies</Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Delivering comprehensive frontend solutions that drive performance, scalability, and maintainability.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {[
            {
              icon: <ArchitectureOutlinedIcon sx={{ fontSize: 40 }} />,
              title: 'Frontend Architecture',
              desc: 'Designing scalable, component-driven architectures using React, Next.js, and Angular. Implementing robust state management and micro-frontend patterns.'
            },
            {
              icon: <SpeedOutlinedIcon sx={{ fontSize: 40 }} />,
              title: 'Performance & Optimization',
              desc: 'Auditing legacy applications and optimizing Core Web Vitals. Specializing in framework migrations (Angular to React) with zero downtime.'
            },
            {
              icon: <LightbulbOutlinedIcon sx={{ fontSize: 40 }} />,
              title: 'Team Leadership & AI',
              desc: 'Leading cross-functional agile teams. Leveraging Generative AI (Copilot, LLMs) to accelerate development cycles and establish CI/CD best practices.'
            }
          ].map((item, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Card elevation={0} sx={{ height: '100%', p: 2, bgcolor: 'transparent', border: 'none' }}>
                <CardContent>
                  <Avatar sx={{ bgcolor: 'rgba(26, 54, 93, 0.1)', color: 'primary.main', width: 64, height: 64, mb: 3 }}>
                    {item.icon}
                  </Avatar>
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

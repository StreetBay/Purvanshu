import { Box, Container, Typography, Card, CardContent, Divider, Chip } from '@mui/material';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Experience | Purvanshu Kamdar',
  description: '12+ years of professional experience leading frontend teams and delivering UI architecture for enterprise organizations including Citicorp, TCS, and STL.',
};

const experiences = [
  {
    role: 'AVP (UI)',
    company: 'Citicorp Services India Pvt Ltd (CSIPL)',
    period: 'Nov 2022 – Present',
    domain: 'Finance',
    highlights: [
      'Spearheaded the architectural migration of the Forecast Funding platform from Angular to React.',
      'Delivered multiple high-visibility modules including SF Onboarding, Reports, AV, Payment, HVC, ALT, and Blinkey with zero downtime.',
      'Mentored and trained cross-functional scrum teams on modern React paradigms and UI best practices.',
      'Drove code quality initiatives through rigorous PR reviews and CI/CD pipeline optimizations.',
      'Integrated Generative and Adaptive AI tools (GitHub Copilot, ChatGPT) into developer workflows, increasing team velocity by 30%.'
    ],
    tech: ['React', 'Next.js', 'Angular', 'TypeScript', 'Redux', 'GenAI']
  },
  {
    role: 'Technology Specialist - UI (Contract: Xoriant)',
    company: 'CSIPL',
    period: 'Feb 2022 – Nov 2022',
    domain: 'Finance',
    highlights: [
      'Led the frontend development of the legacy Forecast Funding application using Angular.',
      'Architected and delivered core functionalities including Matching, Balancing, Static Data, and Positions.',
      'Enforced strict quality control through comprehensive code reviews and adherence to global banking security standards.'
    ],
    tech: ['Angular', 'RxJS', 'TypeScript', 'Agile']
  },
  {
    role: 'UI Lead (IT Analyst)',
    company: 'Tata Consultancy Services (TCS)',
    period: 'Jan 2019 – Feb 2022',
    domain: 'Financial Advisory',
    highlights: [
      'Led the frontend engineering team, managing Jira assignments, delivery schedules, and client communications.',
      'Architected Tour-based trainings, Reprising Tool, and MAV Tool from scratch for a major Financial Advisory Project.',
      'Conducted internal and external training sessions on frontend technologies and the Angular framework.',
      'Awarded "Star Of the Quarter" for exceptional delivery management.'
    ],
    tech: ['Angular', 'JavaScript', 'Jira', 'Client Management']
  },
  {
    role: 'UI SME (Software Engineer)',
    company: 'Sterlite Technologies Limited (STL)',
    period: 'Jul 2016 – Dec 2018',
    domain: 'Telecom',
    highlights: [
      'Served as Subject Matter Expert in the Telecom domain, focusing exclusively on BSS-OSS enterprise solutions.',
      'Architected the MSO framework using Angular, serving as the foundational UI layer for multiple BSS base products.',
      'Developed complex data-handling modules including Grid, Traversal, and Store Management systems.',
      'Received "Spot Award for Excellence" for outstanding technical contributions.'
    ],
    tech: ['AngularJS', 'Angular', 'HTML5', 'CSS3', 'Telecom BSS']
  },
  {
    role: 'UI Developer (Associate)',
    company: 'Tata Consultancy Services (TCS)',
    period: 'Aug 2014 – Jun 2016',
    domain: 'Government',
    highlights: [
      'Developed highly accessible user interfaces for critical Government domain projects.',
      'Created and implemented a proprietary CSS framework to standardize design language across multiple agency applications.',
      'Successfully migrated legacy jQuery applications to AngularJS, significantly improving performance and maintainability.'
    ],
    tech: ['JavaScript', 'jQuery', 'AngularJS', 'CSS Framework Design']
  }
];

export default function Experience() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        <Typography variant="h2" gutterBottom color="primary.main" sx={{ fontWeight: 700 }}>
          Professional Experience
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 6, fontWeight: 400 }}>
          A timeline of my architectural leadership and engineering delivery.
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {experiences.map((exp, index) => (
            <Card key={index} elevation={0} sx={{ p: { xs: 2, md: 4 } }}>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, mb: 2 }}>
                <Box>
                  <Typography variant="h5" color="text.primary" sx={{ fontWeight: 700 }}>
                    {exp.role}
                  </Typography>
                  <Typography variant="h6" color="primary.main" sx={{ fontWeight: 500 }}>
                    {exp.company}
                  </Typography>
                </Box>
                <Box sx={{ textAlign: { xs: 'left', sm: 'right' }, mt: { xs: 1, sm: 0 } }}>
                  <Typography variant="subtitle1" color="text.secondary" sx={{ fontWeight: 600 }}>
                    {exp.period}
                  </Typography>
                  <Chip label={exp.domain} size="small" sx={{ bgcolor: 'rgba(26, 54, 93, 0.05)', color: 'primary.main', fontWeight: 600, mt: 0.5 }} />
                </Box>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Box component="ul" sx={{ color: 'text.secondary', pl: 2, mb: 3 }}>
                {exp.highlights.map((highlight, hIndex) => (
                  <Typography component="li" key={hIndex} sx={{ mb: 1, lineHeight: 1.6 }}>
                    {highlight}
                  </Typography>
                ))}
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {exp.tech.map((t, tIndex) => (
                  <Chip key={tIndex} label={t} variant="outlined" size="small" sx={{ borderColor: '#e2e8f0', color: 'text.secondary' }} />
                ))}
              </Box>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

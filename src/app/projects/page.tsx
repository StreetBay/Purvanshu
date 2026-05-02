import { Box, Container, Typography, Card, CardContent, Grid, Button, Avatar } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import SettingsInputAntennaIcon from '@mui/icons-material/SettingsInputAntenna';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies | Purvanshu Kamdar',
  description: 'In-depth case studies of enterprise frontend architecture delivered by Purvanshu Kamdar across Finance, Telecom, and Advisory domains.',
};

const caseStudies = [
  {
    icon: <AccountBalanceIcon sx={{ fontSize: 32 }} />,
    domain: 'Finance',
    client: 'Citicorp',
    title: 'Forecast Funding Platform Modernization',
    overview: 'Spearheaded the complex architectural migration of a critical financial platform from Angular to React. This platform is used globally by analysts to process high-value transactions and forecast funding requirements.',
    impact: [
      'Delivered multiple high-stakes modules (Reports, AV, Payment, HVC) ensuring zero downtime during the rollout.',
      'Integrated Generative AI workflows into the development lifecycle, reducing sprint cycles by 30%.',
      'Established a unified component library that standardized the UI across multiple distributed teams.'
    ]
  },
  {
    icon: <SupportAgentIcon sx={{ fontSize: 32 }} />,
    domain: 'Advisory',
    client: 'Tata Consultancy Services',
    title: 'Financial Advisory Suite Development',
    overview: 'Led the UI architecture and development for a comprehensive suite of financial tools used by hundreds of advisors to analyze client portfolios and recommend reprising strategies.',
    impact: [
      'Architected "Tour-based trainings" which reduced advisor onboarding time by 40%.',
      'Engineered the Reprising Tool and MAV Tool from scratch using Angular, focusing on heavy data visualization and complex grid rendering.',
      'Streamlined Jira workflows and agile processes for the frontend team, resulting in consecutive on-time deliveries.'
    ]
  },
  {
    icon: <SettingsInputAntennaIcon sx={{ fontSize: 32 }} />,
    domain: 'Telecom',
    client: 'Sterlite Technologies Limited',
    title: 'Enterprise BSS-OSS Framework',
    overview: 'Created a foundational, highly-customizable UI framework for a massive telecommunications Business and Operations Support System (BSS-OSS). This framework served as the base product for multiple international telecommunication providers.',
    impact: [
      'Developed complex, performant Grid, Traversal, and Store Management systems capable of handling massive telecom datasets.',
      'Established strict UI patterns and documentation that drastically reduced the onboarding time for new enterprise clients.',
      'Received the "Spot Award for Excellence" for outstanding framework design and technical contributions.'
    ]
  }
];

export default function Projects() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: '#f7fafc', minHeight: '100vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8, maxWidth: '800px', mx: 'auto' }}>
          <Typography variant="h2" gutterBottom color="primary.main" sx={{ fontWeight: 700 }}>
            Featured Case Studies
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Deep dives into enterprise-scale transformations I have architected, focusing on business ROI and technical excellence.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {caseStudies.map((study, index) => (
            <Grid size={{ xs: 12 }} key={index}>
              <Card elevation={0} sx={{ overflow: 'hidden' }}>
                <Grid container>
                  <Grid size={{ xs: 12, md: 4 }} sx={{ bgcolor: 'primary.main', color: 'white', p: 4, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: 'white', width: 64, height: 64, mb: 3 }}>
                      {study.icon}
                    </Avatar>
                    <Typography variant="overline" sx={{ letterSpacing: 2, fontWeight: 600, opacity: 0.8 }}>
                      {study.domain} • {study.client}
                    </Typography>
                    <Typography variant="h4" sx={{ mt: 1, fontWeight: 700, lineHeight: 1.3 }}>
                      {study.title}
                    </Typography>
                  </Grid>
                  <Grid size={{ xs: 12, md: 8 }} sx={{ p: { xs: 3, md: 5 } }}>
                    <Typography variant="h6" gutterBottom color="text.primary" sx={{ fontWeight: 600 }}>
                      Overview
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.7 }}>
                      {study.overview}
                    </Typography>
                    
                    <Typography variant="h6" gutterBottom color="text.primary" sx={{ fontWeight: 600 }}>
                      Business & Technical Impact
                    </Typography>
                    <Box component="ul" sx={{ color: 'text.secondary', pl: 2, m: 0 }}>
                      {study.impact.map((point, pIndex) => (
                        <Typography component="li" key={pIndex} sx={{ mb: 1.5, lineHeight: 1.6 }}>
                          {point}
                        </Typography>
                      ))}
                    </Box>
                  </Grid>
                </Grid>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

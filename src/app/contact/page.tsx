import { Box, Container, Typography, Card, CardContent, Grid, Button, TextField } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PhoneIcon from '@mui/icons-material/Phone';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact | Purvanshu Kamdar',
  description: 'Get in touch with Purvanshu Kamdar, UI/Frontend Architect open for new business opportunities.',
};

export default function Contact() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 }, minHeight: '80vh' }}>
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h2" gutterBottom color="primary.main" sx={{ fontWeight: 700 }}>
              Let's Connect
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ mb: 6, fontWeight: 400, lineHeight: 1.6 }}>
              Whether you need to architect a complex enterprise application, modernize legacy frontend code, or build a high-performing UI team, I am ready to help.
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', p: 1.5, bgcolor: 'rgba(26, 54, 93, 0.05)', borderRadius: 2, color: 'primary.main' }}>
                  <EmailIcon />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>Email</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}><a href="mailto:purvanshu.kamdar@gmail.com" style={{ textDecoration: 'none', color: 'inherit' }}>purvanshu.kamdar@gmail.com</a></Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', p: 1.5, bgcolor: 'rgba(26, 54, 93, 0.05)', borderRadius: 2, color: 'primary.main' }}>
                  <LinkedInIcon />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>LinkedIn</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}><a href="https://linkedin.com/in/purvanshu" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>linkedin.com/in/purvanshu</a></Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', p: 1.5, bgcolor: 'rgba(26, 54, 93, 0.05)', borderRadius: 2, color: 'primary.main' }}>
                  <PhoneIcon />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, textTransform: 'uppercase' }}>Phone</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>+91 8140479484</Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
          
          <Grid size={{ xs: 12, md: 7 }}>
            <Card elevation={0} sx={{ p: { xs: 2, sm: 4 }, bgcolor: '#ffffff' }}>
              <CardContent>
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
                  Send a Message
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Your Name" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Your Email" variant="outlined" type="email" />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Subject" variant="outlined" />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth label="Message" variant="outlined" multiline rows={4} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button variant="contained" color="primary" size="large" fullWidth sx={{ py: 1.5, fontSize: '1.1rem' }}>
                      Send Message
                    </Button>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2, textAlign: 'center' }}>
                      * Note: This form is a UI demonstration. For immediate response, please use email or LinkedIn.
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

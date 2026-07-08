import Link from 'next/link';
import { Box, Container, Typography, Button } from '@mui/material';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';

export const metadata = {
  title: '404 — Page Not Found',
  description: 'The page you are looking for could not be found.',
};

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%)',
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: 'center', py: 8 }}>
        <MedicalServicesIcon sx={{ fontSize: 80, color: 'primary.main', mb: 2 }} />
        <Typography
          variant="h1"
          fontWeight={900}
          sx={{ fontSize: { xs: '5rem', md: '8rem' }, color: 'primary.main', lineHeight: 1 }}
        >
          404
        </Typography>
        <Typography variant="h4" fontWeight={700} gutterBottom sx={{ mt: 2 }}>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 5, fontSize: '1.1rem', maxWidth: 420, mx: 'auto' }}>
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="contained" size="large" component={Link} href="/">
            Back to Home
          </Button>
          <Button variant="outlined" size="large" component={Link} href="/contact">
            Contact Us
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

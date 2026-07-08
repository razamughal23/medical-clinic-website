import { Box, Container, Grid, Typography } from '@mui/material';
import PageBanner from '@/components/common/PageBanner/PageBanner';
import ServiceCard from '@/components/ui/ServiceCard/ServiceCard';
import CTA from '@/components/sections/CTA/CTA';
import { SERVICES } from '@/constants/services';

export const metadata = {
  title: 'Medical Services',
  description: 'Explore the full range of medical services at MediCare Clinic — from cardiology and neurology to pediatrics, dermatology, and more.',
};

export default function ServicesPage() {
  return (
    <>
      <PageBanner title="Our Medical Services" subtitle="What We Offer" crumbs={[{ label: 'Services' }]} />
      <Box sx={{ py: 10, background: '#f8fafc' }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: 7 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: '0.15em', display: 'block', mb: 1 }}>Comprehensive Care</Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0d1b2e', letterSpacing: '-0.02em', mb: 2 }}>
              All Medical Services
            </Typography>
            <Typography variant="body1" sx={{ color: '#718096', maxWidth: 600, mx: 'auto', lineHeight: 1.8 }}>
              Our 15+ departments offer specialized care for every health need — from routine prevention to complex surgical interventions.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {SERVICES.map(service => (
              <Grid key={service.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <ServiceCard service={service} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <CTA />
    </>
  );
}

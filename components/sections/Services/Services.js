import Link from 'next/link';
import { Box, Container, Grid, Typography, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ServiceCard from '@/components/ui/ServiceCard/ServiceCard';
import { SERVICES } from '@/constants/services';
import styles from './Services.module.css';

export default function ServicesSection({ limit = 6 }) {
  const display = SERVICES.slice(0, limit);
  return (
    <Box className={styles.section}>
      <Container maxWidth="xl">
        <Box className={styles.sectionHeader}>
          <Typography variant="overline" className={styles.overline}>What We Offer</Typography>
          <Typography variant="h2" className={styles.heading}>
            Comprehensive Medical{' '}
            <span className={styles.accent}>Services</span>
          </Typography>
          <Typography variant="body1" className={styles.subtext}>
            From routine check-ups to complex surgical procedures, MediCare Clinic provides end-to-end healthcare services across 15+ specialties.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {display.map((service) => (
            <Grid key={service.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ServiceCard service={service} />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/services"
            endIcon={<ArrowForwardIcon />}
            sx={{ borderRadius: 50, px: 4, fontWeight: 700 }}
          >
            View All Services
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

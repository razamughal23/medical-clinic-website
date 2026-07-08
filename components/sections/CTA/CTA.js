import Link from 'next/link';
import { Box, Container, Grid, Typography, Button, Stack } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PhoneIcon from '@mui/icons-material/Phone';
import EmergencyIcon from '@mui/icons-material/EmergencyShare';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <Box className={styles.section}>
      <Box className={styles.pattern} />
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="overline" className={styles.overline}>Ready to Get Started?</Typography>
            <Typography variant="h2" className={styles.heading}>
              Your Health Journey Begins with One Step
            </Typography>
            <Typography variant="body1" className={styles.body}>
              Don&apos;t wait for tomorrow. Schedule your consultation today and connect with one of our 150+ board-certified specialists. Same-day appointments available for urgent care needs.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mt={4}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                href="/appointment"
                startIcon={<CalendarMonthIcon />}
                className={styles.primaryBtn}
              >
                Book Appointment
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                href="tel:+18005550199"
                startIcon={<PhoneIcon />}
                className={styles.secondaryBtn}
              >
                Call: +1 (800) 555-0199
              </Button>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box className={styles.emergencyBox}>
              <EmergencyIcon sx={{ fontSize: 48, color: '#ff6b35', mb: 2 }} />
              <Typography variant="h5" fontWeight={700} color="#fff" gutterBottom>
                24/7 Emergency Care
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)', mb: 3, lineHeight: 1.7 }}>
                Our emergency department is always open. For life-threatening emergencies, call us immediately or walk in anytime.
              </Typography>
              <Button
                variant="contained"
                size="large"
                fullWidth
                component="a"
                href="tel:+18005550199"
                startIcon={<PhoneIcon />}
                sx={{ background: '#ff6b35', '&:hover': { background: '#e85d2a' }, fontWeight: 700 }}
              >
                Emergency: +1 (800) 555-0199
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
